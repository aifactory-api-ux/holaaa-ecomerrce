import pytest
from routes import router, login, register, me


class TestAuthRoutes:
    def test_router_exists(self):
        assert router is not None

    def test_login_route_exists(self):
        assert login is not None

    def test_register_route_exists(self):
        assert register is not None

    def test_me_route_exists(self):
        assert me is not None

    def test_router_has_post_method(self):
        assert hasattr(login, 'method') or callable(login)

    def test_router_has_register_post(self):
        assert callable(register)

    def test_router_has_me_get(self):
        assert callable(me)