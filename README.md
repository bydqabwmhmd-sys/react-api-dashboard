# JSONPlace Explorer

A clean, accessible frontend application built with **React**, **TypeScript**, and **Tailwind CSS** that browses data from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) fake REST API.

## Features

- **Two screens**
  - `/users` — lists all users with their email, phone, website, city, and company.
  - `/posts` — lists all posts with expandable bodies ("Read more" / "Show less").
- **Shared HTTP layer** — all network calls live in a single service module (`src/services/apiClient.ts`) with request timeouts and normalized error handling. No component talks to `fetch` directly.
- **Strictly typed API responses** — all response shapes are defined in `src/types/api.types.ts` (`JsonPlaceholderUser`, `JsonPlaceholderPost`, `FetchStatus`, per-screen state types).
- **Clear UI states** on both screens:
  - **Loading** — spinner with an accessible live-region label.
  - **Empty** — friendly message when the API returns no rows.
  - **Error** — visible alert describing what failed, plus a **Retry** button that re-runs the request.
- **Dynamic RTL/LTR toggle** — a top navigation button switches the app between English (LTR) and Arabic (RTL). It updates the `dir` attribute on the document root (`dir="rtl"` / `dir="ltr"`), and the entire layout uses **logical CSS properties** (Tailwind's `ms-`, `me-`, `ps-`, `pe-`, `start-`, `text-start`) so spacing, alignment, and positioning flip automatically without any extra CSS.
- **Full keyboard navigation**
  - Skip-to-content link as the first focusable element.
  - Visible focus rings on every interactive element (`focus-visible:ring-*` with offset).
  - Semantic landmarks (`header`, `nav`, `main`) and list markup for screen readers.
  - All controls are native `<button>` / `<a>` elements with `aria-label`, `aria-expanded`, and `role` attributes where appropriate.
- **Responsive layout** — cards reflow from one column on mobile to three columns on large screens.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
npm run typecheck
```

## Project structure

```
src/
├── components/
│   ├── NavBar.tsx        # Top bar: route links + language/direction toggle
│   └── StateViews.tsx    # Loading, Empty, and Error (with retry) views
├── context/
│   └── LanguageContext.tsx  # Language + direction state, exposed via hook
├── hooks/
│   └── useFetch.ts       # Generic data-fetching hook (loading/empty/error/retry)
├── i18n/
│   └── translations.ts   # English + Arabic strings, direction mapping
├── pages/
│   ├── UsersPage.tsx     # /users screen
│   └── PostsPage.tsx     # /posts screen
├── services/
│   └── apiClient.ts      # All HTTP logic for JSONPlaceholder
├── types/
│   └── api.types.ts      # Strictly typed API responses
├── App.tsx               # Layout, routing, dir/lang sync
└── main.tsx              # Entry point with BrowserRouter
```

## How the RTL/LTR toggle works

1. `LanguageContext` holds the current language (`en` | `ar`) and exposes a `toggleLanguage` callback.
2. On every change, an effect writes `document.documentElement.dir` and `document.documentElement.lang`, so the browser's own bidi handling applies globally (including the page's `dir="rtl"` / `dir="ltr"` attribute).
3. All spacing and alignment use Tailwind logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`), which map to CSS logical properties (`margin-inline-start`, `padding-inline-start`, `inset-inline-start`, …). This means the layout mirrors automatically — no duplicated "RTL stylesheet" is needed.
4. Numbers and phone numbers are wrapped in `dir="ltr"` where needed so they stay readable inside RTL text.

## API reference

Data comes from [JSONPlaceholder](https://jsonplaceholder.typicode.com):

| Resource | Endpoint        | Used by   |
| -------- | --------------- | --------- |
| Users    | `/users`        | UsersPage |
| Posts    | `/posts`        | PostsPage |
