# Blog Platform

A full-stack blog platform with authentication, post management, and comments.

## Tech Stack

- Frontend: React + Vite + TailwindCSS
- Backend: Node.js + Express.js
- Database: PostgreSQL + Prisma ORM
- Auth: JWT (access + refresh tokens)

## Setup

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

### 2) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Environment Variables

Backend (.env):

- `PORT`: API port
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: JWT signing secret
- `JWT_EXPIRES_IN`: Access token duration
- `NODE_ENV`: Environment

Frontend (.env):

- `VITE_API_URL`: API base URL (default: `http://localhost:5000/api`)

## Scripts

Backend:
- `npm run dev` - start API with nodemon
- `npm run start` - start API

Frontend:
- `npm run dev` - start Vite dev server
- `npm run build` - build production bundle
- `npm run preview` - preview build
