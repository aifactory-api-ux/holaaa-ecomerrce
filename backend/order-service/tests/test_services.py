import pytest
from services import OrderService


class TestOrderService:
    def test_order_service_exists(self):
        assert OrderService is not None

    def test_order_service_has_get_orders_method(self):
        assert hasattr(OrderService, 'getOrders') or hasattr(OrderService, 'get_orders') or callable(OrderService.getOrders) or callable(OrderService.get_orders)

    def test_order_service_has_get_order_by_id_method(self):
        assert hasattr(OrderService, 'getOrderById') or hasattr(OrderService, 'get_order_by_id') or callable(OrderService.getOrderById) or callable(OrderService.get_order_by_id)

    def test_order_service_has_create_order_method(self):
        assert hasattr(OrderService, 'createOrder') or hasattr(OrderService, 'create_order') or callable(OrderService.createOrder) or callable(OrderService.create_order)

    def test_order_service_has_process_checkout_method(self):
        assert hasattr(OrderService, 'processCheckout') or hasattr(OrderService, 'process_checkout') or callable(OrderService.processCheckout) or callable(OrderService.process_checkout)