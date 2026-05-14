import pytest
from models import UserModel, AuthModel


class TestUserModel:
    def test_user_model_exists(self):
        assert UserModel is not None

    def test_user_model_has_create_method(self):
        assert hasattr(UserModel, 'create') or callable(UserModel.create)

    def test_user_model_has_find_by_email_method(self):
        assert hasattr(UserModel, 'findByEmail') or hasattr(UserModel, 'find_by_email') or callable(UserModel.findByEmail) or callable(UserModel.find_by_email)

    def test_user_model_has_find_by_id_method(self):
        assert hasattr(UserModel, 'findById') or hasattr(UserModel, 'find_by_id') or callable(UserModel.findById) or callable(UserModel.find_by_id)


class TestAuthModel:
    def test_auth_model_exists(self):
        assert AuthModel is not None

    def test_auth_model_has_validate_credentials_method(self):
        assert hasattr(AuthModel, 'validateCredentials') or hasattr(AuthModel, 'validate_credentials') or callable(AuthModel.validateCredentials) or callable(AuthModel.validate_credentials)

    def test_auth_model_has_create_token_method(self):
        assert hasattr(AuthModel, 'createToken') or hasattr(AuthModel, 'create_token') or callable(AuthModel.createToken) or callable(AuthModel.create_token)