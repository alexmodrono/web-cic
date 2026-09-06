#!/bin/sh
# Nightly backup of the site's database and uploaded media. Install with:
#   crontab -e  ->  15 3 * * * /home/alexmodrono/cic-deploy/backup.sh >> /home/alexmodrono/backups/cic/backup.log 2>&1
set -e
export DOCKER_HOST=unix:///var/run/docker.sock
DIR="$HOME/backups/cic"
STAMP="$(date +%F)"
mkdir -p "$DIR"
docker exec shared-postgres pg_dump -U admin -d cic --no-owner | gzip > "$DIR/db-$STAMP.sql.gz"
docker run --rm -v cic_media:/media:ro -v "$DIR":/backup alpine tar czf "/backup/media-$STAMP.tgz" -C /media .
find "$DIR" -type f -name '*.gz' -mtime +30 -delete
find "$DIR" -type f -name '*.tgz' -mtime +30 -delete
echo "$(date -Is) backup ok: $(du -sh "$DIR" | cut -f1) in $DIR"
