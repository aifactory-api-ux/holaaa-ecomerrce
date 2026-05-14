import pytest
from services import ProductService


class TestProductService:
    def test_product_service_exists(self):
        assert ProductService is not None

    def test_product_service_has_get_all_products_method(self):
        assert hasattr(ProductService, 'getAllProducts') or hasattr(ProductService, 'get_all_products') or callable(ProductService.getAllProducts) or callable(ProductService.get_all_products)

    def test_product_service_has_get_product_by_id_method(self):
        assert hasattr(ProductService, 'getProductById') or hasattr(ProductService, 'get_product_by_id') or callable(ProductService.getProductById) or callable(ProductService.get_product_by_id)

    def test_product_service_has_create_product_method(self):
        assert hasattr(ProductService, 'createProduct') or hasattr(ProductService, 'create_product') or callable(ProductService.createProduct) or callable(ProductService.create_product)

    def test_product_service_has_update_product_method(self):
        assert hasattr(ProductService, 'updateProduct') or hasattr(ProductService, 'update_product') or callable(ProductService.updateProduct) or callable(ProductService.update_product)

    def test_product_service_has_delete_product_method(self):
        assert hasattr(ProductService, 'deleteProduct') or hasattr(ProductService, 'delete_product') or callable(ProductService.deleteProduct) or callable(ProductService.delete_product)