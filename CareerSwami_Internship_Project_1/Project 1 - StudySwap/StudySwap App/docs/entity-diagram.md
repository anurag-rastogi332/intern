# StudySwap entity model

```mermaid
erDiagram
  SESSION ||--o{ BOOKING : contains
  SESSION {
    ObjectId _id PK
    string title
    string subject
    string description
    string hostName
    Date date
    string startTime
    number durationMinutes
    string location
    number capacity
    number bookedCount
    string level
  }
  BOOKING {
    ObjectId _id PK
    ObjectId session FK
    string studentName
    string email
    string status
    Date cancelledAt
  }
```

`availableSeats` is derived as `max(0, capacity - bookedCount)`. A unique compound index on `(session, email)` prevents duplicate records for one email/session pair.
