"""Helpers to build JWTs in tests without calling the auth service."""

from rest_framework_simplejwt.tokens import AccessToken


def token_for(
    matricule="202031012345",
    role="student",
    full_name="Amine Benali",
    email="amine@example.dz",
    user_id=1,
):
    token = AccessToken()
    token["user_id"] = user_id
    token["matricule"] = matricule
    token["role"] = role
    token["full_name"] = full_name
    token["email"] = email
    return str(token)


def authenticate(client, **kwargs):
    client.credentials(HTTP_AUTHORIZATION=f"Bearer {token_for(**kwargs)}")
    return client


def as_staff(client):
    return authenticate(
        client,
        matricule="staff01",
        role="staff",
        full_name="Staff",
        email="staff@example.dz",
        user_id=99,
    )
