# Route Rada Frontend

A small React app for adding and viewing travel routes.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

The app expects the backend API to be running at `http://localhost:8000/api`.

## Run with Docker

```bash
docker compose up --build
```

## API used

- `GET /api/routes/` gets all routes.
- `POST /api/routes/` adds a route with `name`, `origin`, and `destination`.
