from pathlib import Path

from fs_common.settings import *  # noqa: F401,F403
from fs_common.settings import COMMON_APPS, database

BASE_DIR = Path(__file__).resolve().parent.parent
SERVICE_NAME = "academic"

INSTALLED_APPS = COMMON_APPS + ["academics"]
ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"
DATABASES = database(BASE_DIR)

STATIC_URL = f"/static/{SERVICE_NAME}/"
STATIC_ROOT = BASE_DIR / "staticfiles"
