# StudySwap — Peer Study-Session Booking App

StudySwap helps students discover local peer-led study sessions, reserve a seat, and cancel a reservation. It was built to meet the six connected CareerSwami Project 01 checkpoints using the requirements visible in the student portal.

## Features
- Browse, search, and filter upcoming study sessions
- Book a seat using name and email
- Server-side validation and clear loading/empty/error states
- Capacity is checked and updated on the server
- Prevent duplicate bookings for the same session/email
- Cancel a booking and release its seat
- Health endpoint, seeded demo data, tests, responsive layout

## Stack
React + Vite, Node.js, Express, MongoDB + Mongoose.

## Requirements
Node.js 20+ and MongoDB (local MongoDB or MongoDB Atlas).

## Setup
1. Install root and app dependencies: `npm run install:all`
2. Copy `.env.example` to `server/.env` and set `MONGODB_URI`.
3. Start MongoDB.
4. Seed sample sessions: `npm run seed`
5. Start both apps: `npm run dev`
6. Open `http://localhost:5173`. API runs at `http://localhost:5000`; health check: `http://localhost:5000/api/health`.

If using two terminals instead: `cd server && npm install && npm run dev`; then `cd client && npm install && npm run dev`.

## API summary
- `GET /api/health` — server and database status
- `GET /api/sessions` — list sessions; optional `?search=` and `?subject=`
- `GET /api/sessions/:id` — session details
- `POST /api/sessions/:id/bookings` — create booking; body `{ "studentName": "A Student", "email": "student@example.com" }`
- `GET /api/bookings?email=student@example.com` — bookings for an email
- `DELETE /api/bookings/:bookingId` — cancel booking

## Demo flow
1. Open the home page and browse sessions.
2. Open a session and book a seat with a valid name/email.
3. Confirm booked seats and available capacity update.
4. View your booking and cancel it.
5. Confirm the seat is released.

## Project files
- `docs/` — user stories, entity model, API contract, test plan, bug log, release notes, demo script and concurrency notes
- `templates/` — editable checkpoint worksheets and evidence log
- `server/tests/` — API test suite

## Important design note
The booking flow uses an atomic conditional capacity decrement and a unique booking index. If booking creation fails, capacity is rolled back. This prevents ordinary duplicate/over-capacity requests in a single MongoDB deployment. For production-grade high contention across multiple services, use a replica-set transaction or a dedicated reservation/locking strategy and monitor rollback failures.

## Security and privacy
This demo collects only a student name and email. Do not use real student personal data in screenshots or public demo records. No credentials are committed; keep `server/.env` private. Add authentication and authorization before using this as a real campus service.
