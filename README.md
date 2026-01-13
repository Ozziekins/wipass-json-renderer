# WiPass JSON Frontend Test – Dynamic Page Renderer

This project is a small **Next.js single-page application** that renders its UI dynamically from a JSON layout definition returned by a mocked API.

The key requirement of the assignment is met: **when the JSON changes (order, text, colors, children, etc.), the UI updates automatically without any manual UI rewiring**.

---

## Tech Stack

* **Next.js** (App Router)
* **React**
* **TypeScript**
* **Tailwind CSS** for styling
* **Mocked API route** using Next.js (`GET /api/layout`)

No backend or database is required.

---

## How to Run the Project

```bash
npm install
npm run dev
```

Then open:

```
http://localhost:3000
```

---

## High-Level Architecture

The app is built around a **generic JSON renderer + registry pattern**.

### Renderer Flow

1. The app fetches a JSON payload from `/api/layout` (mocked).
2. Rendering starts from the `root` node in the JSON.
3. Each node is rendered by:

   * Reading its `type`
   * Resolving the corresponding React component from a registry
   * Passing the node `data` as props
4. Nodes of type `Layout` recursively render their `children` **in the exact order defined in the JSON**.

This ensures the UI structure is **entirely driven by data**, not hardcoded JSX.

---

## Registry Pattern

A single registry maps JSON block types to React components:

```ts
type -> Component
```

This registry is in:

```
src/renderer/registryImpl.ts
```

Benefits:

* No switch statements or conditional rendering logic
* Easy to add new block types
* Clean separation between renderer logic and UI components

---

## Component Boundaries

The codebase is split into clear responsibilities:

### Renderer Layer (`src/renderer`)

* Traverses the JSON tree
* Resolves nodes by ID
* Applies global CSS variables
* Delegates rendering to block components

### Block Components (`src/blocks`)

* Stateless UI components
* Render purely from the provided `data` object
* No knowledge of layout structure or siblings

### API / Mock Layer (`app/api/layout`)

* Returns mocked JSON layout definitions
* Supports switching between multiple layout variants

---

## Proving That JSON Changes Update the UI

Two mocked layout variants are included:

```
src/mocks/layout.a.json
src/mocks/layout.b.json
```

In the UI, a **"Toggle JSON (A/B)"** button switches between these two API responses.

This shows that:

* Changing block order
* Changing text
* Changing colors
* Adding/removing blocks

…automatically updates the rendered UI **without touching any React code**.

You can also manually edit one of the JSON files and refresh the page to see the changes reflected immediately!

---

## Styling Approach

* Global styles and CSS variables are applied from `root.data.cssVars`
* Block-level styles (colors, padding, alignment) are applied directly from JSON
* Tailwind is used for layout, spacing, and sensible defaults

The design is **minimal, clean, and mobile-friendly**, and tries to match the provided reference UI.

---

## Intentional Scope Decisions

To keep the solution focused and readable, the following were **intentionally not implemented**:

* CMS or editor UI for modifying JSON
* Authentication or user accounts
* Complex filter logic inside the Streaming block
* The optional `register` layout (not required for rendering)
* Pixel-perfect matching of the reference screenshot

The focus is on **architecture, clarity, and correctness**, not feature completeness.

---

## Summary

This project demonstrates:

* A clean, data-driven frontend architecture
* A reusable renderer + registry pattern
* Clear separation of concerns
* Easy extensibility for future block types

The solution is intentionally simple, and easy to reason about, while fully satisfying the technical requirements.  
