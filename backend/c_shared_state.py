# Doc: shared-state (vue/ms-agent-python; same block on the React page), both blocks titled src/agents/shared_state_read_write_agent.py,
# verbatim between "--- Doc" and "--- end doc" (block 2's imports moved to the top so block 1 can follow).
from typing import Annotated

from agent_framework import Agent, BaseChatClient, tool
from agent_framework_ag_ui import AgentFrameworkAgent
from pydantic import Field

# ADDED: the agent uses SYSTEM_PROMPT ("tells the model to call set_notes") but the page never shows it.
SYSTEM_PROMPT = (
    "You are a helpful assistant. Read the user's `preferences` from shared state and adapt every "
    "response to them (name, tone, language, interests). When you learn something worth remembering "
    "about the user, call `set_notes` with the FULL updated list of short notes."
)

# --- Doc (block 1)
STATE_SCHEMA: dict[str, object] = {
    "preferences": {
        "type": "object",
        "description": (
            "User-supplied preferences. Adapt every response to match. "
            "Address the user by name when appropriate."
        ),
        "properties": {
            "name": {"type": "string"},
            "tone": {"type": "string"},
            "language": {"type": "string"},
            "interests": {"type": "array", "items": {"type": "string"}},
        },
    },
    "notes": {
        "type": "array",
        "items": {"type": "string"},
        "description": (
            "Short notes the agent has chosen to remember about the "
            "user. Updated by calling `set_notes` with the FULL list."
        ),
    },
}
# --- end doc

# --- Doc (block 2, imports above)
PREDICT_STATE_CONFIG: dict[str, dict[str, str]] = {
    "notes": {
        "tool": "set_notes",
        "tool_argument": "notes",
    },
}


@tool(
    name="set_notes",
    description=(
        "Replace the notes array in shared state with the full updated "
        "list. Always pass the FULL list of short note strings "
        "(existing notes + any new ones), not a diff. Keep each note "
        "short (< 120 chars)."
    ),
)
def set_notes(
    notes: Annotated[
        list[str],
        Field(
            description=(
                "The complete updated list of short note strings. "
                "Must include every existing note you want to keep "
                "plus any new ones."
            )
        ),
    ],
) -> str:
    """Push the agent-authored notes into AG-UI shared state."""
    return f"Notes updated. Tracking {len(notes)} note(s)."


def create_shared_state_read_write_agent(
    chat_client: BaseChatClient,
) -> AgentFrameworkAgent:
    base_agent = Agent(
        client=chat_client,
        name="shared_state_read_write_agent",
        instructions=SYSTEM_PROMPT,  # tells the model to call set_notes
        tools=[set_notes],
    )

    return AgentFrameworkAgent(
        agent=base_agent,
        name="CopilotKitMSAgentSharedStateReadWriteAgent",
        description=(
            "Bidirectional shared-state demo. Reads UI-written "
            "`preferences` from shared state every turn and writes "
            "agent-authored `notes` back via the `set_notes` tool."
        ),
        state_schema=STATE_SCHEMA,
        predict_state_config=PREDICT_STATE_CONFIG,
        require_confirmation=False,
    )
# --- end doc
