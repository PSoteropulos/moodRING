#!/usr/bin/env bash
set -euo pipefail
mkdir -p backups
timestamp=$(date +%Y%m%d-%H%M%S)
docker compose exec -T mongo mongodump --archive --gzip --db=moodRING > "backups/moodring-${timestamp}.gz"
echo "Backup written to backups/moodring-${timestamp}.gz"
