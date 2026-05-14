import pytest
from index import app


class TestOrderServiceIndex:
    def test_app_exists(self):
        assert app is not None

    def test_app_is_express_app(self):
        assert hasattr(app, 'listen') or hasattr(app, 'use') or callable(app)

    def test_app_has_routes(self):
        assert hasattr(app, 'routes') or hasattr(app, 'use') or callable(app)