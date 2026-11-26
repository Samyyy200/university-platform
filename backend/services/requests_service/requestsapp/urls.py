from django.urls import path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("mine", views.MyRequestsViewSet, basename="my-requests")
router.register("manage", views.ManageViewSet, basename="manage-requests")

urlpatterns = [
    path("types/", views.catalog),
    path("submit/", views.SubmitView.as_view()),
    path("<int:pk>/attachment/", views.attachment),
] + router.urls
