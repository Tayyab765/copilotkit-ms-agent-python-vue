# ADDED: page agents on port 8272. The Vue guide pages show their Microsoft Agent Framework agents but never
# how each is served; each is mounted here at the path its runtime prefix calls (my-copilot-app/server.agents.ts),
# the way the quickstart serves its agent (main.py). One broken page module cannot take the others down
# (harness.mount logs the traceback to logs/backend-8272.log).
from fastapi import FastAPI

from harness import attr, mount
from main import chat_client

app = FastAPI()  # ADDED

mount(app, "/build-with-agents", lambda: __import__("build_with_agents").create_build_with_agents_agent(), "pages")
mount(app, "/shared-state", lambda: __import__("c_shared_state").create_shared_state_read_write_agent(chat_client), "pages")
mount(app, "/shared-state-streaming", lambda: __import__("c_shared_state_streaming").create_shared_state_streaming_agent(chat_client), "pages")
mount(app, "/state-rendering", lambda: __import__("b_state_rendering").create_shared_state_streaming_agent(chat_client), "pages")
mount(app, "/hitl", attr("c_hitl", "agent"), "pages")
mount(app, "/readables", lambda: __import__("a_app_context").create_agent(chat_client), "pages")
mount(app, "/subagents", lambda: __import__("c_subagents").create_subagents_agent(chat_client), "pages")
# Components and surfaces + sub-pages: passes the run's context (render_ui guide) to the model (FINDINGS.md #19)
mount(app, "/genui-components", lambda: __import__("b_genui_components").create_genui_components_agent(chat_client), "pages")
mount(app, "/tool-rendering", lambda: __import__("b_tool_rendering").create_tool_rendering_agent(chat_client), "pages")
