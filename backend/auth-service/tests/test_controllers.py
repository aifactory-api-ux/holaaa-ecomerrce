import pytest
from controllers import AuthController


class TestAuthController:
    def test_auth_controller_exists(self):
        assert AuthController is not None

    def test_auth_controller_has_login_method(self):
        assert hasattr(AuthController, 'login') or callable(AuthController.login)

    def test_auth_controller_has_register_method(self):
        assert hasattr(AuthController, 'register') or callable(AuthController.register)

    def test_auth_controller_has_get_me_method(self):
        assert hasattr(AuthController, 'getMe') or hasattr(AuthController, 'get_me') or callable(AuthController.getMe) or callable(AuthController.get_me)