# BeatVault Deployment Quickstart

## 1) Database
Create a Postgres database (Render, Railway, Supabase, Neon, or similar), then copy the connection string.

## 2) Backend (Render)
Use the repository's `render.yaml` Blueprint flow.

Required environment variables:
- `DATABASE_URL`
- `CORS_ORIGIN`
- `PORT` (optional, defaults to `5000`)

After deploy, verify:
- `GET /api/health`
- `GET /api/samples`

## 3) Frontend (Vercel)
Create a Vercel project with:
- Root directory: `client`
- Env var: `VITE_API_URL=https://<your-render-url>/api`

`client/vercel.json` is set up to support React Router routes.

## 4) Smoke test
1. Open deployed frontend.
2. Create a sample.
3. Refresh page and confirm sample persists.
4. Open sample details page (`/samples/:id`).
5. Edit then delete a sample.

If all five steps pass, your deployed app meets the required full-stack flow.
