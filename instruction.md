# Project Setup & Usage Guide

This guide provides unified setup and usage instructions for both the frontend and backend of this RealWorld implementation. Follow the steps below to get both services running locally.

---

## Overview

This project consists of two main components:
- **Frontend**: React + Redux app (located in `/gothinker-001-6f3a67d3-frontend`)
- **Backend**: Node.js (Express) + Prisma API server (located in `/gothinker-001-6f3a67d3-backend`)

All API contracts, types, and endpoints conform to the [RealWorld API spec](https://github.com/gothinkster/realworld/tree/master/api).

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 recommended)
- [npm](https://www.npmjs.com/) (v8+ recommended)
- [PostgreSQL](https://www.postgresql.org/) (for backend database)

---

## Backend Setup (`/gothinker-001-6f3a67d3-backend`)

### 1. Install dependencies
```sh
npm install
```

### 2. Environment variables
Create a `.env` file at the backend root with the following variables:
```
DATABASE_URL=postgres://<user>:<password>@localhost:5432/<db_name>
JWT_SECRET=<your_jwt_secret>
NODE_ENV=development
```

### 3. Generate Prisma client
```sh
npx prisma generate
```

### 4. Apply database migrations
```sh
npx prisma migrate deploy
```

### 5. (Optional) Seed the database
```sh
npx prisma db seed
```

### 6. Run the backend server
```sh
npx nx serve api
```

The backend will start on its configured port (default: 3000). All endpoints conform to the RealWorld API spec (e.g., `/api/users`, `/api/articles`).

---

## Frontend Setup (`/gothinker-001-6f3a67d3-frontend`)

### 1. Install dependencies
```sh
npm install
```

### 2. Configure backend API URL (if needed)
- By default, the frontend points to the live RealWorld API. To use your local backend, edit `src/agent.js` and set `API_ROOT` to `http://localhost:3000/api` (or your backend's URL).
- You can also set environment variables in a `.env` file at the frontend root (e.g., `PORT=4100` to change the dev server port).

### 3. Run the frontend
```sh
npm start
```

The frontend will start on [http://localhost:4100](http://localhost:4100) by default.

---

## Running Both Services

1. Start the backend (see above)
2. Start the frontend (see above)
3. Access the app at [http://localhost:4100](http://localhost:4100)

---

## Additional Notes
- All API endpoints and payloads must conform to the [RealWorld API spec](https://github.com/gothinkster/realworld/tree/master/api).
- For more details, see the README files in each repo.
- Update `instruction.md` if you add new environment variables or change setup steps.
