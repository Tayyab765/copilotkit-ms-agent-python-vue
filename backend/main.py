from __future__ import annotations  # (doc line 1; must stay first)
# HARNESS: the Vue quickstart (docs.copilotkit.ai/vue/ms-agent-python) sets up only BuiltInAgent and shows no
# Microsoft Agent Framework code. This is the Microsoft Agent Framework quickstart's Python main.py
# (docs.copilotkit.ai/ms-agent-python/quickstart, Python tab), copied from the ms-agent-python/react harness:
# the agent every Vue guide page that shows no agent of its own reaches through the runtime (server.agents.ts).
import os
import uvicorn
from agent_framework import Agent
from agent_framework.openai import OpenAIChatClient
from agent_framework.ag_ui import add_agent_framework_fastapi_endpoint
from azure.identity import DefaultAzureCredential
from dotenv import load_dotenv
from fastapi import FastAPI

load_dotenv()

def _build_chat_client():
    if os.getenv("AZURE_OPENAI_ENDPOINT"):
        azure_api_key = os.getenv("AZURE_OPENAI_API_KEY")
        return OpenAIChatClient(
            model=os.getenv("AZURE_OPENAI_CHAT_DEPLOYMENT_NAME", "gpt-6-luna"),
            api_key=azure_api_key,
            credential=None if azure_api_key else DefaultAzureCredential(),
            azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT"),
        )
    if os.getenv("OPENAI_API_KEY"):
        return OpenAIChatClient(
            model=os.getenv("OPENAI_CHAT_MODEL_ID", "gpt-6-luna"),
            api_key=os.getenv("OPENAI_API_KEY"),
        )
    raise RuntimeError(
        "Set AZURE_OPENAI_ENDPOINT (uses az login unless AZURE_OPENAI_API_KEY is set) or OPENAI_API_KEY."
    )

chat_client = _build_chat_client()

agent = Agent(
    name="MyAgent",
    instructions="You are a helpful assistant.",
    client=chat_client,
)

app = FastAPI(title="Microsoft Agent Framework - Quickstart")
# CHANGED: single_user=True added. As published, agent-framework-ag-ui raises at startup:
# "AG-UI endpoint authorization must be explicit ... or declare single_user=True." (FINDINGS.md minor note)
add_agent_framework_fastapi_endpoint(app=app, agent=agent, path="/", single_user=True)

if __name__ == "__main__":
    # CHANGED: run with `uvicorn main:app --port 8271` from start-all.sh (QA-RULES §4: never 8000).
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
