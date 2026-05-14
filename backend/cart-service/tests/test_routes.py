import pytest
from routes import router, getCart, addToCart, removeFromCart


class TestCartRoutes:
    def test_router_exists(self):
        assert router is not None

    def test_get_cart_route_exists(self):
        assert getCart is not None

    def test_add_to_cart_route_exists(self):
        assert addToCart is not None

    def test_remove_from_cart_route_exists(self):
        assert removeFromCart is not None

    def test_routes_are_callable(self):
        assert callable(getCart)
        assert callable(addToCart)
        assert callable(removeFromCart)