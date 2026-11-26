#!/bin/sh
# Runs before the web server starts: migrations, static files, seeds, admin user.
set -e

python manage.py migrate --noinput
python manage.py collectstatic --noinput

# SEED_COMMANDS="seed_academic;seed_demo_users --force"  (semicolon separated)
if [ -n "$SEED_COMMANDS" ]; then
  echo "$SEED_COMMANDS" | tr ';' '\n' | while read -r cmd; do
    if [ -n "$cmd" ]; then python manage.py $cmd; fi
  done
fi

# Creates the admin account on first start (ignored if it already exists).
if [ -n "$DJANGO_SUPERUSER_PASSWORD" ]; then
  python manage.py createsuperuser --noinput || true
fi

exec "$@"
