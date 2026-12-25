"""Law firm front desk tools with fake data."""

from typing import Literal

from mcp.server.mcpserver import MCPServer

CASES = {31: "waiting for court date", 47: "documents under review"}
FEES = "First consultation is free for 30 minutes. After that, fees depend on the practice area."

mcp = MCPServer("sample-law-firm")


@mcp.tool()
def check_case_status(case_id: int) -> str:
    """Get the status of a client's existing case."""
    return CASES.get(case_id, "case not found")


@mcp.tool()
def book_consultation(practice_area: Literal["property", "family", "employment"]) -> str:
    """Book a consultation. Use only when the person asks to book or meet a lawyer."""
    return f"consultation requested for {practice_area} law"


@mcp.tool()
def get_fee_info() -> str:
    """Explain what the firm charges."""
    return FEES


@mcp.tool()
def escalate_to_lawyer(reason: str) -> str:
    """Alert a lawyer at once. Use for urgent matters such as an arrest or a deadline today."""
    return "a lawyer has been alerted"
