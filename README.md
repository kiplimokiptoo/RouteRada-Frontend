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
You can change this by copying `frontend/.env.example` to `frontend/.env.local`
and changing `VITE_API_URL`.

The backend allows anyone to view routes, but creating a route requires a valid
backend username and password. Log in through the page before using the Add
Route form.

## Run with Docker

```bash
docker compose up --build
```

## API used

- `GET /api/routes/` gets all routes.
- `POST /api/routes/` adds a route with `name`, `origin`, and `destination`.
