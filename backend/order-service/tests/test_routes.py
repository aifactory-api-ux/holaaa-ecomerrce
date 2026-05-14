import pytest
from routes import router, getOrders, getOrderById, checkout


class TestOrderRoutes:
    def test_router_exists(self):
        assert router is not None

    def test_get_orders_route_exists(self):
        assert getOrders is not None

    def test_get_order_by_id_route_exists(self):
        assert getOrderById is not None

    def test_checkout_route_exists(self):
        assert checkout is not None

    def test_routes_are_callable(self):
        assert callable(getOrders)
        assert callable(getOrderById)
        assert callable(checkout)