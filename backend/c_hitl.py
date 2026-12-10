# Doc: human-in-the-loop (vue/ms-agent-python; same block on the React page), block titled agent/src/agent.py, verbatim.
from main import chat_client  # ADDED: the block uses `chat_client` but never builds it (quickstart's client)

from agent_framework import Agent
from agent_framework.ag_ui import add_agent_framework_fastapi_endpoint
from fastapi import FastAPI

# Frontend tools registered with useHumanInTheLoop are automatically available
agent = Agent(
    name="sample_agent",
    instructions="You are a helpful assistant.",
    client=chat_client,
)

app = FastAPI(title="AG-UI Server (Python)")
# CHANGED: single_user=True (see main.py). pages.py mounts this `agent` at /hitl.
add_agent_framework_fastapi_endpoint(app=app, agent=agent, path="/", single_user=True)
