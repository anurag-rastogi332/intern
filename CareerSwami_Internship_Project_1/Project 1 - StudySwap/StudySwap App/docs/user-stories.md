# Checkpoint 1 — User stories and rules

| ID | User story | Rule / acceptance |
|---|---|---|
| US-01 | As a student, I want to browse sessions so I can find a useful topic. | List sessions with subject, date, host, location and available seats. |
| US-02 | As a student, I want to search/filter sessions so I can narrow the list. | Search title, description, subject and host; subject filter is applied server-side. |
| US-03 | As a student, I want to reserve a seat so I can attend. | Name/email valid; session exists; capacity remains; one booking per email/session. |
| US-04 | As a student, I want to cancel my reservation so another student can join. | Confirmed booking changes to cancelled; seat count decrements. |
| US-05 | As a reviewer, I want a health endpoint so I can verify the backend. | `GET /api/health` returns HTTP 200 and API/database status. |

## Open questions / assumptions
- Portal provides no authentication requirement; email is used as a demo booking lookup key, not identity verification.
- Sessions are seeded demo data; no host/admin session editor is included in Project 01 scope.
- Time zone is not separately stored; displayed dates use browser local time.
