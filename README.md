# Yet Another Game Theory Notes

These notes are based on the game theory course at the Moscow Institute of Physics and Technology (MIPT). I’ve tried to supplement the lectures with applications of game theory that I found particularly interesting.

[Watch the MIPT lecture series on YouTube (in Russian, fall 2025).](https://www.youtube.com/playlist?list=PL4_hYwCyhAvax59QcEgEVfbs3F8sSAmci)

This notebook is available in English and Russian. Each edition has a cover with a table of contents and a continuous reading page. Chapters are written in Markdown. Astro builds the pages and KaTeX typesets the mathematics.

## Write a chapter

Install Node.js 22 and run these commands from the project directory.

```sh
npm ci
./note new "Nash Equilibrium" --part normal-form --both
./note dev
```

Open the local address printed by Astro. Edit the new file in `notes/en/`, and put its translation in the matching file in `notes/ru/`. Each `##` heading adds a numbered section to the contents. The first chapter in a part makes that part visible.

[Read the writing guide in Russian](CONTRIBUTING.md) for examples of formulas, payoff tables, figures, and publishing. Edit [the part list](src/data/parts.ts) to add or reorder bilingual parts.

## Publication and contributions

The GitHub Pages workflow builds both editions on a push to `main`. Their paths are `/yet-another-game-theory-notes/` and `/yet-another-game-theory-notes/ru/`.

Corrections to a proof, a clearer example, and translations are welcome. Open an issue or a pull request in this repository. The author is [Timofey Karyagin](https://github.com/Fu22210), a researcher at [BRAIn Lab](https://github.com/brain-lab-research).
