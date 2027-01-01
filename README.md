# Full Stack Open - Containers: Guest Book

This project is my own full stack application, containerized as part of the [Full Stack Open Containers](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-containers) course offered by the University of Helsinki. It is a **guest book** that lets users read, add and delete entries. The frontend is built with **React and Vite**, the backend with **Express**, and the data is kept in **MongoDB**. The whole application is containerized with **Docker** and **Docker Compose** and served through an **Nginx** reverse proxy, with separate development and production environments.

## 📜 Certificate of Completion

After completing all the exercises of the course, I earned the following certificate from the University of Helsinki:

**Containers Certificate**: [View Certificate](https://courses.mooc.fi/certificates/validate/xwqynktcpv2eau8)

## 🚀 Demo

You can view a working version of the project here:
👉 [Vercel]()

## 🔗 Main Exercise Repository

The other exercises of the course are kept in a separate repository:

👉 [full-stack-open-containers](https://github.com/realNormanik/full-stack-open-containers)

## 🧰 Tech Stack

| Area          | Technology                                 |
| ------------- | ------------------------------------------ |
| Containers    | Docker, Docker Compose, multi-stage builds |
| Reverse proxy | Nginx 1.28                                 |
| Frontend      | React 19, Vite                             |
| Backend       | Node.js 24, Express 5, Mongoose            |
| Database      | MongoDB 8                                  |

## 🗂️ Project Structure

```
full-stack-open-guestbook-containers/
├── backend/
│   ├── bin/
│   │   └── www
│   ├── mongo/
│   │   ├── models
│   │   │   └── Entry.js
│   │   └── index.js
│   ├── routes/
│   │   └── entries.js
│   ├── util/
│   │   └── config.js
│   ├── .dockerignore
│   ├── app.js
│   ├── dev.Dockerfile
│   ├── Dockerfile
│   ├── package-lock.json
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── dev.Dockerfile
│   ├── Dockerfile
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── docker-compose.dev.yml
├── docker-compose.yml
├── nginx.conf
├── nginx.dev.conf
└── README.md
```

## ✅ Features Overview

### 📖 Guest book

- The frontend lists the entries (newest first), adds new ones and deletes them.
- An entry has an `author` (up to 40 characters) and a `message` (up to 200 characters). Both are required.

### 🔌 API

| Method   | Path               | Description                   |
| -------- | ------------------ | ----------------------------- |
| `GET`    | `/api/entries`     | Returns all entries           |
| `POST`   | `/api/entries`     | Creates an entry (`201`)      |
| `DELETE` | `/api/entries/:id` | Deletes an entry (`204`)      |

Invalid data or a malformed id results in `400`.

### 🔀 Reverse proxy

- Nginx is the only service with a published port.
- Requests to `/` go to the frontend, and requests to `/api/` go to the backend.
- The development configuration also forwards the `Upgrade` header, which Vite hot reloading needs.

### 🛠️ Development environment

- The source code is mounted as a volume, so changes are visible without rebuilding the image.
- The frontend runs the Vite development server and the backend runs `node --watch`.
- The `node_modules` directories are kept in named volumes.

### 🚢 Production environment

- The frontend image uses a multi-stage build: it builds the application and serves the static files with Nginx.
- The backend image installs only production dependencies and runs as the `node` user.
- All services restart automatically unless they are stopped.
- The backend starts only after MongoDB passes its health check (in development too).

## 🗄️ Data Storage

| Service | Stored data                               | Persistence  |
| ------- | ----------------------------------------- | ------------ |
| `mongo` | guest book entries (`Guestbook` database) | named volume |

The `seed.js` script adds three example entries. It can be run many times without creating duplicates.

## 🏁 Exercises Overview

### 22: My containerized dev env

- Added `dev.Dockerfile` for the frontend and the backend, `nginx.dev.conf` and `docker-compose.dev.yml`.

### 23: My containerized prod env

- Added production `Dockerfile`s for the frontend and the backend, `nginx.conf` and `docker-compose.yml`.

## 💻 Installation and Running

Docker with Docker Compose is required.

1. Clone the repository and go to its directory:

```bash
git clone https://github.com/realNormanik/full-stack-open-guestbook-containers.git
cd full-stack-open-guestbook-containers
```

2. Start the production environment and add the example entries:

```bash
docker compose up --build -d
docker compose exec backend npm run seed
```

The application is available at [http://localhost:8081](http://localhost:8081).

### Development environment

```bash
docker compose -f docker-compose.dev.yml up --build -d
docker compose -f docker-compose.dev.yml exec backend npm run seed
```

The application is available at [http://localhost:8080](http://localhost:8080).

After changing dependencies, update the packages kept in the volume (use `backend` for backend packages):

```bash
docker compose -f docker-compose.dev.yml run --rm frontend npm ci
docker compose -f docker-compose.dev.yml restart frontend
```

## 🧠 Notes

- The environments use different ports (`8080` and `8081`).
- `docker compose down` keeps the data, and `docker compose down -v` also removes the volumes. For the development environment, add `-f docker-compose.dev.yml`.

## 📌 Conclusion

Containerizing my own application let me use what I had learned in the course from start to finish: writing Dockerfiles for development and production, connecting the services with Docker Compose, putting an Nginx reverse proxy in front of them and keeping the data in volumes.