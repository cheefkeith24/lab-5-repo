# Architecture diagrams (fill in after adding `app/`)

> **Scaffold only:** these diagrams illustrate a common Next.js app deployed on Vercel. Since `app/` was absent, they are not yet a verified diagram of this repository. Update labels and arrows to match the actual code and storage. The future diagram shows a possible Lab 6 Supabase integration; adapt it to the planned implementation.

## Current architecture — typical Next.js on Vercel

```mermaid
flowchart LR
    U[Visitor] -->|HTTPS page request| B[Browser: Next.js UI]
    B -->|Page or asset request| V[Vercel deployment / CDN]
    V -->|HTML, JavaScript, CSS, assets| B
    V -->|Render or route invocation| N[Next.js server code / serverless functions]
    N -->|HTML or API response| V
    B -->|User action and optional fetch| V
    V -->|Invoke route handler / Server Action| N
    N -->|Action result / JSON / redirect| V
    V -->|Response| B
    B -.->|Possible local state: memory, localStorage, cookies — VERIFY| L[Browser storage]
    N -.->|External services or persistence — identify actual services| X[External service(s), if any]
```

## Future architecture — possible Lab 6 Supabase database

```mermaid
flowchart LR
    U[Visitor] -->|HTTPS page request| B[Browser: Next.js UI]
    B -->|Page or asset request| V[Vercel deployment / CDN]
    V -->|HTML, JavaScript, CSS, assets| B
    B -->|User action| V
    V -->|Invoke trusted server route / Server Action| N[Next.js server code / serverless functions]
    N -->|Validated query using server-held credentials| S[Supabase: PostgreSQL + API]
    S -->|Rows / query result| N
    N -->|JSON, rendered page, or action result| V
    V -->|Response and updated UI data| B
    B -.->|Optional non-sensitive UI/session state only| L[Browser storage]
```

Before using the future design, decide whether the browser talks directly to Supabase under Row Level Security or only through trusted Next.js server code. Never expose a Supabase service-role key in browser code. Update the diagram with the actual auth, policy, and data paths implemented in Lab 6.
