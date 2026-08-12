#!/usr/bin/env bash
set -euo pipefail
mkdir -p backups
timestamp=$(date +%Y%m%d-%H%M%S)
docker compose exec -T mongo mongodump --archive --gzip --db=moodRING > "backups/moodring-${timestamp}.gz"
echo "Backup written to backups/moodring-${timestamp}.gz"

# Retention: keep 12 months of daily backups, prune anything older
find backups/ -name "moodring-*.gz" -mtime +365 -delete
