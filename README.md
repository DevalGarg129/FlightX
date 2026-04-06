# FlightX

FlightX is a full-stack flight booking application that provides user authentication, flight search and browsing, booking and payment processing, email notifications, and an admin dashboard for managing flights and bookings.

## Table of Contents
- Project overview
- Features
- Tech stack
- Project structure
- Getting started
- Environment variables
- API overview
- Development
- Contributing
- License

## Project overview

FlightX lets users search flights, view detailed flight pages, make bookings and complete payments. Admin users can create, update, and remove flights, and manage bookings.

## Features

- User authentication: register, login, JWT-based auth, protected routes.
- Flight listing: search, filter and pagination on available flights.
- Flight details: view full flight information and seat availability.
- Booking flow: create bookings tied to a user account; booking history and cancellation.
- Payments: integrate payment flow and persist payment records.
- Email notifications: transactional emails for booking confirmations.
- Admin dashboard: CRUD on flights and access to booking management (admin-only middleware).
- REST API backend with React + Vite frontend.

## Tech stack

- Backend: Node.js, Express, Mongoose (MongoDB)
- Frontend: React (Vite) + Tailwind CSS
- Dev / Deployment: Docker Compose (docker_compose.yml provided)

## Project structure (important folders)

- `backend/` – Express server, routes, controllers, models, and utilities
	- `backend/src/controllers/` – business logic for auth, flights, bookings
	- `backend/src/models/` – Mongoose models (`User`, `Flight`, `Booking`, `Payment`)
	- `backend/src/routes/` – API route definitions (`authRoutes.js`, `flightRoutes.js`, `bookingRoutes.js`)
	- `backend/src/utils/` – helpers like `generateToken.js`, `sendEmail.js`
- `Frontend/` – React app (Vite) with components, pages and API client

## Getting started

Prerequisites:

- Node.js (v16+ recommended)
- npm or yarn
- MongoDB (local or hosted)
- Docker (optional)

Quick start (backend):

1. Open a terminal and run:

```
cd backend
npm install
cp .env.example .env   # create and edit .env with your values
npm run dev            # or `npm start` depending on scripts
```

Quick start (frontend):

```
cd Frontend
npm install
npm run dev
```

Run with Docker Compose (optional):

```
docker-compose up --build
```

## Environment variables

Typical variables needed in `backend/.env`:

- `MONGO_URI` – MongoDB connection string
- `JWT_SECRET` – secret used to sign JWTs
- `PORT` – backend port (default 5000)
- `CLIENT_URL` – frontend origin for CORS and email links
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` – SMTP settings for sending emails
- `PAYMENT_GATEWAY_KEY` (or `STRIPE_SECRET_KEY`) – secret for payment provider

Adjust as needed for your environment.

## API overview

The backend exposes REST endpoints organized under `/api` (see `backend/src/routes`). Common endpoints include:

- `POST /api/auth/register` – create user
- `POST /api/auth/login` – login (returns JWT)
- `GET /api/flights` – list/search flights
- `GET /api/flights/:id` – flight details
- `POST /api/bookings` – create a booking (authenticated)
- `GET /api/bookings` – get user bookings (authenticated)
- `POST /api/payments` – create/verify payment

Admin-only routes are protected by admin middleware (see `backend/src/middlewares/adminMiddleware.js`).

## Authentication & Authorization

- JWT tokens are issued on login and used to protect routes. The middleware for auth is in `backend/src/middlewares/authMiddleware.js`.
- The app supports a simple admin role to gate management endpoints.

## Email & Payments

- Transactional emails (booking confirmations) are sent via utilities in `backend/src/utils/sendEmail.js`.
- Payment records are persisted using the `Payment` model in `backend/src/models/Payment.js`.

## Development notes

- Code organization follows Controllers → Services → Routes pattern in the backend.
- Frontend uses `src/api/axiosInstance.jsx` for API calls and centralizes auth tokens there.
- Tests: Add or run tests if available; this repo does not include a test harness by default.

## Contributing

- Fork, branch, and open a pull request with descriptive changes.
- Keep changes focused and add documentation where relevant.

## License

This project is provided under the MIT License.

---

If you'd like, I can also:
- add a `.env.example` with recommended variables,
- add a short API reference file or Postman collection,
- or wire up a simple Docker Compose + env example to make running easier.

Tell me which of those you'd like next.

