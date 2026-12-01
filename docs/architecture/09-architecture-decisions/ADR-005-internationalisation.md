# ADR-005: Internationalisation

- **Status:** Accepted
- **Date:** 2026-12-01
- **Decision:** i18next with react-i18next for all user-facing text, mainly because it is the stack that the team uses
  and has the most experience in setting up and using.

**Table of Contents**

- [Decision](#decision)
- [Context](#context)
- [Decision Drivers](#decision-drivers)
- [Considered Options](#considered-options)
    - [Option 1: i18next with react-i18next](#option-1-i18next-with-react-i18next)
    - [Option 2: FormatJS with react-intl](#option-2-formatjs-with-react-intl)
- [Consequences](#consequences)
- [Guidelines](#guidelines)
- [References](#references)

## Decision

We will translate the user interface with **i18next and react-i18next**.

This includes, but is not limited to:

- All user-facing text: labels, messages, warnings, errors and help texts.
- The translation resources per language and per feature (namespaces).
- The language switch on the start page.
- The plural forms and the text with embedded values.

Numbers, dates, times, prices and units always use the de-CH format, independent of the interface language (BDR 3,
section 8.8). This ADR does not cover their formatting.

## Context

The application supports German and English. French and Italian translations are out of scope (section 3.4). Adding a
language should mainly mean adding translation resources, without a change to the domain logic or the calculations
(section 8.8).

The texts of the first version will probably come from machine translation (DeepL). The translation resources must
therefore be plain files that a translation tool can read and write.

The team translates its web applications with i18next and react-i18next, and has the most experience in setting them up
and using them. FormatJS was the only real alternative.

## Decision Drivers

The decision is based on the following considerations:

- **Familiarity:** The team uses this stack and has the most experience in setting it up and using it. This is the
  main driver.
- **New languages without code changes:** A new language must only need new resource files.
- **Tool support:** The keys must be extractable from the code, so that no text is missed.
- **Plain resources:** Translation files must work with machine translation tools.
- **Load on demand:** Only the texts of the active language and the active feature should load.
- **Integration:** The library must work with React and React Router (ADR-003).

## Considered Options

### Option 1: i18next with react-i18next

i18next manages the translation resources. react-i18next connects it to React with the `useTranslation` hook and the
`Trans` component.

**Advantages:**

- The team uses this stack and knows how to set it up and use it.
- Translations are plain JSON files per language and namespace.
- Namespaces split the texts per feature. With a backend plugin, they load on demand.
- Plurals, interpolation and context variants are built in.
- The official i18next-cli extracts the keys from the code and updates the resource files.
- Well documented and actively maintained.

**Disadvantages:**

- Keys in code are less readable than the text itself => every `t()` call carries the English default text.
- Keys built at runtime cannot be extracted => we allow static keys only.

### Option 2: FormatJS with react-intl

react-intl uses ICU message syntax and the formatting functions of the browser.

**Advantages:**

- The ICU message syntax is widely used (ICU, Java, PHP) and handles plurals and selections in one message.
- Strong support for number and date formatting per locale.

**Disadvantages:**

- The locale formatting is of little use, because all formats stay de-CH.
- Loading messages per feature needs more own code than i18next namespaces.
- The team has less experience with it.

## Consequences

### Positive

- A new language needs only new JSON files.
- Each feature loads only its own texts.
- The extraction keeps the resource files complete.

### Negative

- Contributors must add each new text through `t()` with a static key and a default text.

### Neutral

- The interface language does not affect the calculations or the stored data.
- Number and date formats stay de-CH for all languages.

## Guidelines

The following guidelines apply to new contributions and ongoing development:

1. Write every user-facing text through `t()` or `Trans`. Never write display text directly in a component.
2. Use static keys only, and give every `t()` call the English default text.
3. Split the keys into one namespace per feature, and use one namespace per `useTranslation()` call.
4. Run the key extraction after every new `t()` call.
5. Format numbers, dates and units with the shared de-CH formatter, never with the interface language.
6. Keep identifiers and stored values in English (ADR-001). Translate only at the presentation layer.

## References

- [i18next](https://www.i18next.com/)
- [react-i18next](https://react.i18next.com/)
- [Business decision records](../../requirements/business-decision-records.md), decision 3
- [ADR-001: Language Convention for the Codebase](./ADR-001-language-convention.md)
- [ADR-003: UI Framework, Routing and Build](./ADR-003-ui-framework-routing-and-build.md)
