from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "matricule", "full_name", "email", "role")
        read_only_fields = ("id", "matricule", "full_name", "role")


class LoginSerializer(TokenObtainPairSerializer):
    """Adds the identity of the user to the token, so that the other
    microservices never need to query the auth database."""

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["matricule"] = user.matricule
        token["full_name"] = user.full_name
        token["email"] = user.email
        token["role"] = user.role
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        if self.user.role != User.Role.STAFF:
            from rest_framework.exceptions import AuthenticationFailed
            raise AuthenticationFailed("Student login is disabled. Only staff accounts can sign in.")
        data["user"] = UserSerializer(self.user).data
        return data


class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True)

    def validate_old_password(self, value):
        if not self.context["request"].user.check_password(value):
            raise serializers.ValidationError("Current password is incorrect.")
        return value

    def validate_new_password(self, value):
        validate_password(value, self.context["request"].user)
        return value
