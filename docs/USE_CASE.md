# Ortaq Söre — use case overview

Three principal actors and 11 selected use cases for the final presentation. This compact view emphasises the university-managed inventory, student interaction and permissions. The complete 16-use-case UML source is [use-cases.puml](use-cases.puml).

```mermaid
flowchart LR
    B[Student borrower]
    O[Student item owner]
    A[KBTU administrator]
    subgraph S[Ortaq Söre]
        direction TB
        Search([Search and view items])
        Loan([Request a loan or on-site slot])
        Supply([Request free supplies])
        Track([Track bookings and notifications])
        Wish([Suggest and vote for resources])
        Submit([Submit a personal listing with photo])
        Decide([Approve or decline booking])
        Return([Confirm pickup and return])
        Stock([Manage campus inventory CRUD])
        Mod([Approve or reject student listings])
        Collection([Confirm free-supply collection])
    end
    B --- Search
    B --- Loan
    B --- Supply
    B --- Track
    B --- Wish
    O --- Submit
    O --- Decide
    O --- Return
    O --- Track
    A --- Stock
    A --- Mod
    A --- Decide
    A --- Return
    A --- Collection
    classDef actor fill:#253657,stroke:#6385c8,color:#fff,stroke-width:2px
    classDef usecase fill:#eaf1ff,stroke:#6688bd,color:#14243d
    class B,O,A actor
    class Search,Loan,Supply,Track,Wish,Submit,Decide,Return,Stock,Mod,Collection usecase
```

**Roles:** The same registered member can be a borrower and a student item owner. Administrator is a separate server-checked account role. The administrator reviews campus requests, manages institutional items and moderates student listings; a student owner manages requests for their own moderated items. A signed-in student can also vote on a wish; an admin can change its planning status. The full UML source includes profile, favourites, reviews and wish management.
