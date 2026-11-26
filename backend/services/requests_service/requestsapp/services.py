"""Calls to other microservices and notifications."""

import logging

import requests
from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger(__name__)


class StudentServiceUnavailable(Exception):
    pass


def verify_student(matricule):
    """Return the student's profile dict, or None if unknown/inactive.

    Raises StudentServiceUnavailable if the student microservice is down.
    """
    if not settings.VERIFY_STUDENT:
        return {"matricule": matricule}
    url = f"{settings.STUDENT_SERVICE_URL.rstrip('/')}/api/students/internal/verify/"
    try:
        resp = requests.get(
            url,
            params={"matricule": matricule},
            headers={"X-Internal-Key": settings.INTERNAL_API_KEY},
            timeout=settings.STUDENT_SERVICE_TIMEOUT,
        )
    except requests.RequestException as exc:
        logger.warning("student_service unreachable: %s", exc)
        raise StudentServiceUnavailable from exc
    if resp.status_code == 404:
        return None
    if resp.status_code != 200:
        logger.warning("student_service returned %s", resp.status_code)
        raise StudentServiceUnavailable
    data = resp.json()
    return data if data.get("is_active") else None


def notify_status_change(student_request):
    """E-mail the student when staff update the request (best effort)."""
    if not student_request.email:
        return
    body = (
        f"Bonjour {student_request.full_name},\n\n"
        f"Votre demande « {student_request.request_type.title} » "
        f"({student_request.reference}) est maintenant : "
        f"{student_request.get_status_display()}.\n"
    )
    if student_request.staff_comment:
        body += f"\nMessage de l'administration :\n{student_request.staff_comment}\n"
    body += "\n— 4 STUDENT, Université de Boumerdes\n"
    try:
        send_mail(
            subject=f"[4 STUDENT] Demande {student_request.reference} : "
            f"{student_request.get_status_display()}",
            message=body,
            from_email=None,
            recipient_list=[student_request.email],
            fail_silently=False,
        )
    except Exception:  # noqa: BLE001 - never fail the API call because of e-mail
        logger.exception("Could not send status e-mail for %s", student_request.reference)
