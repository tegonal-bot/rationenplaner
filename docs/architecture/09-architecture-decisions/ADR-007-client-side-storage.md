# ADR-007: Client-Side Storage

- **Status:** Accepted
- **Date:** 2026-12-01
- **Decision:** IndexedDB behind a storage abstraction for all user data, mainly because it stores structured records
  asynchronously with a large quota in all supported browsers.

**Table of Contents**

- [Decision](#decision)
- [Context](#context)
- [Decision Drivers](#decision-drivers)
- [Considered Options](#considered-options)
    - [Option 1: IndexedDB](#option-1-indexeddb)
    - [Option 2: localStorage](#option-2-localstorage)
- [Consequences](#consequences)
- [Guidelines](#guidelines)
- [References](#references)

## Decision

We will store all user data in **IndexedDB**, and the application accesses it **only through a storage abstraction**.

This includes, but is not limited to:

- Formulas, including their creation and change dates and the soft-delete flag.
- Own components and component prices.
- Favourites and application settings, for example the expert view.
- The data that the export writes and the import replaces.

Reference data (the feed component catalogue, pig profiles and feeding recommendations) comes with the application
release and is not stored in IndexedDB (section 8.3).

## Context

All user data stays in the browser (TC-03). There is no backend and no synchronisation; users move their data with the
export and import functions (section 8.3). Persistence must sit behind an abstraction, so that a server-based storage
can replace it later (section 4.1).

The records are structured and must be read and written without blocking the user interface. A version identifier in
each record lets a later version of the application detect old data (section 8.4).

Browsers can delete stored data. Safari deletes all script-writable storage of a site after seven days of Safari use
without interaction on that site. Risk R-01 covers the loss of user data through storage eviction.

## Decision Drivers

The decision is based on the following considerations:

- **Structured records:** Feed Formulas and components are objects with nested lists, read and written by key. This is the
  main driver.
- **Non-blocking access:** Reads and writes must not block the user interface.
- **Browser support:** The storage must work in the latest Firefox, Chrome and Safari (TC-02).
- **Abstraction:** The application logic must not depend on the storage technology (section 8.3).
- **Data safety:** The storage should allow a request for persistent storage, to reduce the eviction risk (R-01).
- **Low effort:** The solution must stay simple for an MVP (OC-01).

## Considered Options

### Option 1: IndexedDB

IndexedDB is the transactional object database of the browser. A small promise wrapper inside the storage adapter makes
the API easier to use.

**Advantages:**

- Stores structured objects without manual serialisation.
- Asynchronous, so it does not block the user interface.
- A large quota per origin: each target browser allows a share of the disk size. Firefox, the smallest, allows 10 % of
  the disk, up to 10 GiB, in best-effort mode.
- Object stores and indexes support lookups by key, for example a formula or a component by its identifier.
- Transactions keep related writes consistent, for example a full import.
- Supported in all target browsers.

**Disadvantages:**

- The native API is verbose and event-based => a small promise wrapper (for example `idb`) inside the storage adapter
  hides it.
- Schema versions of the database need upgrade handlers => we keep one database with few object stores and record
  versions in the data (section 8.4).

### Option 2: localStorage

localStorage is a synchronous key-value store for strings.

**Advantages:**

- The simplest API.
- Supported in all browsers.

**Disadvantages:**

- Synchronous, so large reads and writes block the user interface.
- Strings only. Every record needs JSON serialisation.
- A small quota of 5 MiB per origin.
- No indexes and no transactions.

## Consequences

### Positive

- The storage fits the data: structured records, non-blocking access and enough quota.
- The abstraction keeps the application logic independent of IndexedDB, so a later server storage is possible.
- An import replaces all data in one transaction, so a failed import leaves the old data intact.

### Negative

- Safari can delete the data after seven days of Safari use without interaction on the site. This does not apply to
  an origin with persistent storage => the application requests persistent storage. When the browser does not grant
  it, the application shows a stronger export reminder (R-01).
- Data in IndexedDB is visible only to the same origin, in the browser profile that wrote it. Users must use export
  and import to change device or browser.
- A change to a stored data shape can make old data unreadable, because data migration is out of scope (section 3.4).

### Neutral

- Reference data stays in the application release and is not part of the storage.
- The choice of the wrapper library is an implementation detail of the storage adapter.

## Guidelines

The following guidelines apply to new contributions and ongoing development:

1. Access IndexedDB only through the storage abstraction. Components and routes never call IndexedDB directly.
2. Validate every record read from IndexedDB with its zod schema before use (ADR-006).
3. Store a version identifier with every record, so that a later version can detect old data (section 8.4).
4. Call `navigator.storage.persist()` when the user first saves data. Read `navigator.storage.persisted()` at each
   start. Show the export reminder on first use.
5. When `persisted()` returns `false`, show a stronger export reminder with the date of the last export after each
   change. Base this on the result of `persisted()`, never on the browser name.
6. Write an import in one transaction, and replace the old data only when the whole import is valid.
7. Keep one database for the application, with one object store per record type.

## References

- [MDN: IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [MDN: Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
- [WebKit: Full Third-Party Cookie Blocking and More](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/),
  section «7-Day Cap on All Script-Writeable Storage»
- [idb](https://github.com/jakearchibald/idb)
- [ADR-006: Forms and Validation](./ADR-006-forms-and-validation.md)
