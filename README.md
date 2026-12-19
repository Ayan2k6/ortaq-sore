# Ortaq Söre

A student-built campus resource-sharing and inventory management information system for the intended KBTU student community. Students can access basic university equipment for free, reserve equipment for on-site use, collect consumable supplies without returning them, and share their own items after administrator approval.

**Team:** Saken Ayan and Insar Batyrgeldi  
**Course:** Basics of Information Systems  
**Live prototype:** https://ortaq-sore.onrender.com  
**Repository:** https://github.com/Ayan2k6/ortaq-sore  
**Current deployed branch:** feature/public-hosting

## Features

- KBTU equipment catalogue with quantities, availability, pickup locations, condition and usage type.
- Portable loans and date-based reservations, on-site use with time slots, and free supplies for permanent collection.
- Student listings with photos, owner management and administrator moderation before publication.
- Registration, login, profile, private favourites, search by item/category/place, filters and sorting.
- Booking request, approval/rejection, pickup, return, status history, in-app notifications and reviews after return.
- Separate administrator panel with role-protected inventory and listing CRUD, moderation, stock management and institutional booking workflows.
- Student wish list with proposals, optional reference photos, votes, ranking and administrator planning status.
- Kazakh / English / Russian (KZ, EN, RU), with stored listing translations and optional auto-translation plus manual editing.
- Demonstration support page: 545,000 KZT is illustrative; the demo QR does not collect money.

This is a university course prototype, not an official KBTU service. Sample catalogue quantities and contributions are illustrative until independently verified by the institution.

## Run locally

Install Node.js 24 LTS or newer. In the current project folder:

```sh
npm start
```

Open http://localhost:3000. Local development uses SQLite and does not require a paid API or database server. Optional automatic translation requires an available provider; manual translations work without it. To use automatic restarts, run npm run dev.

```sh
npm test
```

The latest verified deployment passed 52 tests. The VS Code debugger includes a Run Ortaq Söre configuration. Prepare local sample accounts and items before the exam; the local catalogue and public catalogue are separate databases.

## Production hosting

Render Free + Turso Free: production uses NODE_ENV=production, secure HTTPS cookies and persistent Turso storage, including photos. Production refuses to start without Turso credentials. Never commit API keys, credentials, database files or personal photos. See [render.yaml](render.yaml). Render may cold-start after inactivity; keep a rehearsed local fallback.

Local SQLite is created in data/ortaq-sore.sqlite; a pre-existing data/borrowbox.sqlite is supported for compatibility. Local demo accounts are disabled on the public deployment.

### Local administrator setup

Create a local account, then run the trusted maintenance script with that local account's email:

```sh
node server/set-role.js you@example.test admin
```

Refresh or sign in again. Registration and profile editing cannot grant admin privileges. To demote a local administrator, use member instead; the script refuses to remove the last administrator. Never share credentials or run this against production without explicit authorization.

## How the system works

Members may borrow equipment or own a student listing; these are use-case roles of the same account. Only admins manage institutional stock and moderate student listings. Owners manage peer-to-peer requests. Pending requests do not reserve a copy; approval validates dates/time slots and inventory in a write transaction. Normal loans require pickup and return, and reviews require a completed return. A free-supply request uses a unit once its collection is confirmed, without a return. Listings with booking history are archived instead of deleted. Public photos use JPG, PNG or WebP up to 2 MB and are validated by the server.

The schema contains 21 tables and one allocation view. See [database ER diagrams](docs/DATABASE.md). The use-case diagram includes a student borrower, student item owner and KBTU administrator ([PlantUML source](docs/use-cases.puml)).

## Final exam materials

| Material | Link |
| --- | --- |
| Project topic, aim, objectives, current model, competitor analysis, SWOT and requirements coverage | [Project brief](docs/PROJECT_BRIEF.md) |
| Updated Use Case Diagram source | [use-cases.puml](docs/use-cases.puml) |
| Presentation-ready core ER diagram and full data model | [Database](docs/DATABASE.md) |
| English demonstration checklist for both students | [Final demonstration](docs/FINAL_DEMO.md) |

The original division of work was Saken Ayan (accounts, catalogue, search, photo upload, listing interface) and Insar Batyrgeldi (booking workflow, availability, notifications, reviews, administration). Both should understand the integrated final system and confirm their individual contribution to later improvements before the exam.

## Code map

| Path | Purpose |
| --- | --- |
| server.js, server/app.js | HTTP server and catalogue/account routes |
| server/db.js, server/schema.sql | Data access, additive schema and local demo data |
| server/auth.js, server/http.js | Auth, sessions and validation |
| server/lending.js, server/inventory.js | Booking lifecycle, inventory, allocation, admin CRUD |
| server/wishlist.js | Proposals, voting and persistent reference photos |
| public/js/app.js, public/js/lending-ui.js, public/js/wishlist-ui.js | Interactive catalogue, lending, admin and wish list |
| public/js/i18n.js, public/js/kazakh.js | UI translations and language selection |
| public/styles.css, public/campus-theme.css | Responsive styling and campus colour theme |
| tests/ | Integration tests |

## Limitations and next steps

The prototype has no verified KBTU student identity, email/push delivery, connected payment processor, institutional procurement automation, damage or loss policy, or measured savings. Automated translation may be temporarily unavailable. A real university pilot would require verified institutional inventory, membership checks, collection/accounting procedures, safety and privacy review, regular backups, and hosting suitable for service reliability.

Historical documentation about the original BorrowBox milestone may still contain old implementation details; use the final exam materials above and the current source code for the current version.
