#!/bin/bash
# One PostgreSQL server, one database per microservice (database-per-service).
set -e
for db in auth students academic requests; do
  psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres \
       -c "CREATE DATABASE $db"
done
