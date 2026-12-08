# Checkpoint 4/5 — Bug log

| ID | Priority | Issue | Cause | Fix | Regression test | Status |
|---|---|---|---|---|---|
| BUG-01 | High | Capacity could be exceeded by concurrent bookings | Read-then-write seat checks are unsafe | Conditional atomic increment using capacity predicate; rollback on booking insert failure | T06 / concurrency test still recommended | Mitigated; stress test pending |
| BUG-02 | Medium | Search/filter could leave stale sessions | Client state not refreshed after booking/cancel | Reload sessions after mutations | Book/cancel UI flow | Fixed in app |
| BUG-03 | Medium | Invalid request IDs could cause server error | Mongoose CastError not handled | Return 400 for invalid ID | Invalid ID API check | Fixed in middleware |
