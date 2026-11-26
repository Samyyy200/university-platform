#!/usr/bin/env python
"""Developer helper (works on Windows, macOS and Linux).

python scripts/dev.py setup   install deps, migrate and seed every service
python scripts/dev.py run     start the 4 services + the frontend
python scripts/dev.py test    run every test suite
python scripts/dev.py lint    ruff check
python scripts/dev.py seed    (re)load seed data only
"""

import argparse
import os
import subprocess
import sys
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BACKEND = ROOT / "backend" / "services"
PY = sys.executable

# name: (directory, port, seed commands)
SERVICES = {
    "auth": (BACKEND / "auth_service", 8001, ["seed_demo_users"]),
    "students": (BACKEND / "student_service", 8002, ["seed_demo_students"]),
    "academic": (BACKEND / "academic_service", 8003, ["seed_academic"]),
    "requests": (BACKEND / "requests_service", 8004, ["seed_request_types"]),
}
FRONTEND = (ROOT / "frontend", 8000)


def manage(cwd, *args, check=True):
    return subprocess.run([PY, "manage.py", *args], cwd=cwd, check=check)


def setup(_):
    subprocess.run([PY, "-m", "pip", "install", "-r", "requirements-dev.txt"], cwd=ROOT, check=True)
    for name, (path, _port, _seeds) in SERVICES.items():
        print(f"\n== {name}: migrate")
        manage(path, "migrate")
    seed(_)
    print("\nAll set. Start everything with:  python scripts/dev.py run")
    print("Demo logins -> student: 202031012345 / student123   staff: staff01 / staff12345")


def seed(_):
    for name, (path, _port, seeds) in SERVICES.items():
        for command in seeds:
            print(f"== {name}: {command}")
            manage(path, command)


def pump(prefix, stream):
    for line in iter(stream.readline, ""):
        print(f"[{prefix}] {line}", end="")


def run(_):
    procs = []
    targets = [(n, p, port) for n, (p, port, _s) in SERVICES.items()]
    targets.append(("frontend", FRONTEND[0], FRONTEND[1]))
    env = {**os.environ, "PYTHONUNBUFFERED": "1"}
    try:
        for name, path, port in targets:
            proc = subprocess.Popen(
                [PY, "manage.py", "runserver", f"127.0.0.1:{port}", "--noreload"],
                cwd=path,
                env=env,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
            )
            threading.Thread(target=pump, args=(name, proc.stdout), daemon=True).start()
            procs.append(proc)
        print("\nFrontend: http://127.0.0.1:8000   (Ctrl+C to stop everything)\n")
        for proc in procs:
            proc.wait()
    except KeyboardInterrupt:
        pass
    finally:
        for proc in procs:
            if proc.poll() is None:
                proc.terminate()


def test(_):
    failed = []
    dirs = [(n, p) for n, (p, _port, _s) in SERVICES.items()] + [("frontend", FRONTEND[0])]
    for name, path in dirs:
        print(f"\n== tests: {name}")
        if manage(path, "test", check=False).returncode != 0:
            failed.append(name)
    if failed:
        print("\nFAILED:", ", ".join(failed))
        sys.exit(1)
    print("\nAll test suites passed.")


def lint(_):
    sys.exit(subprocess.run([PY, "-m", "ruff", "check", "."], cwd=ROOT).returncode)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("command", choices=["setup", "run", "test", "lint", "seed"])
    args = parser.parse_args()
    {"setup": setup, "run": run, "test": test, "lint": lint, "seed": seed}[args.command](args)
