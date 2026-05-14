import pytest
from db import getPostgresConnection, getMongoConnection, getRedisClient


class TestPostgresConnection:
    def test_get_postgres_connection_returns_object(self):
        conn = getPostgresConnection()
        assert conn is not None

    def test_get_postgres_connection_has_execute_method(self):
        conn = getPostgresConnection()
        assert hasattr(conn, 'execute')

    def test_get_postgres_connection_has_close_method(self):
        conn = getPostgresConnection()
        assert hasattr(conn, 'close')


class TestMongoConnection:
    def test_get_mongo_connection_returns_object(self):
        conn = getMongoConnection()
        assert conn is not None

    def test_get_mongo_connection_has_find_method(self):
        conn = getMongoConnection()
        assert hasattr(conn, 'find')

    def test_get_mongo_connection_has_insert_method(self):
        conn = getMongoConnection()
        assert hasattr(conn, 'insert')


class TestRedisClient:
    def test_get_redis_client_returns_object(self):
        client = getRedisClient()
        assert client is not None

    def test_get_redis_client_has_get_method(self):
        client = getRedisClient()
        assert hasattr(client, 'get')

    def test_get_redis_client_has_set_method(self):
        client = getRedisClient()
        assert hasattr(client, 'set')

    def test_get_redis_client_has_delete_method(self):
        client = getRedisClient()
        assert hasattr(client, 'delete')