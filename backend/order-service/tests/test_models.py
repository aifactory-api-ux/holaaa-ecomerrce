import pytest
from models import OrderModel


class TestOrderModel:
    def test_order_model_exists(self):
        assert OrderModel is not None

    def test_order_model_has_find_by_user_id_method(self):
        assert hasattr(OrderModel, 'findByUserId') or hasattr(OrderModel, 'find_by_user_id') or callable(OrderModel.findByUserId) or callable(OrderModel.find_by_user_id)

    def test_order_model_has_find_by_id_method(self):
        assert hasattr(OrderModel, 'findById') or hasattr(OrderModel, 'find_by_id') or callable(OrderModel.findById) or callable(OrderModel.find_by_id)

    def test_order_model_has_create_method(self):
        assert hasattr(OrderModel, 'create') or callable(OrderModel.create)

    def test_order_model_has_update_status_method(self):
        assert hasattr(OrderModel, 'updateStatus') or hasattr(OrderModel, 'update_status') or callable(OrderModel.updateStatus) or callable(OrderModel.update_status)