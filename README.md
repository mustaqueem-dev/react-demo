# react-demo

Simple React Todo app that stores all tasks **in memory** using React `useState` (no database, no `localStorage`). Refreshing the page resets the list to the initial sample tasks.

## Run locally

```bash
npm install
npm run dev
```

## Build & run with Docker (multi-stage)

```bash
docker build -t react-demo .
docker run -d --name react-demo -p 8080:80 react-demo
```

## Build & run with Docker Compose

```bash
docker compose up -d --build
```

Stop and remove container:

```bash
docker compose down
```

Open http://localhost:8080 (health check: http://localhost:8080/health).
