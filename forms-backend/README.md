# Forms Backend (Express + SQLite)

Minimal backend to support your Assignment 3 forms (Expo/React Native).

## Endpoints

- `POST /api/auth/signup` — { firstName, lastName, email, password }
- `POST /api/auth/signin` — { email, password } → { token }
- `POST /api/employees` — Bearer token required, body: { firstName, lastName, email, phone, department, hireDate }
- `GET /api/employees` — Bearer token required → list of submissions
- `GET /api/employees/:id` — Bearer token required

## Quick start

```bash
cd forms-backend
cp .env.example .env   # optionally edit PORT and JWT_SECRET
npm install
npm run start
# API at http://localhost:4000
```

## Persisted storage

Submissions are stored in `data.db` (SQLite) in the project folder.
