# ✈️ FlightX - Full-Stack Flight Booking System

FlightX is a high-performance, full-stack flight booking application built with a modern microservices-ready architecture. It provides a seamless experience for users to search, book, and manage flights, while offering a robust administration panel for fleet and booking management.

---

## 🚀 Key Features

### 👤 User Core
- **Advanced Auth**: Secure JWT-based registration and login with protected route systems.
- **Profile Management**: View and manage booking history and personal data.

### ✈️ Flight Intelligence
- **Real-Time Search**: High-performance flight searching and filtering.
- **Interactive Maps**: Route visualization using **Leaflet JS**.
- **Seat Availability**: Dynamic tracking of available seats and aircraft capacity.

### 💳 Transactions & Comms
- **Stripe Integration**: Secure payment processing with real-time verification.
- **Automated Notifications**: Transactional emails for booking confirmations via **Nodemailer**.

### 🛠 Administrative Control
- **Fleet Management**: CRUD operations for flights and aircraft.
- **Booking Oversight**: Monitor and manage all global bookings.
- **Secure Middleware**: Role-based access control (RBAC) ensuring admin exclusivity.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18+ with Vite
- **State Management**: Redux Toolkit
- **Styling**: Vanilla CSS (Premium Aesthetics) & Material UI (MUI)
- **Maps**: Leaflet & React-Leaflet
- **Animations**: Framer Motion
- **Networking**: Axios

### Backend
- **Engine**: Node.js & Express 5 (latest)
- **Database**: MongoDB with Mongoose ODM
- **Caching**: Redis (Service Integration)
- **Security**: Bcrypt.js & JWT (Json Web Token)
- **Validation**: Express-validator

### DevOps
- **Containerization**: Docker & Docker Compose
- **Node Versions**: Frontend (Node 22), Backend (Node 20+)

---

## 📂 Project Structure

```text
FlightX/
├── Frontend/           # React Application
│   ├── src/
│   │   ├── api/       # API integration layer (Axios)
│   │   ├── components/# Reusable UI components
│   │   ├── pages/     # Main route views
│   │   ├── redux/     # Global state management
│   │   └── assets/    # Static media
│   └── Dockerfile     # Node 22 build environment
├── backend/            # Express Server
│   ├── src/
│   │   ├── config/    # DB & Third-party configs
│   │   ├── controllers/# Business logic
│   │   ├── models/    # Database schemas
│   │   ├── routes/    # API endpoint definitions
│   │   ├── services/  # Shared logic/utilities
│   │   └── middlewares/# Auth & Error handlers
│   └── Dockerfile     # Production-ready Node server
└── docker-compose.yml  # Orchestration for Backend, Frontend, and Redis
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js (v20+)
- Docker Desktop (Recommended)
- MongoDB Atlas or Local instance
- Stripe Account (for API keys)

### Quick Start (Local Development)

1.  **Backend Setup**:
    ```bash
    cd backend
    npm install
    cp .env.example .env # Configure your credentials
    npm run dev
    ```

2.  **Frontend Setup**:
    ```bash
    cd Frontend
    npm install
    npm run dev
    ```

### Production Deployment (Docker)
Launch the entire ecosystem with a single command:
```bash
docker-compose up --build
```

---

## 🔑 Environment Configuration

Create a `.env` file in the `backend/` directory with the following variables:

| Variable | Description |
| :--- | :--- |
| `PORT` | Local server port (default: 5000) |
| `MONGO_URI` | Connection string for MongoDB |
| `JWT_SECRET` | Secret key for token encryption |
| `REDIS_URL` | Redis connection URL |
| `STRIPE_SECRET_KEY`| Private key for Stripe payments |
| `EMAIL_USER` | SMTP username for notifications |
| `EMAIL_PASS` | SMTP password |

---

## 📡 API Endpoints (Snapshot)

### Authentication
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Authenticate and receive JWT

### Flights
- `GET /api/flights` - List all flights (with filters)
- `GET /api/flights/:id` - Detailed flight view
- `POST /api/flights` - Create flight (Admin Only)

### Bookings & Maps
- `POST /api/bookings` - Initiate booking
- `GET /api/maps/routes` - Retrieve coordinate data for Leaflet

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---
**Powered by Antigravity AI**
