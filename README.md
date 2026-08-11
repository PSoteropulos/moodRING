# moodRING

Log a song and the mood it gives you — pick a track, describe how it makes you feel, and pick a color for it.

**Stack**: MongoDB + Express 5 + React 19 (Vite) + Node, ESM throughout. Spotify's Client Credentials API
powers in-app track search.

## Local development

### 1. Start MongoDB

`docker-compose.dev.yml` runs a local Mongo instance only (the app itself runs natively via `npm`, below,
for hot-reload during development — this is not the production setup, see [Deployment](#deployment)):

```bash
docker compose -f docker-compose.dev.yml up -d
```

This gives you `mongodb://localhost:27017` with data persisted in a named Docker volume, so it survives
container restarts.

### 2. Configure environment variables

Both `client/` and `server/` have a `.env.example` listing what's needed. Copy each to `.env` in the same
folder and fill in real values:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

`server/.env` needs a `SECRET_KEY` (any random string — e.g. `openssl rand -hex 32`), `MONGO_URI`
(`mongodb://localhost:27017/moodRING` if using the compose file above), `CORS_ORIGINS`
(`http://localhost:3000` for local dev), and Spotify API credentials (`SPOTIFY_CLIENT_ID` /
`SPOTIFY_CLIENT_SECRET` — free to create at
[developer.spotify.com/dashboard](https://developer.spotify.com/dashboard)).

`client/.env` just needs `VITE_API_URL=http://localhost:8000`.

### 3. Install and run

In two terminals:

```bash
cd server && npm install && npm start    # http://localhost:8000
cd client && npm install && npm run dev  # http://localhost:3000
```

### Restoring real data (optional)

`moodring_backup.tar.gz` at the repo root is a `mongodump` export from the old production database — useful
if you want to test against real-shaped data instead of an empty DB. Restore it into the local compose
Mongo with:

```bash
tar -xzf moodring_backup.tar.gz
mongorestore --uri="mongodb://localhost:27017" moodring_backup/
```

(The dump folder already contains a `moodRING/` subfolder matching the target database name, so
`mongorestore` picks it up automatically — no namespace remapping needed.)

## Backing up the database

`scripts/db-backup.sh` and `scripts/db-restore.sh` wrap `mongodump`/`mongorestore` against whichever compose
stack is currently running (local dev or production — both use a service named `mongo`), so the same two
scripts work unmodified in either environment. This matters because Mongo's data only exists in a Docker
volume — a `docker compose down -v`, a `docker system prune`, or a bad volume clear loses everything unless
you've backed it up first.

```bash
./scripts/db-backup.sh                      # writes backups/moodring-<timestamp>.gz
./scripts/db-restore.sh backups/moodring-<timestamp>.gz
```

`backups/` is gitignored — these are data dumps, not code, and (like `moodring_backup.tar.gz` above) can
contain real user emails and password hashes.

## Deployment

Containerized: `client/Dockerfile` builds the React app and serves it via nginx, `server/Dockerfile` runs
the Express API, `docker-compose.yml` (the production one, distinct from `docker-compose.dev.yml` above)
wires both together with a `mongo` service on an internal-only network — nginx is the only container that
also joins the external `edge` network, and proxies `/api/*` to the server container internally, so the
client and API are same-origin in production (no CORS needed there).

CI/CD mirrors the psoteropulos repo: merging a PR to `main` builds and pushes both images to GHCR, then a
self-hosted runner on the deploy host pulls and restarts via `docker compose pull && docker compose up -d`.
See `.github/workflows/deploy.yml`.

### First-time deploy setup (k12dmz)

One-time steps before the workflow above can succeed — do these in order:

1. **Self-hosted runner**: confirm whether the runner already used for the `Portfolio` repo is registered
   at the repo level or (if the repos live under a GitHub Organization) the org level. Check
   `https://github.com/<owner>/Portfolio/settings/actions/runners` — if it's listed there as a repository
   runner, it's repo-scoped and won't automatically pick up moodRING's workflow. In that case, register a
   second runner on the same k12dmz box specifically for this repo (a separate `~/actions-runner-moodring`
   directory + its own registration token from *this* repo's Settings → Actions → Runners → New runner,
   run as its own service alongside the existing one).
2. **Branch protection**: in this repo's Settings → Branches, confirm `main` requires a PR before merging
   (same rule Portfolio uses) — add it if not already there.
3. **`~/apps/moodring/` on k12dmz**:
   ```bash
   mkdir -p ~/apps/moodring && cd ~/apps/moodring
   git clone <this repo's URL> .
   cp server/.env.example .env   # then fill in real values, see below
   ```
   The `.env` here is read by `docker-compose.yml`'s `env_file: .env` for the `server` service — needs
   `SECRET_KEY`, `MONGO_URI=mongodb://mongo:27017/moodRING` (note the container hostname, not `localhost`),
   `CORS_ORIGINS=https://moodring.net`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`.
4. **GHCR pull access**: no action needed yet — once the first images exist (after step 6), run `docker
   compose pull` here and confirm it succeeds. The existing PAT used for psoteropulos is very likely
   account-wide and will just work; only generate a new one if that pull actually fails.
5. **Domain**: add a Published Application Route for `moodring.net` in the existing shared `cloudflared`
   tunnel, pointing at `moodring-web:80` (nameservers/zone already active, no A/AAAA record to untangle).
6. **Trigger the actual deploy**: merge a real PR to `main`. Watch the Actions run — `build-and-push` then
   `deploy`. Once it's done, `docker compose ps` on k12dmz should show `moodring-web`/`-server`/`-mongo` all
   up, and `moodring.net` should resolve to the running app.
