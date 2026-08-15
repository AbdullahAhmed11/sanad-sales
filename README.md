# Sanad Sales API

NestJS + TypeScript backend for sales management with JWT auth, bcrypt passwords, class-validator DTOs, and PostgreSQL (local or Render).

## Stack

- NestJS / TypeScript
- PostgreSQL + TypeORM
- JWT (`@nestjs/jwt` + Passport)
- bcrypt password hashing
- class-validator / class-transformer
- Postman collection included

## Quick start

```bash
cd backend
cp .env.example .env
# edit DATABASE_URL, JWT_SECRET
npm install
npm run start:dev
```

API base: `http://localhost:3000/api`

## Environment

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default `3000`) |
| `NODE_ENV` | `development` or `production` |
| `DATABASE_URL` | Postgres connection string |
| `DB_SSL` | `true` for Render / cloud SSL |
| `JWT_SECRET` | Secret for signing tokens |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`) |

## API

### Auth (public)

| Method | Path | Body |
|--------|------|------|
| `POST` | `/api/auth/register` | `{ email, name, password }` |
| `POST` | `/api/auth/login` | `{ email, password }` |
| `GET` | `/api/auth/me` | Bearer token |

### Sales (JWT required)

| Method | Path | Body |
|--------|------|------|
| `POST` | `/api/sales` | `{ productName, quantity, unitPrice, customerName?, notes? }` |
| `GET` | `/api/sales` | — |
| `GET` | `/api/sales/:id` | — |
| `PATCH` | `/api/sales/:id` | partial sale fields |
| `DELETE` | `/api/sales/:id` | — |

### Users (JWT required)

| Method | Path |
|--------|------|
| `GET` | `/api/users` |

## Postman

1. Open Postman → **Import** → `postman/Sanad-Sales-API.postman_collection.json`
2. Run **Auth → Register** or **Login** (token is saved automatically)
3. Use **Sales** requests

## Render (database + API)

### Option A — Blueprint (`render.yaml` at repo root)

1. Push this repo to GitHub
2. Render Dashboard → **New** → **Blueprint**
3. Select the repo (uses root `render.yaml`)
4. Render creates PostgreSQL (`sanad-sales-db`) and the web service, wiring `DATABASE_URL`

### Option B — Manual

1. **New → PostgreSQL** → copy the **External Database URL**
2. **New → Web Service** → connect repo, set:
   - Root directory: `backend`
   - Build: `npm install && npm run build`
   - Start: `npm run start:prod`
3. Environment variables:
   - `DATABASE_URL` = External Database URL
   - `DB_SSL` = `true`
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = long random string
   - `JWT_EXPIRES_IN` = `7d`

For local use of Render Postgres, paste the External URL into `.env` and set `DB_SSL=true`.

## Scripts

```bash
npm run start:dev   # watch mode
npm run build
npm run start:prod
```
# sanad-sales
