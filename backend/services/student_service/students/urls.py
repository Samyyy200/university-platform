from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import InternalVerifyView, StudentViewSet

router = DefaultRouter()
router.register("", StudentViewSet, basename="student")

urlpatterns = [
    path("internal/verify/", InternalVerifyView.as_view(), name="internal-verify"),
] + router.urls
