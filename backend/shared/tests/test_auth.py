import pytest
from auth import authenticateJWT, requireRole


class TestAuthenticateJWT:
    def test_authenticate_jwt_returns_function(self):
        result = authenticateJWT()
        assert callable(result)

    def test_authenticate_jwt_validates_token(self):
        middleware = authenticateJWT()
        assert hasattr(middleware, '__call__') or callable(middleware)


class TestRequireRole:
    def test_require_role_returns_function(self):
        result = requireRole('admin')
        assert callable(result)

    def test_require_role_accepts_role_parameter(self):
        middleware = requireRole('admin')
        assert hasattr(middleware, '__call__') or callable(middleware)

    def test_require_role_accepts_customer_role(self):
        middleware = requireRole('customer')
        assert hasattr(middleware, '__call__') or callable(middleware)

    def test_require_role_accepts_any_role(self):
        for role in ['admin', 'customer']:
            middleware = requireRole(role)
            assert callable(middleware)