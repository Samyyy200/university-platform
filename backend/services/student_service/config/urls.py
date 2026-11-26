from django.urls import include, path

from fs_common.urls import common_urlpatterns

urlpatterns = common_urlpatterns("api/students") + [
    path("api/students/", include("students.urls")),
]
