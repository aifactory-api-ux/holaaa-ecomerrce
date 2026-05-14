import pytest
from routes import router, getProducts, getProductById, createProduct, updateProduct, deleteProduct


class TestProductRoutes:
    def test_router_exists(self):
        assert router is not None

    def test_get_products_route_exists(self):
        assert getProducts is not None

    def test_get_product_by_id_route_exists(self):
        assert getProductById is not None

    def test_create_product_route_exists(self):
        assert createProduct is not None

    def test_update_product_route_exists(self):
        assert updateProduct is not None

    def test_delete_product_route_exists(self):
        assert deleteProduct is not None

    def test_routes_are_callable(self):
        assert callable(getProducts)
        assert callable(getProductById)
        assert callable(createProduct)
        assert callable(updateProduct)
        assert callable(deleteProduct)