# Writing game theory notes

Run the commands below from the project directory. Install Node.js 22 and run `npm ci` once.

## Create a chapter

```sh
./note new "Nash Equilibrium"
./note dev
```

Open the address printed by Astro. The first command creates `notes/en/01-nash-equilibrium.md` if the directory is empty. Edit it in any Markdown editor. The site uses the title from the header and adds each `##` heading to the table of contents.

```markdown
---
title: Nash Equilibrium
---

## A coordination game

Each cell gives the row player’s payoff first.

|       | Left   | Right  |
|-------|--------|--------|
| Up    | (2, 2) | (0, 0) |
| Down  | (0, 0) | (1, 1) |

At (Up, Left) both players earn 2. Either player switching alone would earn 0.
```

Run `./note list` to see the chapters. Deleting a chapter’s Markdown file removes it from the next build. When the last file is gone, the site contains only the homepage.

## Group chapters into parts

Parts are optional. Pass the same name to each chapter in a group.

```sh
./note new "Backward Induction" --part "Dynamic Games"
```

To move a chapter, change its `part` field. To rename a custom part, change that field in all its chapters. To choose the order of parts, add entries such as `{ key: 'dynamic', title: 'Dynamic Games' }` to the `PARTS` array in [src/data/parts.ts](src/data/parts.ts). You can then use `--part dynamic`. Run `./note parts` to see the configured entries. A part appears on the site once it contains a chapter.

The number at the start of each filename determines chapter order within a part. Set `order: 2` to override it. The optional `summary` and `date` fields accept plain text and a date in YYYY-MM-DD format.

## Equations, images and links

Use `$u_i(s)$` for inline math and double dollar signs for a displayed equation.

```markdown
$$
u_i(s_i^*,s_{-i}^*) \ge u_i(s_i,s_{-i}^*) \quad \text{for all } s_i.
$$
```

Place images in `public/img/` and link to them with `![Game tree](/img/game-tree.svg)`. Link to a chapter with `[Nash Equilibrium](#01-nash-equilibrium)`. For section links, copy the address from the table of contents.

## Publish

Run `npm run build` to check the site. On a working branch, commit and push that branch, then merge it into `main` when ready to publish.

Use `./note push` only from `main`. It builds the site, stages all changes, commits them and pushes `main` to GitHub. Preview the changes first with `./note push --dry-run`.
