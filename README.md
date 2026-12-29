# Guest Book

React (Vite) + Express + MongoDB, nginx, Docker Compose.

## Development (http://localhost:8080)

```bash
docker compose -f docker-compose.dev.yml up --build -d
docker compose -f docker-compose.dev.yml exec backend npm run seed
```

## Production (http://localhost:8081)

```bash
docker compose up --build -d
docker compose exec backend npm run seed
```
