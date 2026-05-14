import pytest
from models import CartModel


class TestCartModel:
    def test_cart_model_exists(self):
        assert CartModel is not None

    def test_cart_model_has_get_cart_method(self):
        assert hasattr(CartModel, 'getCart') or hasattr(CartModel, 'get_cart') or callable(CartModel.getCart) or callable(CartModel.get_cart)

    def test_cart_model_has_add_item_method(self):
        assert hasattr(CartModel, 'addItem') or hasattr(CartModel, 'add_item') or callable(CartModel.addItem) or callable(CartModel.add_item)

    def test_cart_model_has_remove_item_method(self):
        assert hasattr(CartModel, 'removeItem') or hasattr(CartModel, 'remove_item') or callable(CartModel.removeItem) or callable(CartModel.remove_item)

    def test_cart_model_has_clear_cart_method(self):
        assert hasattr(CartModel, 'clearCart') or hasattr(CartModel, 'clear_cart') or callable(CartModel.clearCart) or callable(CartModel.clear_cart)