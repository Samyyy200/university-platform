from django.db import models
from django.core.validators import RegexValidator

class Student(models.Model):
    matricule = models.CharField(
        max_length=10,
        unique=True,
        validators=[
            RegexValidator(
                regex=r'^[0-9]{10}$',
                message='Matricule must contain exactly 10 digits.'
            )
        ]
    )

    departement = models.CharField(max_length=100)
    year = models.PositiveSmallIntegerField()
    groupe = models.PositiveSmallIntegerField()

    def __str__(self):
        return self.matricule