# Checkpoint 5 — Release notes v1.0.0

- Added responsive session discovery and subject filtering.
- Added booking/cancellation journey with server-side validation.
- Added capacity tracking and duplicate booking prevention.
- Added health endpoint, seed script, error states, rate limiting and Helmet.
- Added API documentation, entity diagram, test plan and demo notes.

## Remaining risks
- No authentication; email lookup is not secure for production use.
- Seat rollback on exceptional database failures should be monitored; transactions are recommended for production.
- No real-time seat updates across multiple clients.
- Dates and time zones are simplified for the demo.
