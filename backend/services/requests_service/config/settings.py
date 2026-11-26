from pathlib import Path

from fs_common.settings import *  # noqa: F401,F403
from fs_common.settings import COMMON_APPS, database, env, env_bool

BASE_DIR = Path(__file__).resolve().parent.parent
SERVICE_NAME = "requests"

INSTALLED_APPS = COMMON_APPS + ["requestsapp"]
ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"
DATABASES = database(BASE_DIR)

STATIC_URL = f"/static/{SERVICE_NAME}/"
STATIC_ROOT = BASE_DIR / "staticfiles"

# Uploaded documents are private: they are never served as static/media files,
# only through an authenticated endpoint (see requestsapp.views.attachment).
MEDIA_ROOT = Path(env("MEDIA_ROOT", str(BASE_DIR / "media")))
MAX_UPLOAD_BYTES = 5 * 1024 * 1024
ALLOWED_UPLOAD_EXTENSIONS = {".pdf", ".jpg", ".jpeg", ".png"}

# Inter-service call: check that the student exists before accepting a request.
STUDENT_SERVICE_URL = env("STUDENT_SERVICE_URL", "http://127.0.0.1:8002")
VERIFY_STUDENT = env_bool("VERIFY_STUDENT", True)
STUDENT_SERVICE_TIMEOUT = float(env("STUDENT_SERVICE_TIMEOUT", "3"))
