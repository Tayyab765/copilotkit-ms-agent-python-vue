# ADDED: Build with agents (docs.copilotkit.ai/vue/ms-agent-python/build-with-agents) has no app code: it
# connects a coding agent to the CopilotKit MCP docs server. To show that server answering in this harness,
# the quickstart's agent (main.py) gets the page's MCP server as a tool, and the clip asks the page's own
# test prompt: "Use CopilotKit's search-docs tool to find documentation for useFrontendTool."
from agent_framework import Agent, MCPStreamableHTTPTool

from main import chat_client  # the quickstart's client (OPENAI_API_KEY)

# doc: the page's HTTP transport config: {"mcpServers": {"CopilotKit MCP": {"url": "https://mcp.copilotkit.ai/mcp"}}}
COPILOTKIT_MCP_URL = "https://mcp.copilotkit.ai/mcp"


def create_build_with_agents_agent() -> Agent:
    return Agent(
        name="MyAgent",
        instructions=(
            "You are a helpful assistant. Use the CopilotKit MCP tools to answer questions about "
            "CopilotKit, and summarise what they return."
        ),
        client=chat_client,
        tools=[MCPStreamableHTTPTool(name="CopilotKit MCP", url=COPILOTKIT_MCP_URL)],
    )
