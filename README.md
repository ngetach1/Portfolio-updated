# Natnael Getachew – Full-Stack Portfolio

## Project Overview

This project is a full-stack personal portfolio application developed using **React, Vite, Node.js, Express, MongoDB, and Mongoose**.

The application allows visitors to view portfolio information, including projects, services, and references. It also includes an Admin Dashboard where records can be managed through Create, Read, Update, and Delete (CRUD) operations.

## Technologies Used

### Frontend
- React
- Vite
- React Router
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- REST API

## Project Structure

```text
Portfolio/
│
├── portfolio/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   └── admin/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
└── backend/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── server.js
    ├── .env.example
    └── package.json
```

## Features

### Public Portfolio
- Home page
- About Me page
- Projects page
- Services page
- References page
- Contact page
- Responsive navigation

### Admin Dashboard

The Admin Dashboard provides management functionality for four resources:

1. **Projects:** Add, view, update, and delete portfolio projects.
2. **Services:** Add, view, update, and delete services.
3. **References:** Add, view, update, and delete references.
4. **Users:** Add, view, update, and delete user records.

### Database Integration
- MongoDB Atlas database connection.
- Mongoose models for application data.
- Backend REST API integration with the React frontend.
- Database-driven public portfolio content.

## Installation and Setup

### 1. Clone or Download the Repository

Download the project or clone the repository from GitHub.

### 2. Backend Setup

Open a terminal in the `backend` directory.

Install the dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a template.

Configure the environment variables:

```env
ATLASDB=your_mongodb_atlas_connection_string
DB_NAME=portfolio
PORT=3000
```

Replace the example connection string with your own MongoDB Atlas connection string.

Start the backend development server:

```bash
npm run dev
```

Alternatively, use:

```bash
npm start
```

The backend runs on:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open a second terminal in the `portfolio` directory.

Install the dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a template.

Configure the frontend API URL:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## API Endpoints

The Express backend provides CRUD operations for the following resources.

| Resource | Endpoint |
|---|---|
| Projects | `/api/projects` |
| Services | `/api/services` |
| References | `/api/references` |
| Users | `/api/users` |

Each resource supports the following HTTP methods:

| HTTP Method | Operation |
|---|---|
| GET | Retrieve all records |
| GET | Retrieve a record by ID |
| POST | Create a new record |
| PUT | Update an existing record |
| DELETE | Delete a record |

For individual records, the endpoint uses the following format:

```text
/api/resource/:id
```

## Admin Dashboard Access

The Admin Dashboard can be accessed locally at:

```text
http://localhost:5173/admin
```

From the dashboard, users can navigate to the management sections for Projects, Services, References, and Users.

The dashboard communicates with the Express backend to perform CRUD operations and retrieve database records.

**Note:** Authentication and role-based access control are not included in this assignment stage. Authentication should be implemented before using the administration features in a public production environment.

## Deployment Configuration

### Backend Deployment

The backend can be deployed using a hosting service such as Render.

Configure the following environment variables in the hosting dashboard:

- `ATLASDB` – MongoDB Atlas connection string.
- `DB_NAME` – Database name (`Portfolio`, Uppercase).
- `PORT` – Server port, if required by the hosting environment.

### Frontend Deployment

Configure the frontend environment variable:

```env
VITE_API_URL=https://your-backend.onrender.com/api
```

Replace the example URL with the actual deployed backend API address.

After configuring the environment variable, rebuild and redeploy the frontend.

## Database Notes

The application uses MongoDB Atlas to store portfolio information.

The configured database name for the assignment is `portfolio` (lowercase).

If an existing database is named `Portfolio` (uppercase), its records must be migrated or otherwise preserved before switching to the lowercase database. Changing the database name does not automatically transfer existing records.

## Important Files and Configuration

- `backend/server.js` – Express server configuration and database connection.
- `backend/models/` – Mongoose database models.
- `backend/controllers/` – CRUD controller functions.
- `backend/routes/` – API route definitions.
- `portfolio/src/services/api.js` – Frontend API communication.
- `portfolio/src/pages/admin/` – Admin Dashboard and resource management pages.
- `portfolio/src/App.jsx` – Application routing and navigation.

## Security and Repository Guidelines

- Do not commit `.env` files or MongoDB credentials.
- Do not upload `node_modules` folders to GitHub.
- Keep `.env.example` files with placeholder values only.
- Protect administrative functionality with authentication before public production use.

## Author

**Natnael Getachew**

Full-Stack Portfolio Project

