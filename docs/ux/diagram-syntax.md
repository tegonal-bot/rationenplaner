# Diagram syntax

Reference for the content files in `docs/ux/content/` and the special comments in the diagrams. The diagram
content and the page labels stay German (ADR-001 permits German for UX flows).

## Files

`diagrams/*.mmd` holds the Mermaid sources, one file per diagram. Each diagram becomes one tab. The first file
(sorted by name) is the overview.

## Special comments in a diagram

| Comment                        | Effect                                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `%% title: <text>`             | Title of the diagram and its tab                                                                                                                             |
| `%% gruppentitel: unten-links` | Puts the subgraph titles at the bottom left instead of the top centre. The bottom-left corner must be free; if not, change the node order in the `.mmd` file |

### Text over several lines

Write a long `title` over several lines. Start each continuation line with `%%` and at least two spaces or tabs.
The viewer joins the lines with one space.

```text
%% title: Rezept erstellen
%%  und bewerten
```

## Conventions

- A blue box with a double border refers to another flow and is a link. `withLinks` in `src/diagram.ts` adds the link
  when the box text contains the title of a flow.
- Orange is a warning: the user can continue. Red is an error: the user must correct it.
- A box describes what the user does («Klickt …», «Gibt … ein») or what the app shows.

## Viewer

← and → change the tab. A click on a diagram shows it at full size.

## Export one SVG

mermaid-cli is not a project dependency. `npx` downloads it on the first run:

```bash
npx -p @mermaid-js/mermaid-cli mmdc -i content/diagrams/04-rezept.mmd -o 04-rezept.svg
```
