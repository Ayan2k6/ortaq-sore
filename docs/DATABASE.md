# Ortaq Söre — database and ER diagrams

Source of truth: [server/schema.sql](../server/schema.sql). The current schema defines **21 tables** and the campus_all_allocations view. Local development uses SQLite; the public Render service uses the persistent Turso/libSQL database for records and photo bytes. Diagrams below show the actual keys and selected attributes, not every column or index.

## 1. Core ER diagram (presentation-ready, 7 entities)

```mermaid
erDiagram
    users ||--o{ items : owns
    categories ||--o{ items : categorises
    locations ||--o{ items : pickup
    items ||--o| listing_publication : has
    items ||--o| campus_stock : has
    users ||--o{ bookings : requests
    items ||--o{ bookings : reserved
    users {
        INTEGER id PK
        TEXT name
        TEXT email UK
        TEXT role
    }
    categories {
        INTEGER id PK
        TEXT slug UK
        TEXT name_en
        TEXT name_ru
    }
    locations {
        INTEGER id PK
        TEXT name_en
        TEXT name_ru
    }
    items {
        INTEGER id PK
        INTEGER owner_id FK
        INTEGER category_id FK
        INTEGER location_id FK
        TEXT title
        TEXT description
        TEXT translations_json
        TEXT condition
        INTEGER max_days
        INTEGER active
    }
    listing_publication {
        INTEGER item_id PK,FK
        TEXT channel
        TEXT status
        INTEGER revision
        TEXT reason
    }
    campus_stock {
        INTEGER item_id PK,FK
        INTEGER quantity
        TEXT format
        TEXT condition
        TEXT room
    }
    bookings {
        INTEGER id PK
        INTEGER item_id FK
        INTEGER borrower_id FK
        TEXT start_date
        TEXT end_date
        TEXT status
    }
```

Each item belongs to one owner, category and pickup location. Campus equipment has stock details; student listings have publication approval status. An item may have many bookings; each booking identifies one borrower. The stored account roles are member and admin, not separate borrower and owner roles.

## 2. Accounts, photos and lending history (6 additional tables)

```mermaid
erDiagram
    users ||--o{ sessions : signs_in
    users ||--o{ favorites : saves
    items ||--o{ favorites : appears_in
    items ||--o| item_photos : has
    bookings ||--o{ booking_events : records
    users ||--o{ booking_events : acts
    bookings ||--o{ notifications : triggers
    users ||--o{ notifications : receives
    bookings ||--o| reviews : has
    users ||--o{ reviews : writes
    sessions {
        TEXT token_hash PK
        INTEGER user_id FK
        INTEGER expires_at
    }
    favorites {
        INTEGER user_id PK,FK
        INTEGER item_id PK,FK
    }
    item_photos {
        INTEGER id PK
        INTEGER item_id FK,UK
        TEXT mime_type
        BLOB bytes
    }
    booking_events {
        INTEGER id PK
        INTEGER booking_id FK
        INTEGER actor_id FK
        TEXT old_status
        TEXT new_status
    }
    notifications {
        INTEGER id PK
        INTEGER recipient_id FK
        INTEGER booking_id FK
        TEXT message_key
        INTEGER is_read
    }
    reviews {
        INTEGER id PK
        INTEGER booking_id FK,UK
        INTEGER author_id FK
        INTEGER rating
        TEXT comment
    }
```

The diagram adds six tables to the core diagram (sessions, favorites, item_photos, booking_events, notifications and reviews). Unique and composite keys prevent duplicate favorites and more than one review or listing photo for a given record. Booking history is retained when a listing is archived.

## 3. Inventory, on-site reservations and consumables (5 additional tables)

```mermaid
erDiagram
    campus_stock ||--o| campus_giveaways : flags
    campus_giveaways ||--o| campus_giveaway_quantities : extends
    bookings ||--o| campus_allocations : allocates
    bookings ||--o| campus_extra_allocations : allocates
    bookings ||--o| campus_visits : schedules
    campus_giveaways {
        INTEGER item_id PK,FK
    }
    campus_giveaway_quantities {
        INTEGER item_id PK,FK
        INTEGER quantity
    }
    campus_allocations {
        INTEGER booking_id PK,FK
        INTEGER unit_number
    }
    campus_extra_allocations {
        INTEGER booking_id PK,FK
        INTEGER unit_number
    }
    campus_visits {
        INTEGER booking_id PK,FK
        TEXT start_time
        TEXT end_time
    }
```

Normal campus stock supports 1–500 units. Additive giveaway tables support consumable batches up to 10,000 units. The campus_all_allocations view combines the two allocation tables; it is not another entity. For normal loans, overlapping approved/borrowed reservations cannot take the same physical unit. On-site bookings have time slots. Free-supply collection permanently consumes a unit, with no return required. The booking table stores the completed giveaway as returned; the interface represents it as collected.

## 4. Student wish list (3 additional tables)

```mermaid
erDiagram
    users |o--o{ wishlist : proposes
    locations |o--o{ wishlist : proposed_venue
    wishlist ||--o| wishlist_photos : has
    wishlist ||--o{ wishlist_votes : receives
    users ||--o{ wishlist_votes : casts
    wishlist {
        INTEGER id PK
        INTEGER author_id FK
        TEXT title
        TEXT title_key
        TEXT description
        TEXT format
        TEXT status
        INTEGER location_id FK
        TEXT room
    }
    wishlist_photos {
        INTEGER wish_id PK,FK
        TEXT mime_type
        BLOB bytes
    }
    wishlist_votes {
        INTEGER wish_id PK,FK
        INTEGER user_id PK,FK
    }
```

A loan wish needs no fixed location; an on-site wish must name a campus location. Optional reference photos are stored in the same database. A composite primary key permits at most one vote per member per wish; ranking uses vote count. The administrator controls the statuses proposed, planned and available. The prototype does not automatically purchase products.

## Implementation rules

- Foreign keys and constraints preserve referential integrity; parameterized statements handle input.
- Registration creates a member; profile changes cannot grant the admin role. Server-side role and ownership checks apply to protected actions.
- Student listing submissions and material edits re-enter moderation; campus items are controlled by administrators.
- Approval validates availability inside a write transaction; requests that would exceed stock or overlap an allocated unit are rejected.
- Item and wish photos accept JPG, PNG or WebP, up to 2 MB, with server validation.
- Database migrations are additive; production refuses to start without Turso configuration. Render's temporary filesystem is not used for the production database.
- The support amount and demo QR are presentation placeholders, not transactions in the database.

**Exam:** use diagram 1 for the minimum five entities with PK/FK, and diagrams 2–4 to explain the expanded implementation if requested. The four diagrams cover 7 + 6 + 5 + 3 = 21 actual tables.
