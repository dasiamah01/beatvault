# BeatVault

BeatVault is a full-stack music production library manager that helps producers organize and search loops/samples by BPM, key, genre, and mood.

## Live Demo
- Frontend: [Add your Vercel URL]
- Backend API: [Add your Render or Railway URL]

## Project Overview
This app solves a common producer workflow problem: sample folders become hard to search quickly during sessions. BeatVault centralizes sample metadata and provides filtering so users can find the right sound fast.

## Technologies Used
- Frontend: React, Vite, Tailwind CSS, Axios
- Backend: Node.js, Express
- Database: PostgreSQL, Prisma ORM
- Deployment: Vercel (frontend), Render or Railway (backend)

## Architecture
The React frontend sends HTTP requests to an Express API. The API handles routing, request parsing, and business logic, and persists data through Prisma into PostgreSQL.

## API Endpoints
- `GET /api/health` - service health check
- `GET /api/samples` - fetch all samples, supports query filters
- `GET /api/samples/:id` - fetch one sample
- `POST /api/samples` - create a sample
- `PUT /api/samples/:id` - update a sample
- `DELETE /api/samples/:id` - delete a sample

Example filter query:

`GET /api/samples?genre=trap&key=Am&minBpm=120&maxBpm=150&search=dark`

## Features
- Create, read, update, and delete sample records
- Filter by genre, key, BPM range, and search text
- Dynamic routing with sample details page (`/samples/:id`)
- Responsive UI for desktop and mobile
- Loading and error states for API operations

## Local Setup

### 1) Clone and install
```bash
git clone <your-repo-url>
cd beatvault
npm install
```

### 2) Backend setup
```bash
cd server
npm install
```

Create `server/.env`:
```env
DATABASE_URL="your_postgres_connection_string"
PORT=5000
CORS_ORIGIN="http://localhost:5173"
```

Generate Prisma client and run migrations:
```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

### 3) Frontend setup
```bash
cd ../client
npm install
```

Create `client/.env` from `client/.env.example`:
```env
VITE_API_URL="http://localhost:5000/api"
```

### 4) Run development servers
From the project root:
```bash
npm run dev
```

Or run each separately:
```bash
npm run dev:server
npm run dev:client
```

## Deployment

### Backend on Render (recommended)
1. Push this repo to GitHub.
2. In Render, choose **New + > Blueprint** and select this repository.
3. Render will detect `render.yaml` and create the API service from `server/`.
4. Set environment variables on Render:
   - `DATABASE_URL` = your production Postgres URL
   - `CORS_ORIGIN` = your Vercel frontend URL (for example `https://beatvault.vercel.app`)
5. Deploy. Confirm health endpoint works:
   - `https://<your-render-url>/api/health`

### Frontend on Vercel
1. Create a new Vercel project from the same repository.
2. Set **Root Directory** to `client`.
3. Add environment variable:
   - `VITE_API_URL` = `https://<your-render-url>/api`
4. Deploy. `client/vercel.json` is already configured for React Router rewrites.

### Final deployment checklist
- Backend is publicly reachable.
- Frontend can create and fetch samples from the deployed API.
- `README.md` has both live links filled in under **Live Demo**.
- `CORS_ORIGIN` exactly matches your frontend URL.

## Version Control Notes
Use clear commit messages and frequent commits throughout development. Suggested examples:
- `feat: add sample CRUD endpoints`
- `feat: connect React client to samples API`
- `fix: handle API errors in sample form`
- `docs: update README with deployment steps`

## Team Members
- [Your Name]
- [Add teammate names if applicable]

## What I Learned
- How to model music metadata in a relational database
- How to structure an Express API with clean controllers/routes
- How to connect a React client to a production backend with environment-based configuration

## AI Usage
AI tools were used for brainstorming, boilerplate generation, and documentation drafting. Final implementation decisions, integration, testing, and debugging were completed by the project author(s).
