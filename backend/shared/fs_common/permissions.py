"""Permissions based on the claims stored in the JWT (no user DB needed)."""

import hmac

from django.conf import settings
from rest_framework.permissions import SAFE_METHODS, BasePermission

STUDENT = "student"
STAFF = "staff"


def claim(request, name, default=None):
    """Read a claim from the validated access token of the request."""
    token = getattr(request, "auth", None)
    if token is None:
        return default
    try:
        return token.get(name, default)
    except AttributeError:
        return default


def is_authenticated(request):
    return bool(request.user and request.user.is_authenticated and request.auth is not None)


class IsStudent(BasePermission):
    message = "Student account required."

    def has_permission(self, request, view):
        return is_authenticated(request) and claim(request, "role") == STUDENT


class IsStaffRole(BasePermission):
    message = "Staff account required."

    def has_permission(self, request, view):
        return is_authenticated(request) and claim(request, "role") == STAFF


class IsStaffOrReadOnly(BasePermission):
    """Anyone can read, only staff can write."""

    message = "Only staff can modify this resource."

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return is_authenticated(request) and claim(request, "role") == STAFF


class IsInternalService(BasePermission):
    """Service-to-service calls carry a shared secret in X-Internal-Key."""

    message = "Internal endpoint."

    def has_permission(self, request, view):
        provided = request.headers.get("X-Internal-Key", "")
        return hmac.compare_digest(provided, settings.INTERNAL_API_KEY)
