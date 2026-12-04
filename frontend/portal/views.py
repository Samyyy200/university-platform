from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import render


def _page(template, active):
    def view(request):
        return render(request, f"portal/pages/{template}.html", {"active": active})

    view.__name__ = f"page_{template}"
    return view


home = _page("home", "accueil")
map_page = _page("map", "map")
requests_page = _page("requests", "demande")
specialties = _page("specialties", "specialities")
info = _page("info", "specialities")
st = _page("st", "specialities")
mi = _page("mi", "specialities")
professors = _page("professors", "emails")
staff = _page("staff", "")


def healthz(request):
    return JsonResponse({"status": "ok", "service": "frontend"})


def not_found(request, exception=None):
    return render(request, "portal/404.html", {"active": ""}, status=404)


def admin_panel(request):
    return render(request, "portal/admin.html", {"portal_config": {"api": settings.API_ORIGINS}})
