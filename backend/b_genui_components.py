# ADDED (FINDINGS.md #19): the agent for the Components and surfaces pages (generative-ui/components and its sub-pages).
# The pages say "Already have CopilotKit running? Do step 3 only ... Your agent must pass the run's tools and context to
# its model, as in step 2", but give no Microsoft Agent Framework agent. The quickstart agent gets the render_ui tool
# but not the context entry that holds the render_ui guide, so nothing renders.
# FIX: the Readables page's ContextAwareAgent (a_app_context.py, verbatim: context entries -> a system message)
# with the system prompt of the page's step-2 agent.
from agent_framework import Agent, BaseChatClient
from agent_framework_ag_ui import AgentFrameworkAgent

from a_app_context import ContextAwareAgent


def create_genui_components_agent(chat_client: BaseChatClient) -> AgentFrameworkAgent:
    base_agent = Agent(
        name="genui_components_agent",
        # doc: step 2's systemPrompts[0], https://docs.copilotkit.ai/ms-agent-python/generative-ui/components
        instructions="You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        client=chat_client,
    )
    return ContextAwareAgent(
        agent=base_agent,
        name="GenerativeUIComponentsAgent",
        description="Assistant that passes the run's context entries (the render_ui guide) to its model.",
        require_confirmation=False,
    )
