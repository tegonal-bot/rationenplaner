# Diagram syntax

Reference for the content files in `docs/ux/content/` and the special comments in the diagrams. The diagram
content and the page labels stay German (ADR-001 permits German for UX flows).

## Files

- `diagrams/*.mmd` – Mermaid sources, one file per diagram. The lines `%% title:` and `%% desc:` become the title
  and the subtitle in the viewer. The first file (sorted by name) is the overview.
- `definitionen.md` – content of the tab «Definitionen» (the second tab, after the overview).
- `spaeter.md` – content of the tab «Später» (after the flows): items that moved to the end or are noted for later.
- `aenderungen.md` – content of the tab «Änderungen» (after «Später»): changes since the kick-off on
  11.11.2026, newest first.

The three Markdown files use simple Markdown only: `## Section`, `- Item`, `**bold**`. In `definitionen.md`,
`[? Question]` becomes a numbered «?» and appears in the tab «Offene Fragen». The other two files show it as a
plain «?».

## Special comments in a diagram

| Comment                             | Effect                                                                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `%% title: <text>`                  | Title of the diagram and its tab                                                                                                                             |
| `%% desc: <text>`                   | Subtitle under the title                                                                                                                                     |
| `%% eckdaten: <label> \| <text>`    | One entry in the key-facts box under the title, for example target group or language and formats. One line per entry                                         |
| `%% frage: <node-id> \| <question>` | Open question on a node. The node gets a yellow «?» at the top right. One line per question; a node can have several                                         |
| `%% spaeter: <node-id>`             | Marks a node as moved to the end. The node gets a grey «später» that links to the tab «Später»                                                               |
| `%% spaeter-ablauf: <text>`         | Marks the whole flow as moved to the end. A note shows under the title, and the tab is grey and dashed                                                       |
| `%% gruppentitel: unten-links`      | Puts the subgraph titles at the bottom left instead of the top centre. The bottom-left corner must be free; if not, change the node order in the `.mmd` file |

## Open questions

All questions appear together in the tab «Offene Fragen» and as a tooltip on their node. Questions with the same
text merge into one item. The items are numbered across all tabs (?1, ?2 …). Each «?» links to its item. The
tab «Offene Fragen» is the last tab, and it appears only when open questions exist.

## Conventions

- A blue box with a double border refers to another flow and is a link. `withLinks` in `src/diagram.ts` adds the link when the box
  text contains the title of a flow.
- Orange is a warning: the user can continue. Red is an error: the user must correct it.
- A box describes what the user does («Klickt …», «Gibt … ein») or what the app shows.

## Viewer

← and → change the tab. A click on a diagram shows it at full size.

## Export one SVG

mermaid-cli is not a project dependency. `npx` downloads it on the first run:

```bash
npx -p @mermaid-js/mermaid-cli mmdc -i content/diagrams/04-rezept.mmd -o 04-rezept.svg
```
