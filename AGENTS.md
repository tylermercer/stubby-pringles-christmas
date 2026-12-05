# AGENTS.md

## Verifying Work

Before finishing a change, run:

1. `npm run check`: generates the Worker types (`npm run types`) and type checks the project with `astro check`.
2. `npm run build`: then look at the built HTML in `dist/` for pages the change affects.

Secrets the Worker reads are listed, with placeholder values, in `example.dev.vars`; add new ones there, since `npm run types` generates the `Env` type from it.

## Astroflare

This site was made from the [Astroflare](https://github.com/tylermercer/astro-cloudflare-starter) template. `astroflare.json` records which of the template's upgrade recipes the site has.

- **To bring in features added to Astroflare since:** follow `upgrades/README.md` in the template repo.
- **To remove a feature that came from Astroflare:** follow "Removing a feature" in that same file, and mark the feature's recipe `declined` in `astroflare.json` so a later upgrade doesn't add it back.
