# API contract

Base URL: `http://localhost:5000/api`

| Method | Route | Request | Success | Errors |
|---|---|---|---|---|
| GET | `/health` | — | 200 `{status,database,timestamp}` | — |
| GET | `/sessions?search=&subject=` | Query filters | 200 `{sessions:[]}` | 500 |
| GET | `/sessions/:id` | Mongo ID | 200 `{session}` | 400 invalid ID; 404 absent |
| POST | `/sessions/:id/bookings` | `{studentName,email}` | 201 `{booking,availableSeats}` | 400 validation; 404 missing session; 409 duplicate/full |
| GET | `/bookings?email=` | Email query | 200 `{bookings:[]}` | 400 missing email |
| DELETE | `/bookings/:bookingId` | Booking ID | 200 message | 400 invalid ID; 404 absent; 409 already cancelled |

All JSON errors use `{message}` and validation errors may include `{errors:[]}`.
