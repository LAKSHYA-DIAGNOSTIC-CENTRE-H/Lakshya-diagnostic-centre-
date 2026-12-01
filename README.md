# Bithoor Hospital & Lab Management

English-language starter web app for **Lakshya Diagnostic Centre – Bithoor**.

## Included
- React + Vite dashboard
- Express API health endpoint
- PostgreSQL schema for patients, appointments, tests, reports, invoices, and users
- Docker Compose for local development

## Run with Docker
```bash
docker compose up --build
```

Frontend: http://localhost:5173  
API: http://localhost:4000/api/health

## Run without Docker
```bash
npm install
npm run dev
```

> This is a starter application. Add production authentication, backups, audit logging, encryption, and clinical compliance review before using with real patient data.
