# Data flow (fill in after adding `app/`)

> **Template for a typical Next.js-on-Vercel app:** `app/` was absent when scaffolded. The steps below are a framework-oriented checklist, not claims about the specific app. Replace every bracketed instruction with observed file/function names and confirm whether the project uses App Router, Pages Router, client-side fetching, Server Actions, or another pattern.

## First page load

1. The visitor opens the deployed Vercel URL. Their browser makes an HTTPS request for the page. [Record the actual URL and entry route.]
2. Vercel routes the request to the Next.js deployment. Depending on the page, Next.js may return statically generated HTML, render on the server/serverless runtime, or serve a mix. [Identify the actual rendering mode and relevant route/layout files.]
3. The browser receives HTML, CSS, JavaScript, and static assets, then displays the page. [Name the actual files and any hydration/client entry points.]
4. If the page loads data, identify whether it comes from server code, an API route, a Server Component, or a browser `fetch`; record the exact function and request/response. [Fill in based on the code.]

## Main user action: click to save and back

1. The user clicks [actual control]. The handler is [exact file path and function/component].
2. The handler [describe validation and data preparation] and calls [Server Action / route handler / API endpoint / external service; include method and URL where applicable].
3. Server-side code in [exact file and function] validates the request and performs [actual operation]. If a database or service is involved, name it and the exact operation. If it is not, say where the data is kept instead.
4. The server responds with [payload/status or redirect]. The browser code [exact function] updates the UI, revalidates/refetches, or navigates. Record how success and errors are shown.

## Storage and browser clearing

- **Current storage location:** [Identify each actual store: in-memory state, localStorage/sessionStorage, cookies, database, external API, or other persistence.]
- **If browser storage is cleared:** [Explain exactly what local-only state/preferences/session information is lost.]
- **What remains:** Data stored in a remote database or service normally remains after clearing browser storage, though the user may lose local session state and need to sign in again. Confirm this against the real app; do not assume there is a remote database.

## Investigation checklist

Search `app/` and related directories for form event handlers, `onClick`, `fetch`, Server Actions, route handlers (`route.*`), storage APIs (`localStorage`, `sessionStorage`, cookies), and database/service clients. Replace generic labels above with actual paths, function names, and observed data.
