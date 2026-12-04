# 4 STUDENT — University of Boumerdes student portal

Campus map, administrative requests (Macaro, Chifa card, certificates…), curricula
(Computer Science, ST, Mathematics) and professor contacts.
Django **microservices** + a Django frontend, behind an nginx gateway.

```
                         ┌──────────────┐
 browser ──► gateway ───►│  frontend    │  pages + JS (Tailwind, no database)
            (nginx)      └──────────────┘
               │  /api/auth/      ┌──────────────┐
               ├─────────────────►│ auth         │  accounts, login, JWT        (db: auth)
               │  /api/students/  ├──────────────┤
               ├─────────────────►│ students     │  student records             (db: students)
               │  /api/academic/  ├──────────────┤
               ├─────────────────►│ academic     │  programs, modules, profs    (db: academic)
               │  /api/requests/  ├──────────────┤
               └─────────────────►│ requests     │  requests, uploads, e-mails  (db: requests)
                                  └──────┬───────┘
                                         │ X-Internal-Key  (verify the student exists)
                                         ▼
                                      students
```

* **One database per service** (SQLite in dev, PostgreSQL in Docker).
* **JWT auth**: `auth` signs the token (it carries matricule, name, e-mail, role). The other
  services verify it with the shared key and never query the auth database.
* **Roles**: `student` (send/follow requests) and `staff` (dashboard at `/staff/`, edit data).
* A request is always created for the identity **inside the token**, never from form fields.
* Shared code lives in `backend/shared/fs_common` (settings, permissions, health check).

## Repository layout

```
backend/
  shared/fs_common/        shared settings + permissions
  services/
    auth_service/          /api/auth/…       login, refresh, me, change-password
    student_service/       /api/students/…   me, lookup, staff CRUD, internal verify
    academic_service/      /api/academic/…   curriculum, programs, modules, professors, search
    requests_service/      /api/requests/…   types, submit, mine, manage, attachment
frontend/                  Django pages, templates (base.html + pages/), static JS/CSS
gateway/nginx.conf         single entry point used by Docker
docker/postgres-init.sh    creates one database per service
scripts/dev.py             setup / run / test / lint helper (Windows, macOS, Linux)
```

## Run it locally (no Docker)

Requirements: Python 3.10+.

```bash
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
python scripts/dev.py setup        # installs packages, migrates, loads data
python scripts/dev.py run          # starts 4 services + frontend
```

Open <http://127.0.0.1:8000>. Ports: frontend 8000, auth 8001, students 8002,
academic 8003, requests 8004. Demo accounts (development only):

| Role    | Login            | Password     |
|---------|------------------|--------------|
| Student | `202031012345`   | `student123` |
| Student | `202031054321`   | `student123` |
| Staff   | `staff01`        | `staff12345` |

E-mails sent when staff update a request are printed in the `requests` terminal.

Other commands: `python scripts/dev.py test`, `python scripts/dev.py lint`,
`python scripts/dev.py seed`.

Django admin of each service: `http://127.0.0.1:800X/api/<service>/admin/`
(create an admin first: `cd backend/services/<service> && python manage.py createsuperuser`).
Swagger docs: `/api/<service>/docs/`.

## Run it with Docker

```bash
cp .env.example .env     # then replace every "change-me" secret
docker compose up --build
```

Site on <http://localhost:8080>. Migrations, static files, seed data and the admin account
(`ADMIN_USERNAME` / `ADMIN_PASSWORD`) are handled by `backend/entrypoint.sh` at start-up.
For production: leave `AUTH_SEED` and `STUDENTS_SEED` empty (they create demo accounts with
public passwords), put HTTPS in front, set `PUBLIC_URL` and `COOKIE_SECURE=true`.

## Where the data comes from

* **Curriculum** (164 modules) and **professors**: `backend/services/academic_service/academics/data/*.json`,
  loaded by `seed_academic` (safe to re-run). Edit via Django admin or the staff API.
* **Request types**: `requests_service/requestsapp/data/request_types.json`.
* **Real student accounts**: create them in the auth admin (`matricule` = login) and a
  matching record in the students admin.

## Frontend CSS

Tailwind is **compiled** (`frontend/portal/static/portal/css/tailwind.css`, committed), so
no CDN is used. Only if you add new Tailwind classes: `cd frontend && npm install && npm run build:css`.

## Quality

* 43 tests (`python scripts/dev.py test`) + `ruff` lint, run by GitHub Actions (`.github/workflows/ci.yml`).
* Rate limiting (login 10/min, submit 20/h), 5 MB upload limit with extension check, uploads
  served only to their owner/staff, CORS restricted, secrets from environment variables.

## Not done yet (ideas)

Arabic / RTL interface, password reset by e-mail, Celery for async e-mails, refresh-token
blacklist / httpOnly cookies, self-hosted fonts, centralised logging, Kubernetes manifests.


## Updated interfaces

- Student portal: http://127.0.0.1:8000/
- Administrator dashboard: http://127.0.0.1:8000/admin-panel/
- The student portal uses the supplied `User_interface.html` design.
- The administrator dashboard uses the supplied `Admin_interface.html` design.
- Administrator edits are saved in this browser's local storage and are read by the student portal on the same origin.
- Admin sign-in uses a staff account (development seed: `staff01` / `staff12345`). Student login is disabled.
