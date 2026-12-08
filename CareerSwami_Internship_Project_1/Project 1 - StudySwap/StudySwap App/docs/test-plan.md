# Checkpoint 4 — Test plan and results template

Run automated unit tests: `npm test --prefix server`. Manual API/UI tests below must be performed against a running MongoDB instance. Record actual results and attach evidence before submitting; do not mark unrun tests as passed.

| Test | Setup | Action | Expected | Actual / result |
|---|---|---|---|
| T01 | API + DB running | GET health | 200, DB connected | Pending manual run |
| T02 | Seed sessions | Browse sessions | Session list returned | Pending |
| T03 | Seed sessions | Search `React` | Matching session only | Pending |
| T04 | Session with capacity | Book valid name/email | 201 and count +1 | Pending |
| T05 | Confirmed booking | Book same email again | 409 duplicate | Pending |
| T06 | Full session | Attempt booking | 409 full; no overbook | Pending |
| T07 | Any session | Submit malformed email | 400 validation | Pending |
| T08 | Confirmed booking | Cancel booking | 200; count -1 | Pending |
| T09 | Cancelled booking | Cancel again | 409 already cancelled | Pending |
| T10 | Server stopped | Open UI | Error state and retry shown | Pending |

## Security/accessibility review
- [x] Helmet security headers enabled
- [x] JSON body limit and API rate limit
- [x] Server-side validation; no secrets in source
- [x] Labels and accessible names on inputs/buttons; keyboard-operable controls
- [ ] Test full keyboard navigation and visible focus in target browser
- [ ] Test mobile viewport and screen-reader labels
- [ ] Confirm screenshots contain no real personal data
