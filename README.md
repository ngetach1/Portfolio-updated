# Natnael Getachew – Full-Stack Portfolio

This repository contains the React/Vite portfolio frontend and the Express/Mongoose backend.

## Project structure

- `portfolio/` – React frontend, public portfolio pages, Admin Dashboard, and API client.
- `backend/` – Express API, Mongoose models, controllers, and CRUD routes.

## Backend setup

1. Open a terminal in `backend/`.
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env` and enter your MongoDB Atlas connection string.
4. Keep `DB_NAME=portfolio` (lowercase, as required by the assignment).
5. Start locally with `npm run dev` or `npm start`.

The API runs on port `3000` by default. Endpoints:

- `GET/POST /api/projects`
- `GET/PUT/DELETE /api/projects/:id`
- `GET/POST /api/services`
- `GET/PUT/DELETE /api/services/:id`
- `GET/POST /api/references`
- `GET/PUT/DELETE /api/references/:id`
- `GET/POST /api/users`
- `GET/PUT/DELETE /api/users/:id`

## Frontend setup

1. Open a second terminal in `portfolio/`.
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env` if the API is not running at `http://localhost:3000/api`.
4. Start the frontend with `npm run dev`.
5. Open the Vite URL shown in the terminal.

Set `VITE_API_URL` to the deployed backend API base URL when deploying the frontend, for example `https://your-backend.onrender.com/api`.

## Admin Dashboard

Open `/admin` to manage Projects, Services, References, and Users. The dashboard supports create, list, update, and delete operations through the backend API. This assignment stage does not include authentication; add authentication before exposing administration features to the public.

## Important deployment settings

- Backend environment variables: `ATLASDB`, `DB_NAME=portfolio`, and optionally `PORT`.
- Frontend environment variable: `VITE_API_URL`.
- Do not commit `.env` files, credentials, or `node_modules`.

Changing the MongoDB database name from `Portfolio` to `portfolio` selects a different database. Existing documents in the old database are not automatically copied; migrate them in MongoDB Atlas if you need to retain them.
