import pytest
from types import User, Product, CartItem, Order


class TestUserType:
    def test_user_has_required_fields(self):
        user = User(
            id="123",
            email="test@example.com",
            name="Test User",
            role="customer",
            createdAt="2024-01-01T00:00:00Z"
        )
        assert user.id == "123"
        assert user.email == "test@example.com"
        assert user.name == "Test User"
        assert user.role == "customer"
        assert user.createdAt == "2024-01-01T00:00:00Z"

    def test_user_role_customer(self):
        user = User(
            id="1",
            email="cust@example.com",
            name="Customer",
            role="customer",
            createdAt="2024-01-01T00:00:00Z"
        )
        assert user.role == "customer"

    def test_user_role_admin(self):
        user = User(
            id="2",
            email="admin@example.com",
            name="Admin",
            role="admin",
            createdAt="2024-01-01T00:00:00Z"
        )
        assert user.role == "admin"


class TestProductType:
    def test_product_has_required_fields(self):
        product = Product(
            id="prod-1",
            name="Coffee Beans",
            description="Premium roast",
            price=19.99,
            imageUrl="http://example.com/coffee.jpg",
            stock=100,
            origin="Colombia",
            roastLevel="medium",
            createdAt="2024-01-01T00:00:00Z"
        )
        assert product.id == "prod-1"
        assert product.name == "Coffee Beans"
        assert product.description == "Premium roast"
        assert product.price == 19.99
        assert product.imageUrl == "http://example.com/coffee.jpg"
        assert product.stock == 100
        assert product.origin == "Colombia"
        assert product.roastLevel == "medium"

    def test_product_roast_level_light(self):
        product = Product(
            id="prod-2",
            name="Light Roast",
            description="Light roast coffee",
            price=15.99,
            imageUrl="http://example.com/light.jpg",
            stock=50,
            origin="Ethiopia",
            roastLevel="light",
            createdAt="2024-01-01T00:00:00Z"
        )
        assert product.roastLevel == "light"

    def test_product_roast_level_dark(self):
        product = Product(
            id="prod-3",
            name="Dark Roast",
            description="Dark roast coffee",
            price=17.99,
            imageUrl="http://example.com/dark.jpg",
            stock=75,
            origin="Brazil",
            roastLevel="dark",
            createdAt="2024-01-01T00:00:00Z"
        )
        assert product.roastLevel == "dark"


class TestCartItemType:
    def test_cart_item_required_fields(self):
        item = CartItem(productId="prod-1", quantity=2)
        assert item.productId == "prod-1"
        assert item.quantity == 2


class TestOrderType:
    def test_order_required_fields(self):
        order = Order(
            id="order-1",
            userId="user-1",
            items=[CartItem(productId="prod-1", quantity=2)],
            total=39.98,
            status="pending",
            createdAt="2024-01-01T00:00:00Z"
        )
        assert order.id == "order-1"
        assert order.userId == "user-1"
        assert len(order.items) == 1
        assert order.total == 39.98
        assert order.status == "pending"

    def test_order_statuses(self):
        statuses = ["pending", "paid", "shipped", "delivered", "cancelled"]
        for status in statuses:
            order = Order(
                id=f"order-{status}",
                userId="user-1",
                items=[],
                total=0,
                status=status,
                createdAt="2024-01-01T00:00:00Z"
            )
            assert order.status == status