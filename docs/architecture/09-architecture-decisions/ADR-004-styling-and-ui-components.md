# ADR-004: Styling and UI Components

- **Status:** Accepted
- **Date:** 2026-12-01
- **Decision:** Tailwind CSS with daisyUI for the look and Base UI for interactive components, mainly because it is the
  stack that the team uses and has the most experience in setting up and using.

**Table of Contents**

- [Decision](#decision)
- [Context](#context)
- [Decision Drivers](#decision-drivers)
- [Considered Options](#considered-options)
    - [Option 1: Tailwind CSS, daisyUI and Base UI](#option-1-tailwind-css-daisyui-and-base-ui)
    - [Option 2: A Complete Component Library](#option-2-a-complete-component-library)
- [Consequences](#consequences)
- [Guidelines](#guidelines)
- [References](#references)

## Decision

We will style the application with **Tailwind CSS 4 and daisyUI 5**, and we will build interactive components with
**Base UI 1** (`@base-ui/react`).

This includes, but is not limited to:

- The design tokens: colours, spacing, typography and the one theme of the application.
- Static components such as buttons, cards, badges, alerts, tables and form inputs (daisyUI classes).
- Interactive components such as dialogs, popovers, menus, selects, comboboxes, tabs and tooltips (Base UI with
  Tailwind and daisyUI classes).
- The print view of formulas and of the supplementary feed.

## Context

The design of the Rationenplaner may be independent of the FiBL design, and Tegonal leads the design without a prior
approval by FiBL (BDR 1 and 2). The application has one style only, without a dark mode, and targets desktop browsers
(section 3.4).

The user interface needs several interactive components, for example the dialog «Rezept zubereiten» and the searchable
component lists. These components need correct focus handling and keyboard control to
be usable, even though formal accessibility compliance is out of scope (section 3.4).

The team builds its web applications with Tailwind CSS, daisyUI and Base UI, and has the most experience in setting
them up and using them. A complete component library was the only real alternative.

## Decision Drivers

The decision is based on the following considerations:

- **Familiarity:** The team uses this stack and has the most experience in setting it up and using it. This is the
  main driver.
- **Design control:** The team must be free to shape the look without fighting a predefined design language.
- **Low effort:** Ready-made styles and behaviour must reduce the work on standard components (OC-01).
- **Correct behaviour:** Dialogs, menus and selects must handle focus and keyboard input correctly.
- **Bundle size:** Only the styles and components in use should reach the browser.
- **Maintainability:** The styling approach should be consistent and easy to read for new contributors.

## Considered Options

### Option 1: Tailwind CSS, daisyUI and Base UI

Tailwind CSS provides utility classes. daisyUI adds component classes and a theme on top of Tailwind. Base UI provides
unstyled interactive components with focus and keyboard handling, which we style with Tailwind and daisyUI.

**Advantages:**

- The team uses this stack and knows how to set it up and use it.
- Base UI is unstyled, and daisyUI themes set the colours and other design tokens, so the look is ours.
- daisyUI provides component classes for standard components such as buttons, cards and inputs.
- Base UI handles focus, keyboard control and ARIA state for complex components.
- Tailwind generates only the classes in use.

**Disadvantages:**

- Three libraries to learn instead of one.
- daisyUI also offers interactive components (`modal`, `dropdown`, `collapse`). Their behaviour comes from native HTML
  elements or CSS focus states and differs per variant => we use Base UI for every interactive component.
- Long class lists in the markup => we group variants with class-variance-authority and tailwind-merge.

### Option 2: A Complete Component Library

Use one library that provides styled components and behaviour, for example MUI or Mantine.

**Advantages:**

- One library for the look and the behaviour.
- A large set of ready components, including date pickers (MUI X, `@mantine/dates`) and, for MUI, a data grid (MUI X).

**Disadvantages:**

- The library's design language shows through unless the theme overrides it.
- MUI styles its components with Emotion (CSS-in-JS) by default.
- The team has less experience with these libraries.

## Consequences

### Positive

- The application gets its own look, as BDR 1 and 2 allow.
- Standard components use daisyUI classes, and Base UI handles the focus and keyboard control of complex components.
- The CSS bundle contains only the classes in use.

### Negative

- Contributors must know when to use a daisyUI class and when to use a Base UI component.
- daisyUI and Tailwind CSS release major versions with breaking changes in class names => each upgrade needs a check of
  the markup.

### Neutral

- The application has one theme. A dark mode is out of scope, but daisyUI themes allow it later.
- Formal accessibility compliance stays out of scope. Base UI handles focus, keyboard control and ARIA state; focus
  styles, colour contrast and labels stay with the application.

## Guidelines

The following guidelines apply to new contributions and ongoing development:

1. Use daisyUI classes for static components: buttons, cards, badges, alerts, tables, form inputs and layout.
2. Use Base UI for every interactive component: dialogs, popovers, menus, selects, comboboxes, tabs, accordions,
   tooltips and switches.
3. Never use the interactive daisyUI components (`modal`, `dropdown`, `collapse`) in the application. Use Base UI.
4. Build component variants with class-variance-authority and merge classes with tailwind-merge.
5. Define colours and spacing as theme tokens. Do not write raw colour values in components.
6. Use the daisyUI 5 form classes (`fieldset`, `label`, `input`); the daisyUI 4 classes such as `form-control` no
   longer exist.

## References

- [Tailwind CSS](https://tailwindcss.com/docs)
- [daisyUI](https://daisyui.com/docs/intro/)
- [Base UI](https://base-ui.com/react/overview/quick-start)
- [Business decision records](../../requirements/business-decision-records.md), decisions 1 and 2
- [ADR-003: UI Framework, Routing and Build](./ADR-003-ui-framework-routing-and-build.md)
