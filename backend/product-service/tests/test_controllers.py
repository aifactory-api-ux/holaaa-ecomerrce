import pytest
from controllers import ProductController


class TestProductController:
    def test_product_controller_exists(self):
        assert ProductController is not None

    def test_product_controller_has_get_all_method(self):
        assert hasattr(ProductController, 'getAll') or hasattr(ProductController, 'get_all') or callable(ProductController.getAll) or callable(ProductController.get_all)

    def test_product_controller_has_get_by_id_method(self):
        assert hasattr(ProductController, 'getById') or hasattr(ProductController, 'get_by_id') or callable(ProductController.getById) or callable(ProductController.get_by_id)

    def test_product_controller_has_create_method(self):
        assert hasattr(ProductController, 'create') or callable(ProductController.create)

    def test_product_controller_has_update_method(self):
        assert hasattr(ProductController, 'update') or callable(ProductController.update)

    def test_product_controller_has_delete_method(self):
        assert hasattr(ProductController, 'delete') or callable(ProductController.delete)