from django.urls import path

from . import views

urlpatterns = [
    path("admin-panel/", views.admin_panel, name="admin_panel"),
    path("", views.home, name="home"),
    path("map/", views.map_page, name="map"),
    path("requests/", views.requests_page, name="requests"),
    path("specialties/", views.specialties, name="specialties"),
    path("info/", views.info, name="info"),
    path("st/", views.st, name="st"),
    path("mi/", views.mi, name="mi"),
    path("professors/", views.professors, name="professors"),
    path("staff/", views.staff, name="staff"),
    path("healthz/", views.healthz, name="healthz"),
]
