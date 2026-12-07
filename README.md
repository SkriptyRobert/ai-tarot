# K3s Daily Tarot Oracle

A lightweight, single-container React + Express web application built for **K3s**.  
Once a day, an external AI agent (`omp` + local Qwen) inspects your Linux host and K3s cluster, draws a funny sysadmin Tarot card, and `POST`s the JSON reading to this service. Readings are stored atomically in a single persistent JSON file (`/data/reports.json`) and displayed in an atmospheric Tarot UI.

## Architecture (KISS)

- **Frontend (`frontend/`):** React 19 + Vite + Tailwind CSS v4, compiled into `/app/dist`.
- **Backend (`server/index.js`):** Minimal Node.js + Express server (~89 lines) serving static assets from `/app/dist` and exposing `/api/reports` and `/api/health`.
- **Persistence:** Single JSON array (`DATA_FILE`, default `/data/reports.json`) written atomically via `.tmp` + `fs.renameSync`. On first boot with no existing file, `server/seed.json` populates sample cards.

## API Contract

- `GET /api/health` — Returns `{ status: "ok", count, dataFile }`.
- `GET /api/reports` — Returns the array of daily Tarot reports, newest first.
- `POST /api/reports` — Upserts a daily report by `id` (defaults to `date`, which defaults to today's `YYYY-MM-DD`). If `API_TOKEN` is set in the environment, pass `Authorization: Bearer <API_TOKEN>`.

Example payload:

```json
{
  "id": "2026-12-06",
  "date": "2026-12-06",
  "mood": "CHILL",
  "card_name": "The Hermit",
  "card_subtitle": "Load average 0.04 — the cluster is meditating",
  "funny_reading": "Absolute silence across all namespaces. Pods are unbothered, RAM is daydreaming, and the CPU is reading a book. Do not deploy anything today; go grab a coffee.",
  "prediction": "Nothing will happen today and it will be my best performance all week. Tomorrow is Monday — updates will arrive, and with them a chance to break something.",
  "daily_advice": "Before you fix something, check whether it is actually broken. If you have a quiet Sunday, leave it alone and stop inventing work.",
  "actions_taken": [
    "Checked swap activity via vmstat — zero sustained paging",
    "Checked systemd & K3s pods — 0 failed units, 18/18 pods Running",
    "No fixes were applied"
  ],
  "server_stats": {
    "uptime": "42 days",
    "cpu_load": "4%",
    "ram_used": "38%",
    "disk_used": "51%",
    "k3s_pods_ok": "18/18"
  },
  "incidents": []
}
```

See [omp/qwen-daily-task.md](omp/qwen-daily-task.md) for a ready-to-use read-only prompt and safety guide tailored for `omp` + local Qwen.

## Local Development

```bash
# Install backend + frontend dependencies and build the static bundle
npm install
npm run build

# Run locally with a local data file
DATA_FILE=./data/reports.json npm start
```

Open `http://localhost:3000`.

For live frontend hot-reload during UI work:

```bash
# Terminal 1
DATA_FILE=./data/reports.json npm run dev

# Terminal 2
npm --prefix frontend run dev
```

## Single-Container Docker Build

```bash
docker build -t k3s-tarot-oracle:latest .
docker run -d -p 3000:3000 -v tarot-data:/data k3s-tarot-oracle:latest
```

## Deploy to K3s

Import the image into K3s containerd (or push to your local registry) and apply the manifest:

```bash
docker save k3s-tarot-oracle:latest | sudo k3s ctr images import -
kubectl apply -f k8s/deployment.yaml
```

Port-forward to preview immediately:

```bash
kubectl port-forward svc/k3s-tarot-oracle 3000:80
```

## Sending a Reading from `omp` + Qwen

```bash
curl -X POST http://k3s-tarot-oracle.default.svc.cluster.local/api/reports \
  -H "Content-Type: application/json" \
  -d '{
    "id": "2026-12-06",
    "date": "2026-12-06",
    "mood": "CHILL",
    "card_name": "The Hermit",
    "card_subtitle": "Load average 0.04 — the cluster is meditating",
    "funny_reading": "Absolute silence across all namespaces. Pods are unbothered, RAM is daydreaming, and the CPU is reading a book. Do not deploy anything today; go grab a coffee.",
    "server_stats": {
      "uptime": "42 days",
      "cpu_load": "4%",
      "ram_used": "38%",
      "disk_used": "51%",
      "k3s_pods_ok": "18/18"
    },
    "incidents": []
  }'
```
