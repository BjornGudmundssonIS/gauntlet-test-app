# time-app

A Vue 3 frontend that shows the day and time it fetches from a Node.js/Express backend.

```
backend/          Express API: GET /api/time, GET /healthz (port 3000)
frontend/         Vue 3 + Vite app, served by nginx, which proxies /api/* to the backend
helm/time-app/    Helm chart that deploys both
```

## Run locally

```bash
cd backend && npm install && npm start        # http://localhost:3000/api/time
cd frontend && npm install && npm run dev     # http://localhost:5173 (Vite sends /api to :3000)
```

## Build the images

```bash
docker build -t time-backend:latest backend
docker build -t time-frontend:latest frontend
```

Published (private) images: `ghcr.io/bjorngudmundssonis/time-backend` and
`ghcr.io/bjorngudmundssonis/time-frontend`, tags `1.0.0` and `latest`. The chart uses these by default.

## Deploy with Helm

The images are private, so create a pull secret first (the token needs `read:packages`):

```bash
kubectl create secret docker-registry ghcr-pull --docker-server=ghcr.io \
  --docker-username=<github-user> --docker-password=<token>
helm install time-app ./helm/time-app
kubectl port-forward svc/time-app-frontend 8080:80   # then open http://localhost:8080
```

Useful values:

| Value | Default | Purpose |
|---|---|---|
| `backend.timezone` | `UTC` | Timezone the server reports |
| `ingress.enabled` / `ingress.host` | `false` / `time-app.local` | Expose through an Ingress |
| `*.image.repository` / `*.image.tag` | `ghcr.io/bjorngudmundssonis/time-*`, `1.0.0` | Image locations |
| `*.replicaCount` | `1` | Replicas per component |
