# SwiftParcel Courier Booking & Tracking System

SwiftParcel is a React and Express application for booking, tracking, cancelling, and updating courier parcels.

## Features
- Customer and agent login with JWT authentication
- Parcel booking with backend-calculated charge
- Parcel filtering and cancellation
- Agent status progression
- Operational hub management
- MongoDB persistence, event notifications, and hub caching

## Installation

1. Install MongoDB locally or use MongoDB Atlas.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
3. Install dependencies:

```bash
cd backend && npm install
cd ../frontend && npm install
```

## MongoDB Setup

Start local MongoDB on `127.0.0.1:27017`, or set `MONGO_URI` to an Atlas connection string. The backend automatically inserts three hubs when the Hub collection is empty.

## Run Backend

```bash
cd backend
npm start
```

Backend URL: `http://localhost:5001`

## Run Frontend

```bash
cd frontend
npm run dev
```

Frontend URL: Vite prints the local URL, normally `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Public | Register a customer |
| POST | `/api/v1/auth/login` | Public | Login customer, agent or admin |
| GET | `/api/v1/hubs` | Public | List hubs with cache headers |
| PATCH | `/api/v1/hubs/:id` | Agent/Admin | Update a hub and invalidate cache |
| POST | `/api/v1/parcels` | Customer or Agent | Create parcel |
| GET | `/api/v1/parcels/my` | Authenticated | List user's parcels |
| PATCH | `/api/v1/parcels/:id/cancel` | Owner | Cancel a booked parcel |
| PATCH | `/api/v1/parcels/:id/status` | Agent/Admin | Progress parcel status |

## Richardson Maturity Model

This API is at Richardson Level 2: resources are identified by URLs and HTTP methods and status codes communicate results. It is not fully Level 3 because responses do not include HATEOAS links that describe available next actions.

## Bundle Size Comparison

| Scenario | Bundled JavaScript | Observation |
|---|---:|---|
| Baseline build | Measure after `npm run build` | Not measured by this project |
| Lazy AgentPanel | Measure after `npm run build` | AgentPage code is a separate lazy chunk |

No performance measurements were invented. Populate these values after running and inspecting a real build.

## Cache Timing Measurement

| Request | X-Cache | Measured time |
|---|---|---|
| First GET `/api/v1/hubs` | MISS | Not yet measured |
| Second GET `/api/v1/hubs` within 60 seconds | HIT | Not yet measured |

No cache timing measurements have been fabricated. Use browser DevTools or `curl -w '%{time_total}'` to measure locally.

## Three-Instance Scaling Analysis

With three Express instances behind a load balancer, hub caching should be externalized (for example Redis) because each process's `node-cache` is local and can return stale process-specific values. JWT verification remains stateless. MongoDB is shared, so parcel and hub writes remain consistent. Sticky sessions are not required. Notification work and cache invalidation also require shared infrastructure or a distributed event strategy for reliable behavior across instances.
