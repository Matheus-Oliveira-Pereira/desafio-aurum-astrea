# Desafio Aurum

Full-stack scaffold: Spring Boot backend + React frontend, wired end-to-end via a health-check endpoint.

## Stack

| Layer    | Tech                                                        |
|----------|-------------------------------------------------------------|
| Frontend | Vite, React, TypeScript, TailwindCSS, Axios, TanStack Query |
| Backend  | Java 21, Spring Boot 3.5, Hibernate/JPA, Actuator           |
| Database | PostgreSQL 16 (Docker)                                       |

## Layout

```
desafio-aurum/
├── docker-compose.yml   # PostgreSQL
├── backend/             # Spring Boot (Maven)
└── frontend/            # Vite + React
```

## Run

### 1. Database

```bash
docker compose up -d
```

Postgres on `localhost:5432` — db/user/pass all `aurum`.

### 2. Backend

```bash
cd backend
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

- API: http://localhost:8080/api/ping
- Health: http://localhost:8080/actuator/health

DB settings overridable via env: `DB_HOST DB_PORT DB_NAME DB_USER DB_PASSWORD`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173 — calls `/api/ping`, shows backend status.
API base URL configurable in `frontend/.env` (`VITE_API_URL`).

## Endpoints

| Method | Path                 | Purpose            |
|--------|----------------------|--------------------|
| GET    | `/api/ping`          | Liveness JSON      |
| GET    | `/actuator/health`   | Spring health      |
