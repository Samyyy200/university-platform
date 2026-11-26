from django.urls import include, path

from fs_common.urls import common_urlpatterns

urlpatterns = common_urlpatterns("api/auth") + [
    path("api/auth/", include("accounts.urls")),
]
