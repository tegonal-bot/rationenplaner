# ADR-006: Forms and Validation

- **Status:** Accepted
- **Date:** 2026-12-01
- **Decision:** Conform for forms and zod for all input validation, mainly because it is the stack that the team uses
  and has the most experience in setting up and using.

**Table of Contents**

- [Decision](#decision)
- [Context](#context)
- [Decision Drivers](#decision-drivers)
- [Considered Options](#considered-options)
    - [Option 1: Conform with zod](#option-1-conform-with-zod)
    - [Option 2: react-hook-form with zod](#option-2-react-hook-form-with-zod)
- [Consequences](#consequences)
- [Guidelines](#guidelines)
- [References](#references)

## Decision

We will build forms with **Conform** (`@conform-to/react`) and validate input with **zod 4** schemas through
`@conform-to/zod`.

This includes, but is not limited to:

- The forms for formulas, own components, lab analyses, prices and settings.
- The validation of user input before it reaches the application logic or the calculation engine.
- The validation of data read from browser storage (ADR-007) and from import files.
- The TypeScript types of validated data, derived from the zod schemas.

Domain validation, for example nutritional minimum and maximum checks, stays in the Domain component in WebAssembly
(sections 5 and 8.6).

## Context

The application has many numeric inputs: amounts in kg, prices, live weights, nutrient values and target totals. A
wrong value must not produce a misleading result (section 8.6). Data from browser storage and from import files is
user-modifiable and counts as untrusted input, so it needs the same checks as form input.

React Router submits a mutation through `<Form>` and a `clientAction` (ADR-003). The action receives the form data as
`FormData`, where every value is a string or a file. Some forms also change their fields with the input, for example
the lab analysis with «nur Trockensubstanz» or five crude nutrients.

The team builds the forms of its web applications with Conform and zod, and has the most experience in setting them
up and using them. react-hook-form was the only real alternative.

## Decision Drivers

The decision is based on the following considerations:

- **Familiarity:** The team uses Conform with zod and has the most experience in setting it up and using it. This is
  the main driver.
- **Fit with React Router actions:** The form library must work with `<Form>` and `clientAction` without extra glue.
- **One validation for all inputs:** Form input, stored data and imported files must pass the same rules.
- **Type conversion:** The strings from `FormData` must become numbers and dates according to the schema.
- **Type safety:** The validated data must have exact TypeScript types without duplicate type definitions.
- **Clear messages:** Validation errors must map to translated, understandable messages (ADR-005).

## Considered Options

### Option 1: Conform with zod

Conform validates the `FormData` of a normal form submit with a zod schema. The same schema runs in the browser for
immediate feedback and in the `clientAction` before the data is used.

**Advantages:**

- Works directly with React Router `<Form>`, `clientAction` and `useFetcher`.
- `parseWithZod` converts the strings from `FormData` into numbers and dates according to the schema.
- One zod schema validates form input, stored records and import files.
- `z.infer` derives the TypeScript types from the schema, so no type is written twice.
- Field lists (for example the components of a formula) are built in.
- The team uses the library and knows how to set it up and use it.

**Disadvantages:**

- Conform has a stable API and a newer, experimental `future` API. Its official React Router example uses the `future`
  API => we use the stable API, as documented in its Remix guide, until the `future` API is stable.
- Its server validation and progressive enhancement bring no benefit, because the application has no server.

### Option 2: react-hook-form with zod

react-hook-form manages the form state with uncontrolled inputs. zod defines the schemas, and a resolver connects them.

**Advantages:**

- Far more npm downloads than Conform, and many examples in its documentation.
- Uncontrolled inputs keep large forms fast.
- The same zod schemas can validate stored data and imports.

**Disadvantages:**

- The form state lives in the hook, not in the `<Form>` submit. A React Router action needs extra glue.
- Each numeric or date input needs `valueAsNumber` or `valueAsDate` in `register`, or `z.coerce` in the schema.
- The team has less experience with it than with Conform.

## Consequences

### Positive

- Forms follow the React Router pattern of `<Form>` and `clientAction`, so data loading revalidates after a save.
- One set of schemas defines what valid data is, in the form, in storage and in an import.
- Types and validation rules cannot drift apart, because the types come from the schemas.

### Negative

- Contributors who know only react-hook-form must learn Conform.
- A change to a stored data shape needs a change to its schema. Old stored data then fails the validation, because
  data migration is out of scope (section 3.4).

### Neutral

- Domain rules stay in the Domain component in WebAssembly. zod checks only the shape, the type and the range of input.

## Guidelines

The following guidelines apply to new contributions and ongoing development:

1. Define one zod schema per form and per stored record type. Derive the TypeScript types with `z.infer`.
2. Import `parseWithZod` from `@conform-to/zod/v4`, because the project uses zod 4.
3. Validate the form data with `parseWithZod` in the `clientAction`, and return `submission.reply()`. Pass the action
   data to `useForm` as `lastResult`.
4. Use the same schema in `useForm` for the validation in the browser.
5. Validate every record read from browser storage and every import file with its zod schema before use.
6. Build each form schema with a factory that takes `t`. Write each message as `t('key', 'English default')` with a
   static key, as ADR-005 requires.
7. Keep domain rules out of the zod schemas. The Domain component in WebAssembly checks them.

## References

- [Conform](https://conform.guide/)
- [Conform: parseWithZod](https://conform.guide/api/zod/parseWithZod)
- [zod](https://zod.dev/)
- [ADR-003: UI Framework, Routing and Build](./ADR-003-ui-framework-routing-and-build.md)
- [ADR-005: Internationalisation](./ADR-005-internationalisation.md)
- [ADR-007: Client-Side Storage](./ADR-007-client-side-storage.md)
