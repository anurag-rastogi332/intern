# Capacity and concurrency

The server uses `findOneAndUpdate` with a condition that `bookedCount < capacity` and increments `bookedCount` in one database operation. MongoDB serializes updates to the same document, so two simultaneous requests cannot both consume the final seat through that conditional update. The booking has a unique `(session,email)` index. If booking creation fails after the seat increment, the server attempts to decrement the counter.

This is a practical project-level solution, not a complete distributed reservation system. For production, use a MongoDB replica set transaction to update capacity and insert booking together; handle retries, idempotency keys, cancellation races and rollback monitoring.
