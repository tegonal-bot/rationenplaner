# ADR-003: UI Framework, Routing and Build

- **Status:** Accepted
- **Date:** 2026-12-01
- **Decision:** React with React Router in SPA mode, built with Vite and written in TypeScript, mainly because it is
  the stack that the team uses and has the most experience in setting up and using.

**Table of Contents**

- [Decision](#decision)
- [Context](#context)
- [Decision Drivers](#decision-drivers)
- [Considered Options](#considered-options)
    - [Option 1: React with React Router in SPA Mode](#option-1-react-with-react-router-in-spa-mode)
    - [Option 2: Kotlin for the User Interface](#option-2-kotlin-for-the-user-interface)
- [Consequences](#consequences)
- [Guidelines](#guidelines)
- [References](#references)

## Decision

We will build the user interface with **React 19 and React Router 8 in framework mode with SPA mode (`ssr: false`)**.
**Vite 8** builds the application, and the source code is **TypeScript**.

This includes, but is not limited to:

- The component model and the state handling of the user interface.
- The routes, the navigation and the loading of data per route (`clientLoader`, `clientAction`).
- The build into static files for GitHub Pages.
- The development server and the hot reload.
- The type checks across the application, including the types of the Kotlin/Wasm facade.

The calculation engine stays in Kotlin compiled to WebAssembly. This ADR covers only the user interface and the
application logic in TypeScript.

## Context

The Rationenplaner is a static web application without a backend (TC-01, TC-03). GitHub Pages hosts the files, and
everything runs in the browser. The application has several screens: formulas, components, own components, optimisation
and supplementary feed. Users switch between them and open several formulas in browser tabs (BDR 8), so each screen
needs its own URL.

The user interface needs accessible interactive components, translations and form handling. These come from libraries,
so the choice of the framework also decides which libraries are available (see ADR-004, ADR-005 and ADR-006).

The team builds its web applications with this stack and has the most experience in setting it up and using it. The
calculation engine is in Kotlin, so a user interface in Kotlin was the only real alternative.

## Decision Drivers

The decision is based on the following considerations:

- **Familiarity:** The team uses this stack and has the most experience in setting it up and using it. This is the
  main driver.
- **Static output:** The build must produce plain files for GitHub Pages, without a server at runtime.
- **Ecosystem:** Stable libraries for components, translations and forms must exist for the framework.
- **Type safety:** Routes, data and the calls into the calculation engine should be checked at build time.
- **Budget:** The choice must not add infrastructure or a learning curve that the budget cannot carry (OC-01).
- **Separation of concerns:** The user interface must stay independent of the calculation engine (section 8.1).

## Considered Options

### Option 1: React with React Router in SPA Mode

React renders the user interface. React Router in framework mode with `ssr: false` builds one `index.html` and the
JavaScript bundles. Vite runs the build and the development server.

**Advantages:**

- The team uses this stack and knows how to set it up, build it and run it.
- SPA mode produces static files and needs no server.
- Route modules give each screen a URL, its own data loading and its own error boundary.
- Base UI, react-i18next and Conform provide React integrations.
- Typed routes and typed loader data catch errors at build time.

**Disadvantages:**

- A static host must serve `index.html` for every URL. GitHub Pages serves `404.html` for a missing path => the build
  copies `index.html` to `404.html`, so that a deep link loads the application.
- Framework mode adds conventions (route modules, `clientLoader`) that contributors must learn.

### Option 2: Kotlin for the User Interface

Write the user interface in Kotlin as well, for example with Compose Multiplatform for the web, next to the Kotlin
calculation engine.

**Advantages:**

- One language for the user interface and the calculation engine.
- No translation layer between TypeScript and Kotlin models.

**Disadvantages:**

- Compose for the web draws the user interface on a canvas, not as HTML elements.
- Compose Multiplatform for the web and Kotlin/Wasm are in Beta.
- The team has no experience with Kotlin for the web.

## Consequences

### Positive

- The application deploys as static files to GitHub Pages, without operational costs (OC-02).
- Each screen has a URL, so users can bookmark a screen and open formulas in several tabs.
- The libraries in ADR-004 to ADR-006 provide React integrations (Base UI, react-i18next, `@conform-to/react`).
- TypeScript checks the routes, the forms and the facade of the calculation engine at build time.

### Negative

- Two languages remain in the project: TypeScript for the user interface and Kotlin for the calculations.
- A deep link on GitHub Pages returns the HTTP status 404, although the page loads correctly.
- Each major version of React Router needs a planned migration.

### Neutral

- A later move to server rendering is possible with the same framework, but it is not planned.
- The local download of the application (section 3.4) still needs a local server (section 3.4).

## Guidelines

The following guidelines apply to new contributions and ongoing development:

1. Keep `ssr: false` in the React Router config. Do not add a `prerender` config without a new ADR.
2. Load route data in `clientLoader` and write data in `clientAction`. Only the root route has a build-time `loader`.
3. Import from `react-router` and `@react-router/*` only. `react-router-dom` does not exist in version 8.
4. Copy `index.html` to `404.html` in the build for GitHub Pages.
5. Call the calculation engine only through the `JsAdapter` facade (section 8.5), never from a component.
6. Keep `yarn check` (lint, format, type check) green before every commit.

## References

- [React](https://react.dev/)
- [React Router: Single Page App (SPA)](https://reactrouter.com/how-to/spa)
- [Vite](https://vite.dev/)
- [GitHub Pages: custom 404 page](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)
- [ADR-001: Language Convention for the Codebase](./ADR-001-language-convention.md)
- [ADR-004: Styling and UI Components](./ADR-004-styling-and-ui-components.md)
- [ADR-005: Internationalisation](./ADR-005-internationalisation.md)
- [ADR-006: Forms and Validation](./ADR-006-forms-and-validation.md)
- [ADR-007: Client-Side Storage](./ADR-007-client-side-storage.md)
