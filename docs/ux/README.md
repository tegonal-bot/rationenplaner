# UX flows

The UX flows of the Rationenplaner are Mermaid diagrams. A small Vite and TypeScript app shows them as one page
with tabs. The build writes one `dist/index.html` file of about 25 KB. The page loads Mermaid from the jsDelivr CDN
at the version that `package.json` pins, so it needs a network connection. Git ignores `dist/`, so run `yarn build`
to get the page.

## Requirements

- Node.js 24
- Yarn 4 (`corepack enable` activates the version that `package.json` names)

`./install.sh` checks these requirements and installs the dependencies. `--clean` and `--nuke` reinstall from
scratch; `./install.sh --help` explains them.

## Scripts

| Command          | Purpose                                                                               |
| ---------------- | ------------------------------------------------------------------------------------- |
| `yarn install`   | Installs the dependencies                                                             |
| `yarn dev`       | Starts the dev server and opens the page. A change to a content file reloads the page |
| `yarn build`     | Type-checks and writes `dist/index.html`                                              |
| `yarn preview`   | Opens the built page in the browser                                                   |
| `yarn start`     | Builds, then opens the built page                                                     |
| `yarn check`     | Type-checks, lints with autofix (ESLint with unicorn) and formats (Prettier)          |
| `yarn lint`      | Lints without fixes                                                                   |
| `yarn prettier`  | Formats all files except `content/`                                                   |
| `yarn typecheck` | Type-checks only                                                                      |
| `yarn up`        | Updates the dependencies interactively                                                |

## Change a flow

1. Run `yarn dev`.
2. Edit a diagram in `content/diagrams/*.mmd`.
3. Run `yarn check`.
4. Commit the content files.

The special comments in the diagrams (`%% title:`, `%% gruppentitel:`) are described in
[diagram-syntax.md](diagram-syntax.md).

## Structure

| Path              | Content                                                     |
| ----------------- | ----------------------------------------------------------- |
| `content/`        | The flows, in German                                        |
| `src/`            | The viewer: content loader, Mermaid rendering, legend, tabs |
| `dist/index.html` | The built page. Git ignores it                              |

## Related documents

- [Business decision records](../requirements/business-decision-records.md): the numbered decisions that
  the flows refer to. Decisions 18 and 19 are [obsolete](../requirements/obsolete-bdrs.md).
- [Architecture documentation](../architecture/architecture.md), with the
  [glossary](../architecture/12-glossary/glossary.md).
