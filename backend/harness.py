# ADDED: shared wiring for the page agents. The guide pages pass a `chat_client` they never build
# and never show how their agent is served; both come from the quickstart (backend/main.py).
import importlib
import traceback

from agent_framework import Agent
from agent_framework.ag_ui import add_agent_framework_fastapi_endpoint
from fastapi import FastAPI

from main import chat_client  # ADDED: the quickstart's own client (OPENAI_API_KEY, OPENAI_CHAT_MODEL_ID)


def quickstart_agent() -> Agent:
    """ADDED: stand-in for pages that show only frontend code: the quickstart's agent."""
    return Agent(
        name="MyAgent",
        instructions="You are a helpful assistant.",
        client=chat_client,
    )


def mount(app: FastAPI, path: str, build, group: str, **kwargs) -> None:
    """ADDED: serve one page agent at /<path>, the way the quickstart serves its agent.

    Each mount is isolated, so one broken page module cannot take the others down; the
    traceback goes to logs/backend-<port>.log. single_user=True: see main.py (CHANGED).
    """
    try:
        agent = build() if callable(build) else build
        add_agent_framework_fastapi_endpoint(app=app, agent=agent, path=path, single_user=True, **kwargs)
        print(f"[{group}] mounted {path}", flush=True)
    except Exception:
        print(f"[{group}] FAILED {path}", flush=True)
        traceback.print_exc()


def attr(module: str, name: str):
    """ADDED: lazy import, so an import error in one page module is logged, not fatal."""
    return lambda: getattr(importlib.import_module(module), name)
