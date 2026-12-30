# Project memory

## Product intent & audience

- Frontend-only app browsing the JSONPlaceholder API with two screens: Users (`/users`) and Posts (`/posts`).
- Emphasis on clean architecture, strict typing, and accessibility; audience includes developers evaluating the codebase as a reference implementation.

## Brand personality & voice

- Clean, friendly, professional UI copy; user-facing messages are plain-language (e.g., "nothing found", clear error text with a working Retry action).

## Visual design & UX direction

- Single shared top navigation bar with active-screen highlighting.
- Logical CSS properties (ms-, me-, ps-, pe-) throughout so layouts mirror automatically on direction change — never hardcode left/right spacing.
- State handling is a first-class UI pattern: spinner while loading, friendly empty message, red error panel with Retry button — shared components reused by both screens.
- Accessibility bar: skip-to-content link, visible focus rings on all interactive elements, semantic landmarks, tabIndex management, screen-reader labels.
- Implementations use lucide-react icons; no extra UI-theme packages unless requested.

## Decisions, constraints & rationale

- Framework: Vite + React + TypeScript + Tailwind CSS.
- All HTTP logic centralized in `src/services/apiClient.ts` with a 15s timeout and clear error messages; API response shapes strictly typed in `src/types/api.types.ts`.
- Data fetching via a shared hook; shared state-handling UI components to avoid duplication between screens.
- i18n via a language context; Arabic (RTL) / English (LTR) toggled dynamically on `dir`; translation string types widened (not `as const`) to avoid literal-type conflicts between languages.
- README.md documents features, structure, direction toggle, and run instructions.

## Open questions & assumptions

- Assume no persistence or auth is needed; all data is read-only from JSONPlaceholder.
- Assume only two routes; navigation/search/filter features may be added later.
- Retry strategy is manual (user-triggered); no automatic refetch assumed.