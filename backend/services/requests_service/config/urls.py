from django.urls import include, path

from fs_common.urls import common_urlpatterns

urlpatterns = common_urlpatterns("api/requests") + [
    path("api/requests/", include("requestsapp.urls")),
]
