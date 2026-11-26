from django.urls import include, path

from fs_common.urls import common_urlpatterns

urlpatterns = common_urlpatterns("api/academic") + [
    path("api/academic/", include("academics.urls")),
]
