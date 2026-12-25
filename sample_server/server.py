"""Sample MCP servers with fake data, for trying Tool Tester.

    http://127.0.0.1:8000/shop
    http://127.0.0.1:8000/law
    http://127.0.0.1:8000/realestate
"""

import contextlib

import uvicorn
from starlette.applications import Starlette
from starlette.middleware.cors import CORSMiddleware

from domains import law_firm, real_estate, shop

SERVERS = {"/shop": shop.mcp, "/law": law_firm.mcp, "/realestate": real_estate.mcp}
ALLOWED_ORIGINS = ["http://localhost:5173", "http://127.0.0.1:5173"]

routes = [
    route
    for path, server in SERVERS.items()
    for route in server.streamable_http_app(streamable_http_path=path, stateless_http=True).routes
]


@contextlib.asynccontextmanager
async def lifespan(_app):
    async with contextlib.AsyncExitStack() as stack:
        for server in SERVERS.values():
            await stack.enter_async_context(server.session_manager.run())
        yield


app = CORSMiddleware(
    Starlette(routes=routes, lifespan=lifespan),
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["*"],
    expose_headers=["Mcp-Session-Id"],
)

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
