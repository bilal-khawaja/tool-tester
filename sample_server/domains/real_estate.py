"""Real estate agency tools with fake data."""

from mcp.server.mcpserver import MCPServer

LISTINGS = {
    204: {"city": "Austin", "price": 420000, "bedrooms": 3},
    318: {"city": "Denver", "price": 310000, "bedrooms": 2},
}

mcp = MCPServer("sample-real-estate")


@mcp.tool()
def search_listings(city: str, max_price: int | None = None, bedrooms: int | None = None) -> list[int]:
    """Find homes for sale in a city, optionally by highest price and number of bedrooms."""
    return [
        listing_id
        for listing_id, home in LISTINGS.items()
        if home["city"].lower() == city.lower()
        and (max_price is None or home["price"] <= max_price)
        and (bedrooms is None or home["bedrooms"] == bedrooms)
    ]


@mcp.tool()
def get_listing(listing_id: int) -> str:
    """Get the details of one listing."""
    return str(LISTINGS.get(listing_id, "listing not found"))


@mcp.tool()
def schedule_viewing(listing_id: int, day: str) -> str:
    """Book a visit to a listing on a given day."""
    return f"viewing of listing {listing_id} requested for {day}"


@mcp.tool()
def cancel_viewing(listing_id: int) -> str:
    """Cancel a booked visit to a listing."""
    return f"viewing of listing {listing_id} cancelled"
