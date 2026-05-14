import pytest
from models import ProductModel


class TestProductModel:
    def test_product_model_exists(self):
        assert ProductModel is not None

    def test_product_model_has_find_all_method(self):
        assert hasattr(ProductModel, 'findAll') or hasattr(ProductModel, 'find_all') or callable(ProductModel.findAll) or callable(ProductModel.find_all)

    def test_product_model_has_find_by_id_method(self):
        assert hasattr(ProductModel, 'findById') or hasattr(ProductModel, 'find_by_id') or callable(ProductModel.findById) or callable(ProductModel.find_by_id)

    def test_product_model_has_create_method(self):
        assert hasattr(ProductModel, 'create') or callable(ProductModel.create)

    def test_product_model_has_update_method(self):
        assert hasattr(ProductModel, 'update') or callable(ProductModel.update)

    def test_product_model_has_delete_method(self):
        assert hasattr(ProductModel, 'delete') or callable(ProductModel.delete)