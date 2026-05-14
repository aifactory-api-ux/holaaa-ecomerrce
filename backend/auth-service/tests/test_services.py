import pytest
from services import AuthService


class TestAuthService:
    def test_auth_service_exists(self):
        assert AuthService is not None

    def test_auth_service_has_register_method(self):
        assert hasattr(AuthService, 'register') or callable(AuthService.register)

    def test_auth_service_has_login_method(self):
        assert hasattr(AuthService, 'login') or callable(AuthService.login)

    def test_auth_service_has_get_user_by_id_method(self):
        assert hasattr(AuthService, 'getUserById') or hasattr(AuthService, 'get_user_by_id') or callable(AuthService.getUserById) or callable(AuthService.get_user_by_id)