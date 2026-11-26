from datetime import timedelta  # noqa: F401
from pathlib import Path

from fs_common.settings import *  # noqa: F401,F403
from fs_common.settings import COMMON_APPS, database

BASE_DIR = Path(__file__).resolve().parent.parent
SERVICE_NAME = "auth"

INSTALLED_APPS = COMMON_APPS + ["accounts"]
ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"
DATABASES = database(BASE_DIR)
AUTH_USER_MODEL = "accounts.User"

STATIC_URL = f"/static/{SERVICE_NAME}/"
STATIC_ROOT = BASE_DIR / "staticfiles"

# The auth service is the only one that checks users against its database.
REST_FRAMEWORK = {
    **REST_FRAMEWORK,  # noqa: F405
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
}

AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
        "OPTIONS": {"min_length": 8},
    },
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]
