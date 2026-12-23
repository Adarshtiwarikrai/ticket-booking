# Ticket Booking

A movie ticket booking backend with a React front end. It covers accounts, a movie catalogue with reviews, seat booking, and real-time updates.

## Stack

- **API:** Node.js, Express, TypeScript, PostgreSQL (`pg`)
- **Auth:** JWT in cookies, bcrypt password hashing, password reset by email (Nodemailer)
- **Real time:** WebSocket server (`backend-ws/`) backed by Redis
- **Messaging:** RabbitMQ (`amqplib`)
- **Storage and payments:** Google Cloud Storage signed URLs for uploads, Razorpay
- **gRPC:** a small Go service and client (`proto/`, `client/`, `generated/`)
- **Front end:** React, Vite, Tailwind CSS (`my-app/`)

## API

| Method | Route | Purpose |
|---|---|---|
| POST | `/newuser`, `/login`, `/logout`, `/updatepassword` | Accounts |
| GET | `/movies/movies`, `/movies/movies/:id` | List and fetch movies |
| GET | `/movies/movies/genre/:genre_type`, `/movies/movies/toprated` | Browse |
| GET / POST | `/movies/movies/review/:id`, `/movies/movies/:id/review` | Reviews |
| POST | `/movies/movies/booking/:id` | Book seats |
| POST | `/movies/movies/newmovies`, `/movies/movies/signedurl` | Add a movie, get an upload URL |

## Run

Requires Node.js, PostgreSQL, Redis and RabbitMQ.

```bash
npm install
cp .env.example .env      # fill in DATABASE_URL, jwt_secret, EMAIL, PASSWORD
npx tsc
node dist/index.js        # API on port 3001

cd my-app
npm install
npm run dev
```

Secrets are read from environment variables. Do not commit `.env`.

## Layout

```
controller/  routes/  model/   Express API
backend-ws/                    WebSocket server
proto/  client/  generated/    gRPC service in Go
my-app/                        React front end
```
