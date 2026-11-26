from django.urls import path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("programs", views.ProgramViewSet)
router.register("years", views.YearViewSet)
router.register("semesters", views.SemesterViewSet)
router.register("modules", views.ModuleViewSet)
router.register("professors", views.ProfessorViewSet)

urlpatterns = [
    path("curriculum/", views.curriculum_list),
    path("curriculum/<slug:code>/", views.curriculum_detail),
    path("search/", views.search),
] + router.urls
