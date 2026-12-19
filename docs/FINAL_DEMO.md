# Ortaq Söre — final exam demonstration (English)

## Before the exam

- Open https://ortaq-sore.onrender.com on the public service and allow for Render Free's cold start. Rehearse before the presentation.
- Prepare two test student accounts and the existing KBTU administrator; use separate browser profiles/windows if possible. Never display real passwords, tokens or private student emails on slides.
- Prepare clearly labelled example items, at least one approved student listing, an available loan, an on-site item and a free supply. Use disposable test records for CRUD; do not delete real or existing catalogue data.
- Local fallback: in the current feature/public-hosting project folder, run npm start with Node.js 24 and open http://localhost:3000. Local SQLite is separate from the public Turso database; prepare local demo accounts, records and photos in advance. For a local admin, use the trusted set-role script as described in README. Do not assume that local data mirrors the cloud or that external translation works offline.

## Saken Ayan — project idea, catalogue and student experience

1. Introduce Ortaq Söre as a free campus resource-sharing prototype for KBTU students. Explain the difference between university equipment and moderated student listings.
2. Show KBTU equipment and the available quantity, condition, pickup place and usage type. Search by item name (calculator), a category (electronics or study), and a pickup location (library). Select a matching category or location suggestion and clear filters.
3. Switch KZ → EN → RU, then return to English. Show translated menus, catalogue cards and details; use an item with reviewed translations. Explain that manually entered or machine-translated item text is distinct from UI labels.
4. Sign in as a test student, open the profile and add an item to favourites. Submit a personal listing with a photo. Explain that a pending listing is not public until the admin approves it.
5. Open Take for free: show pens, notebooks or paper together, with remaining stock, and request one unit. Explain that this is permanent collection, not borrowing.
6. Open Wish list, suggest a resource with an optional public reference photo, select an on-site location when relevant and vote with an eligible test account. Show ranking and the one-vote-per-student rule. Support shows a demo amount and QR only; do not claim real money was collected.

## Insar Batyrgeldi — booking workflow, administration and security

1. As a student, request an available KBTU loan for dates within the displayed maximum; use current Almaty dates. Show the pending status. Sign in as the existing KBTU administrator and review the incoming request, approve, confirm handover, then confirm return at the intended physical handover points. Show the student's notifications and status history; leave a review after return.
2. Demonstrate an on-site item by selecting a date and time slot. Explain how overlapping reservations and physical copy numbers are checked. Do not attempt to approve two requests for a single unavailable copy; use a disposable single-unit test item and show the server rejects the conflict if demonstrating this edge case.
3. For the free-supply request, approve as admin, then confirm collection. Show the student's collected status and stock reduction. No return or review is needed for a consumable.
4. Open the admin panel and show the student listing awaiting review. Approve it (or demonstrate rejection with a reason using a separate test listing), then show the approved entry in Student listings. Owners manage their own peer-to-peer booking requests after moderation; KBTU admins manage institutional requests.
5. Demonstrate CRUD with a disposable campus item: create it, inspect/read it, edit its quantity or location, archive/restore it, and delete it only if it has no booking history. Keep the existing catalogue intact. Show that the member account cannot open admin controls or grant itself the administrator role.
6. Show wish administration: an administrator can move a proposal from proposed to planned or available and confirm a fixed location for on-site equipment. Explain that purchasing and payment processing are outside the working prototype.

## Short technical explanation

- The JavaScript UI calls a Node.js 24 API. SQLite is the local database, and Turso/libSQL is the production database. Photos and records persist outside Render's temporary disk.
- The database has 21 tables. See the core ER diagram in DATABASE.md and the current use-cases.puml (three principal actors, 16 use cases).
- UI language selection changes labels, categories and locations; item translations are stored. Manual translation is the reliable fallback if the optional external service is unavailable.
- Members can be both borrowers and student item owners. Server-side permission checks distinguish members and administrators; listings require moderation.
- Pending requests do not hold stock. Approval and allocation happen transactionally to avoid double-booking; item history cannot be deleted when a booking exists.
- Latest verified deployment passed 52 automated tests. Rehearse the browser flow separately; do not present tests as proof of a live demonstration that has not been performed.

## Exam checklist (40 points)

- Presentation (15): topic, aim, five objectives, two competitors, SWOT, use-case diagram (3+ actors and 5+ cases), ER diagram (5+ entities with PK/FK).
- Working demonstration (10): show more than five functions, preferably through one end-to-end student scenario and one administrator scenario.
- Languages (5): visibly switch between KZ, EN and RU.
- Search (5): item, category and pickup location.
- Admin (5): demonstrate create, read, update, delete/archive, moderation and role protection.

Project brief and comparison: PROJECT_BRIEF.md. The presentation is in English; exact speaking time is not specified in the supplied exam instruction. No separate report is required by that instruction.
