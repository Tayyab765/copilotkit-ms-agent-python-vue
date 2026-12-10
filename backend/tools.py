# ADDED: generative-ui/tool-rendering's agent.py does `from tools import get_weather_impl, ...`, but the
# page never shows a `tools` module. Minimal stand-ins with mock data (the page's renderers read
# city / temperature / humidity / wind_speed / conditions from get_weather's result).
_SALES_TODOS: list[dict] = []


def get_weather_impl(location: str) -> dict:
    return {"city": location, "temperature": 68, "humidity": 55, "wind_speed": 10, "conditions": "Sunny"}


def query_data_impl(query: str) -> list[dict]:
    return []


def manage_sales_todos_impl(todos: list[dict]) -> list[dict]:
    _SALES_TODOS[:] = todos
    return _SALES_TODOS


def get_sales_todos_impl() -> list[dict]:
    return _SALES_TODOS


def schedule_meeting_impl(*args, **kwargs) -> dict:
    return {}


def search_flights_impl(*args, **kwargs) -> list[dict]:
    return []
