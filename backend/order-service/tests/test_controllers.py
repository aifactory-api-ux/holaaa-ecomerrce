import pytest
from controllers import OrderController


class TestOrderController:
    def test_order_controller_exists(self):
        assert OrderController is not None

    def test_order_controller_has_get_orders_method(self):
        assert hasattr(OrderController, 'getOrders') or hasattr(OrderController, 'get_orders') or callable(OrderController.getOrders) or callable(OrderController.get_orders)

    def test_order_controller_has_get_order_by_id_method(self):
        assert hasattr(OrderController, 'getOrderById') or hasattr(OrderController, 'get_order_by_id') or callable(OrderController.getOrderById) or callable(OrderController.get_order_by_id)

    def test_order_controller_has_checkout_method(self):
        assert hasattr(OrderController, 'checkout') or callable(OrderController.checkout)