
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Student
from .serializers import StudentSerializer

@api_view(['GET'])
def student_profile(request, matricule):
    try:
        student = Student.objects.get(matricule=matricule)
    except Student.DoesNotExist:
        return Response(
            {"error": "Student not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = StudentSerializer(student)
    return Response(serializer.data)
