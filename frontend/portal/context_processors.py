from django.conf import settings
from django.templatetags.static import static
from django.urls import reverse

# (key used by the JS / "active" tab, label, url name)
NAV_ITEMS = [
    ("accueil", "Home", "home"),
    ("map", "MAP", "map"),
    ("demande", "Requests", "requests"),
    ("specialities", "Specialties", "specialties"),
    ("emails", "Professor Emails", "professors"),
]

# JS navigation keys (used by data-nav buttons injected in modals) -> url name
JS_ROUTES = {
    "accueil": "home",
    "map": "map",
    "demande": "requests",
    "specialities": "specialties",
    "speciality": "specialties",
    "informatique": "info",
    "st": "st",
    "mi": "mi",
    "emails": "professors",
    "staff": "staff",
}


def site(request):
    return {
        "nav_items": [{"key": k, "label": label, "url_name": n} for k, label, n in NAV_ITEMS],
        "fs_config": {
            "debug": settings.DEBUG,
            "api": settings.API_ORIGINS,
            "routes": {key: reverse(name) for key, name in JS_ROUTES.items()},
            "static": {"asset3": static("portal/images/asset_3.png")},
        },
    }
