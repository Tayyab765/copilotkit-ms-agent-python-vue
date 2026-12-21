# Doc: generative-ui/state-rendering (vue/ms-agent-python), the three blocks titled src/agents/shared_state_streaming.py,
# verbatim between "--- Doc" and "--- end doc", in page order.
# --- Doc (block 1)
from typing import Annotated

from agent_framework import tool
from agent_framework_ag_ui import state_update
from pydantic import Field

# Stream tool-argument deltas straight into `state.document` while
# `write_document` is still streaming.
PREDICT_STATE_CONFIG: dict[str, dict[str, str]] = {
    "document": {
        "tool": "write_document",
        "tool_argument": "document",
    }
}


@tool(
    name="write_document",
    description=(
        "Write a document for the user. Always call this tool when the "
        "user asks you to write, draft, or revise any text. The "
        "`document` argument is streamed per-token into shared state "
        "under the `document` key so the UI renders the body live."
    ),
)
def write_document(
    document: Annotated[
        str,
        Field(description="The full document content as a single string."),
    ],
):
    return state_update(
        text="Document written to shared state.",
        state={"document": document},
    )
# --- end doc

# ADDED: the agent uses SYSTEM_PROMPT ("tells the model to call write_document"); the page never shows it.
SYSTEM_PROMPT = (
    "You are a writing assistant. Whenever the user asks you to write, draft or revise text, call "
    "`write_document` with the full document. Afterwards reply with one short sentence."
)

# --- Doc (block 2)
from collections.abc import AsyncGenerator
from typing import Any

from ag_ui.core import BaseEvent, EventType, StateSnapshotEvent
from agent_framework import Agent, BaseChatClient
from agent_framework_ag_ui import AgentFrameworkAgent


class SharedStateStreamingFrameworkAgent(AgentFrameworkAgent):
    async def run(  # type: ignore[override]
        self,
        input_data: dict[str, Any],
    ) -> AsyncGenerator[BaseEvent, None]:
        incoming = input_data.get("state")
        state = incoming if isinstance(incoming, dict) else {}
        document = state.get("document", "")
        seeded = False
        async for event in super().run(input_data):
            yield event
            # RUN_STARTED must be the first event; the seed follows it.
            if not seeded and getattr(event, "type", None) == EventType.RUN_STARTED:
                yield StateSnapshotEvent(
                    type=EventType.STATE_SNAPSHOT,
                    snapshot={**state, "document": document},
                )
                seeded = True


def create_shared_state_streaming_agent(
    chat_client: BaseChatClient,
) -> AgentFrameworkAgent:
    base_agent = Agent(
        client=chat_client,
        name="shared_state_streaming_agent",
        instructions=SYSTEM_PROMPT,  # tells the model to call write_document
        tools=[write_document],
    )

    return SharedStateStreamingFrameworkAgent(
        agent=base_agent,
        name="SharedStateStreamingAgent",
        description=(
            "Per-token state streaming: `write_document` arg deltas land "
            "in `state.document` as the tool call is generated."
        ),
        predict_state_config=PREDICT_STATE_CONFIG,
        require_confirmation=False,
    )
# --- end doc

# --- Doc (block 3)
# Tells the runtime to stream tool-argument deltas straight into
# `state.document` while `write_document` is still streaming — matches
# LGP's StateStreamingMiddleware setup.
PREDICT_STATE_CONFIG: dict[str, dict[str, str]] = {
    "document": {
        "tool": "write_document",
        "tool_argument": "document",
    }
}
# --- end doc
