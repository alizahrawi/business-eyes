# Business Eyes

A minimal, responsive one-page website for **Business Eyes**. The amber eye follows the visitor's pointer, while the layout stays focused and readable from small phones to large desktop displays.

## Why this stack

This project uses semantic HTML, modern CSS, and a small dependency-free JavaScript file. For a single interactive page, that keeps the site fast, portable, easy to audit, and free from third-party runtime dependencies.

## Project structure

```text
business-eyes/
├── .github/workflows/quality.yml  # GitHub quality check
├── public/                        # Static image and search-engine files
├── scripts/                       # Dependency-free build and validation tools
├── src/                           # Website source
│   ├── index.html
│   ├── script.js
│   └── styles.css
├── .editorconfig
├── .gitignore
├── package.json
└── vercel.json                    # Vercel build and security headers
```

## Local preview

Requires Node.js 20 or newer.

```bash
npm install
npm run check
npm run preview
```

Open `http://127.0.0.1:4173`.

## Publish through GitHub and Vercel

1. Create an empty GitHub repository named `business-eyes`.
2. From this folder, initialize Git, commit the files, select `main`, add the GitHub remote, and push.
3. In Vercel, choose **Add New → Project**, import the GitHub repository, and keep the configuration detected from `vercel.json`.
4. Deploy the project.
5. In **Project Settings → Domains**, add `bizeyz.xyz` and optionally `www.bizeyz.xyz`.
6. Add the DNS records Vercel shows at the registrar where the domain is managed.
7. Choose the preferred domain and redirect the other version to it.

Every push to `main` triggers both the GitHub quality check and a fresh Vercel production deployment. Pull requests receive their own Vercel preview URL.

## Security notes

- No forms, cookies, analytics, trackers, accounts, database, or collected personal data.
- No third-party runtime packages.
- The LinkedIn link is isolated with `noopener noreferrer`.
- Vercel applies a restrictive Content Security Policy and other browser security headers.
- Motion is disabled automatically for visitors who prefer reduced motion.
