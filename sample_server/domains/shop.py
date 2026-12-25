"""Online shop tools with fake data."""

from mcp.server.mcpserver import MCPServer

ORDERS = {9: "delayed", 12: "shipped", 15: "delivered"}
FAQ = {
    "shipping": "Shipping takes 3 to 5 working days.",
    "return": "Returns are accepted within 30 days.",
    "refund": "Refunds reach your card within 7 days.",
}

mcp = MCPServer("sample-shop")


@mcp.tool()
def check_order(order_id: int) -> str:
    """Get the current status of an order."""
    return ORDERS.get(order_id, "order not found")


@mcp.tool()
def request_refund(order_id: int) -> str:
    """Ask for a refund of an order. Use only when the customer wants their money back."""
    if order_id not in ORDERS:
        return "order not found"
    return f"refund requested for order {order_id}"


@mcp.tool()
def search_faq(question: str) -> str:
    """Answer general questions about shipping, returns and refund rules."""
    words = question.lower()
    return next((answer for topic, answer in FAQ.items() if topic in words), "no answer found")
