# Tokioshy — Portfolio

A compact, monochrome personal space built with **React**, **Vite**, **TypeScript**, **Framer Motion**, and **Lucide React**.

## Features

- Full-viewport, single-screen layout (`100dvh`) with subtle film-grain overlay
- Interactive section switching (`HOME`, `ABOUT`, `INTERESTS`, `PROJECTS`, `NOW`) with smooth Framer Motion transitions and animated sidebar indicator
- Command palette modal (`⌘K` / `Ctrl+K`) with quick number-key navigation (`0`–`4`) and `Esc` to close/reset
- Animated orbital visual centerpiece (`FIG. 001`), live local clock, and one-click email copy (`tokioshy@pm.me`)
- Responsive layout for desktop, tablet, and mobile

## Project structure

```text
.
├── index.html                  # Entry HTML: metadata, favicon, root mount
├── public/
│   ├── favicon.svg
│   ├── google5ecfd878f3b7470c.html
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── main.tsx                # React entry point
│   ├── App.tsx                 # Root state, keyboard shortcuts, and layout shell
│   ├── index.css               # Fonts, theme tokens, layout, and responsive styles
│   ├── data/
│   │   └── portfolio.tsx       # Sections, copy, interests, projects, and contact info
│   └── components/
│       ├── Topbar.tsx          # Brand mark, status indicator, command trigger
│       ├── Sidebar.tsx         # Section navigation and social links
│       ├── MainContent.tsx     # Animated section view and content footer
│       ├── RightPanel.tsx      # Orbital visual, live clock, and copy-email button
│       ├── Footer.tsx          # Bottom bar
│       └── CommandModal.tsx    # Quick-navigation command modal
├── vite.config.ts
├── tsconfig.json
├── vercel.json                 # Build settings for Vercel
└── package.json
```

## Customizing

| What                            | Where                        |
| ------------------------------- | ---------------------------- |
| Sections, copy, projects, email | `src/data/portfolio.tsx`     |
| Social links                    | `src/components/Sidebar.tsx` |
| Styles, fonts, responsive rules | `src/index.css`              |
| Page title & meta tags          | `index.html`                 |

## Run locally

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Other commands:

- `npm run build` — type-check (`tsc --noEmit`), then create the production build in `dist/`
- `npm run preview` — serve the production build locally
- `npm run typecheck` — run the TypeScript check only

## Deploy

`vercel.json` configures the Vite framework, `npm run build` command, and `dist` output directory.
