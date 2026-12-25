# portfolio-minimal

> **Status: archived project.** This was a minimal personal portfolio. It was replaced by [ikrishg/krishg.com](https://github.com/ikrishg/krishg.com) (the repo formerly named `hivemind`), which powers [krishg.com](https://krishg.com). The page is still published at <https://ikrishg.github.io/portfolio-minimal/>.

![](https://github.com/user-attachments/assets/05a68a6d-f42f-4657-8846-2531977b796d)

A one-page portfolio built with Astro and Tailwind CSS. It lists projects from a single TypeScript file, `src/config.ts`.

## Run it

Needs Node 22.23.4 or newer and [Bun](https://bun.sh/) (the lockfile is `bun.lockb`).

```bash
bun install
bun run dev      # local dev server
bun run build    # type-check, then build to dist/
```

## Deploy

Pushes to `main` publish to GitHub Pages through `.github/workflows/deploy.yaml`. The site URL and `/portfolio-minimal` base path are set in `astro.config.mjs`; change both if you host it elsewhere.

## License

[MIT](LICENSE)
