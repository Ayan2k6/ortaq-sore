# Ortaq Söre — final project brief

**Course:** Basics of Information Systems  
**Team:** Saken Ayan and Insar Batyrgeldi  
**Topic:** Ortaq Söre — a campus resource-sharing and inventory management information system for KBTU students.

**Live prototype:** https://ortaq-sore.onrender.com  
**Repository:** https://github.com/Ayan2k6/ortaq-sore (feature/public-hosting)

## Problem and aim

Students sometimes need a calculator, power bank, microphone, study supplies or recreational equipment only for a short time. Buying everything individually can be unnecessary. Ortaq Söre aims to make useful resources easier to access by combining a university-managed inventory with moderated student-to-student sharing. The university is the intended provider of basic equipment and consumables; the platform also lets students propose new shared resources.

This is a student-built prototype, not an official KBTU service. Actual university stock, financial savings and adoption have not been independently measured.

## Objectives (5)

1. Provide a searchable KBTU equipment catalogue with quantities, conditions, pickup places and usage types.
2. Support free loans, reservations for equipment used on campus, and permanent collection of consumable supplies.
3. Enable students to submit personal listings with photos, subject to administrator review, and track borrowing, handover, returns, notifications and reviews.
4. Give administrators role-protected inventory and listing CRUD, moderation, booking approval and student wish management.
5. Offer Kazakh, English and Russian UI, with a student wish list, optional reference photos and voting to inform future equipment purchases.

## Current solution

- **KBTU equipment:** the admin creates and manages institutional items, stock quantities and locations. Portable items can be borrowed; stationary resources can be reserved for on-site use.
- **Take for free:** students request a consumable (e.g. pens, notebooks, pencils or A4 paper), collect one approved unit and do not return it. A collected unit reduces available stock.
- **Student listings:** members submit personal items; submissions and material edits require admin approval before appearing publicly. The owner manages requests and handovers for approved student listings.
- **Wish list:** signed-in students suggest loan or on-site resources, optionally upload a public reference photo and vote once per proposal. The ranking helps the administrator decide what to plan or mark available; it does not automatically buy products.
- **Support:** a demonstration amount of 545,000 KZT and a demo QR illustrate a possible fundraising page. No actual contributions, purchase transactions or payment processing are claimed.

## Competitive analysis (2 competitors)

| Service | Published service model | Our proposed differentiation |
| --- | --- | --- |
| Peerby | Nearby people lend, borrow or rent items; members search and make requests. | Designed for a single university campus; institutional stock and free supplies alongside moderated peer listings. |
| Library of Things | Users reserve and rent household equipment, collect it from local kiosks and return it. | Free access for the intended student community, on-site reservations, consumables without return, and student-driven wish voting. |
| Ortaq Söre | A course prototype combining shared inventory, peer sharing, bookings and student feedback. | Campus-specific locations and KZ/EN/RU interface; administrator manages stock and listing approval. |

Official sources reviewed on 20 December 2026:
- [Peerby](https://www.peerby.com/en-us)
- [Library of Things: How borrowing works](https://www.libraryofthings.co.uk/how-borrowing-works)

The comparison describes published models, not measured market performance or proof that the prototype is superior.

## SWOT analysis

| Strengths | Weaknesses |
| --- | --- |
| Campus-focused; free access model; three languages; distinct loan, on-site and giveaway flows; inventory and moderation. | Prototype with illustrative inventory; no verified KBTU identity, payment system or damage-resolution policy; free hosting can sleep. |

| Opportunities | Threats |
| --- | --- |
| Pilot with a library or student club; use ranked wishes to guide purchases; expand stock and pickup points; reduce unnecessary purchases. | Lost or damaged items, late returns, false listings, low participation, hosting or database outages, limited funding. |

## Architecture and actors

Browser UI (JavaScript, HTML/CSS) → Node.js 24 HTTP API → local SQLite or persistent Turso/libSQL database in production. Hosted on Render Free over HTTPS. The server validates permissions, input, booking availability and photos; translations use stored KZ/EN/RU data. Optional automated translation can fail, so manual translations remain available.

Three principal use-case actors: student borrower, student item owner and KBTU administrator. A visitor can also browse public data. The two student actors are use-case roles of the same member account; only administrator is a separate server-checked role.

## Exam requirement coverage

| Requirement | Evidence |
| --- | --- |
| Topic, aim, 3–5 objectives, 2–3 competitors and SWOT | This brief; adapt into the English presentation. |
| Use Case Diagram: 3+ actors, 5+ use cases | [use-cases.puml](use-cases.puml) |
| ER Diagram: 5+ entities with PK and FK | [DATABASE.md](DATABASE.md), actual schema in server/schema.sql |
| More than 5 working functionalities | Accounts, profile, search, favourites, photos, catalogue, bookings, stock, moderation, notifications, reviews, wish voting, admin CRUD. |
| At least 2 UI languages | Kazakh (KZ), English (EN), Russian (RU). |
| Search across 2–3 entities | Items, categories and pickup locations. |
| Admin CRUD and role-based access | Separate admin panel; server checks administrator role; inventory and listings support create, read, update, delete/archive. |

The latest verified deployment passed 52 automated tests. Demonstrate the actual flows during the exam; tests do not replace a live demonstration. See [FINAL_DEMO.md](FINAL_DEMO.md).

## Team contributions

Original split: Saken Ayan developed accounts, profiles, catalogue, search, photos and listing UI; Insar Batyrgeldi implemented bookings, date conflicts, lifecycle, notifications, reviews and administration. Both should explain the integrated final version, including the later campus inventory, wish list and public-hosting enhancements. Confirm individual contribution details together before the presentation.
