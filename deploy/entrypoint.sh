#!/bin/sh
# Container entrypoint: apply pending Payload migrations, then serve.
set -e
cd /app
echo "Applying Payload migrations..."
npx payload migrate
echo "Starting Next.js on port ${PORT:-3000}..."
exec npx next start -p "${PORT:-3000}"
