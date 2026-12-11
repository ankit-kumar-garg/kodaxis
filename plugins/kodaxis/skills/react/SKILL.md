---
name: react
description: React + TypeScript conventions and testing practices (Vitest/Jest, React Testing Library, MSW, Playwright). Use when designing, writing, testing or reviewing React code.
---

# React conventions

Always prefer the conventions already in the repo. These are the defaults when there are none.

## Code
- TypeScript, `strict` mode. Type props explicitly; no `any` (use `unknown` + narrowing).
- Function components only (no class components). One component per file; file name = component name.
- Keep components small: split when a component does data-fetching AND complex rendering.
- State: local `useState` first; lift up when shared; use the project's existing global
  store / server-state library (e.g. React Query) rather than adding a new one.
- Effects: only for syncing with outside systems. Always list all dependencies.
  Derived values are computed during render, not stored in state.
- Lists need stable `key`s (ids, not array index).
- API calls live in a separate module (e.g. an `api/orders` module), not inline in components.

## Accessibility & security
- Use semantic elements (`button`, `label`, `nav`); every input has a label; images have `alt`.
- Never use `dangerouslySetInnerHTML` with user content.
- Nothing sensitive in frontend code or build-time variables: everything shipped to the browser is public.

## Testing
- Unit/component: **Vitest** (or Jest if the repo uses it) + **React Testing Library**.
  - Query like a user: `getByRole`, `getByLabelText`, then `getByText`. Avoid test ids unless needed.
  - Interact through Testing Library's `userEvent`, assert visible outcomes, not internal state.
  - Mock HTTP with **MSW** if present, otherwise mock the API module.
- End-to-end: **Playwright** for critical user journeys only.
- Name tests after behaviour: `it('AC2: shows an error when the email is invalid')`.
- Run tests with the commands recorded in the project profile (run-once mode, not watch mode).
