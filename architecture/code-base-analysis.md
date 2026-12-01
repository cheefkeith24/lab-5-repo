# Code-base analysis (fill in after adding `app/`)

> **Template, not a completed repository audit:** `app/` was not present when this file was scaffolded. The details below describe a typical Next.js app deployed on Vercel; verify every item against the actual project after copying `app/` into this repository. Do not treat the example directory names or line-count placeholder as measured facts.

## Directory inventory

| Directory | Typical purpose in a Next.js project | Verify in my `app/` |
|---|---|---|
| `app/` | App Router pages, layouts, loading/error UI, and route handlers (if the project uses the App Router). | [List actual contents and purposes.] |
| `pages/` | Pages Router routes and API routes, if the project uses the older Pages Router. | [May not exist; verify.] |
| `components/` | Reusable browser UI components. | [List actual components.] |
| `public/` | Static files such as images, icons, and fonts served by the site. | [List actual assets.] |
| `styles/` or `app/*.css` | CSS and styling. | [Locate actual styles.] |
| `lib/` or `utils/` | Shared helpers and service/database clients. | [Identify what runs where.] |
| `node_modules/` | Installed third-party packages; generated locally and excluded from the source line count. | Exclude from count. |

Add every other directory found, including its purpose. Next.js projects vary; only include directories that exist in the actual repository.

## Browser, server, and configuration files

- **Browser:** files that produce interactive UI or are marked with the Next.js `"use client"` directive. These can be inspected and changed by users; never put secrets or trusted validation only in browser code. [Replace with exact paths and roles.]
- **Server:** Server Components, Server Actions, route handlers, and other server-only modules execute on the server or in serverless functions. [Replace with exact paths and explain the actual request path.]
- **Configuration:** typically `package.json`, lockfile, `next.config.*`, `tsconfig.json`/`jsconfig.json`, lint/config files, and Vercel project settings. [List only files actually present and explain them.]
- **Static assets:** typically files under `public/`. [List relevant actual files.]

For each file, note its exact path and classify it as browser, server, configuration, or asset. Some shared modules may be imported into either environment; verify their import paths and directives before classifying them.

## Total lines of code

**Measured total:** [fill in after `app/` is present] lines.

Suggested repository-root command (counts tracked-like source files under `app/`, skips dependencies/build output, and includes blank/comment lines; adjust extensions if needed):

```sh
find app -type f \
  ! -path '*/node_modules/*' ! -path '*/.next/*' \
  \( -name '*.js' -o -name '*.jsx' -o -name '*.ts' -o -name '*.tsx' -o -name '*.css' -o -name '*.json' \) \
  -print0 | xargs -0 wc -l
```

Record the final `total` and state which file types were counted. This command counts lines, not only executable statements; it excludes `node_modules` and `.next`.
