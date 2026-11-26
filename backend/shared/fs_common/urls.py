"""URL helpers shared by services: health check + OpenAPI docs + admin."""

from django.contrib import admin
from django.urls import path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

from .views import health


def common_urlpatterns(prefix: str):
    """prefix: e.g. 'api/students' (no leading / and no trailing /)."""
    return [
        path(f"{prefix}/health/", health),
        path(f"{prefix}/schema/", SpectacularAPIView.as_view(), name="schema"),
        path(f"{prefix}/docs/", SpectacularSwaggerView.as_view(url_name="schema")),
        path(f"{prefix}/admin/", admin.site.urls),
    ]
