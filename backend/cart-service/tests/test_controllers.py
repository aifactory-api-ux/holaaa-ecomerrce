import pytest
from controllers import CartController


class TestCartController:
    def test_cart_controller_exists(self):
        assert CartController is not None

    def test_cart_controller_has_get_cart_method(self):
        assert hasattr(CartController, 'getCart') or hasattr(CartController, 'get_cart') or callable(CartController.getCart) or callable(CartController.get_cart)

    def test_cart_controller_has_add_item_method(self):
        assert hasattr(CartController, 'addItem') or hasattr(CartController, 'add_item') or callable(CartController.addItem) or callable(CartController.add_item)

    def test_cart_controller_has_remove_item_method(self):
        assert hasattr(CartController, 'removeItem') or hasattr(CartController, 'remove_item') or callable(CartController.removeItem) or callable(CartController.remove_item)