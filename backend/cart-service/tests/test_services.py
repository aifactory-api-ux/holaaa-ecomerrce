import pytest
from services import CartService


class TestCartService:
    def test_cart_service_exists(self):
        assert CartService is not None

    def test_cart_service_has_get_cart_method(self):
        assert hasattr(CartService, 'getCart') or hasattr(CartService, 'get_cart') or callable(CartService.getCart) or callable(CartService.get_cart)

    def test_cart_service_has_add_to_cart_method(self):
        assert hasattr(CartService, 'addToCart') or hasattr(CartService, 'add_to_cart') or callable(CartService.addToCart) or callable(CartService.add_to_cart)

    def test_cart_service_has_remove_from_cart_method(self):
        assert hasattr(CartService, 'removeFromCart') or hasattr(CartService, 'remove_from_cart') or callable(CartService.removeFromCart) or callable(CartService.remove_from_cart)