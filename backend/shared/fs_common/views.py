from django.conf import settings
from django.db import connection
from django.http import JsonResponse


def health(request):
    """Liveness + DB check, used by Docker healthchecks and the gateway."""
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        db = "ok"
    except Exception:  # noqa: BLE001 - we only report status
        db = "error"
    status = 200 if db == "ok" else 503
    return JsonResponse(
        {
            "status": "ok" if db == "ok" else "degraded",
            "service": settings.SERVICE_NAME,
            "database": db,
        },
        status=status,
    )
