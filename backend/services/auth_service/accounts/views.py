from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .serializers import ChangePasswordSerializer, LoginSerializer, UserSerializer


class LoginView(TokenObtainPairView):
    """POST matricule + password -> access/refresh tokens + user."""

    serializer_class = LoginSerializer
    throttle_scope = "login"
    permission_classes = ()
    authentication_classes = ()


class RefreshView(TokenRefreshView):
    throttle_scope = "login"
    permission_classes = ()
    authentication_classes = ()


class MeView(generics.RetrieveUpdateAPIView):
    """The logged-in user. Only the e-mail address can be edited."""

    serializer_class = UserSerializer
    http_method_names = ["get", "patch", "head", "options"]

    def get_object(self):
        return self.request.user


class ChangePasswordView(APIView):
    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        request.user.set_password(serializer.validated_data["new_password"])
        request.user.save(update_fields=["password"])
        return Response(status=status.HTTP_204_NO_CONTENT)
