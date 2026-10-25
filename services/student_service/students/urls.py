
from django.urls import path
from . import views

urlpatterns = [
    path(
        'students/<str:matricule>/profile/',
        views.student_profile,
        name='student-profile'
    ),
]
