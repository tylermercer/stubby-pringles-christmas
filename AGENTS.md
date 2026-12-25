# AGENTS.md

## Verifying Work

Before finishing a change, run:

1. `pnpm check`: generates the Worker types (`pnpm types`) and type checks the project with `astro check`.
2. `pnpm test`: the unit tests.
3. `pnpm build`: then look at the built HTML in `dist/` for pages the change affects.

Secrets the Worker reads are listed, with placeholder values, in `example.dev.vars`; add new ones there, since `pnpm types` generates the `Env` type from it.

## Environments

`src/utils/env.ts` says where the code is running: `appMode` is `local` (`astro dev`), `claude` (a build with `CLAUDE_ENV=true`), `pr` (a pull request's preview deploy, built with `IS_PR_DEPLOY=true`) or `production`, and `isLocalDev`, `isClaudeEnv`, `isPrDeploy` and `isProduction` are shorthands. Use them rather than reading env vars directly. In `astro.config.mjs`, use `src/utils/buildEnv.ts` instead: the `astro:env` modules that `env.ts` reads don't exist while the config loads. Environment variables are declared in `env.schema` in `astro.config.mjs`.

## CI and Deploys

`.github/workflows/prod.yml` deploys each push to `main` to production, after `pnpm check` and `pnpm test` pass.

`.github/workflows/pr-deploy.yml` runs the same checks on each pull request, builds it with `IS_PR_DEPLOY=true`, deploys it as a Workers Preview named after the branch (`wrangler preview --name`), and comments the preview URL on the PR. Use `wrangler preview`, not `wrangler versions upload --preview-alias`, which a Worker-scoped API token can't run.

## Known Gotchas

- **Astro sessions are off** (`session: false` in `astro.config.mjs`), because the Cloudflare adapter's `SESSION` KV binding stops Workers Previews from deploying. To use sessions, turn them back on and give previews their own KV namespace under `previews` in `wrangler.jsonc`.

## Fonts and Open Graph Image

Text is set in Gelasio (drawn to Georgia's measurements) and headings in Figtree, both variable fonts from Fontsource, imported in `src/layouts/Base.astro` and named in `--body` and `--heading` in `src/styles/theme.scss`.

The link preview image is rendered at build time, at `/og-images/home.png`, from `SITE_NAME` and `SITE_DESCRIPTION` in `src/site.ts`, which the head tags in `Base.astro` use too.

- **Design:** `src/pages/og-images/_og-utils/OgImage.astro`: the title on the header's maroon, over the description, in the page's fonts. Satori renders it, and supports only some CSS (every element is a flexbox, no custom properties), so `_og-utils/renderer.ts` passes in the colors. It reads the fonts from Fontsource's static `.woff` files, since Satori can't read `.woff2`. Open `/og-images/home.png` in `astro dev` to see a change.
- **Renderer and cache:** `src/lib/og-image/` and `src/lib/cache/` are copied from the template's `lib` (see `src/lib/README.md`). The image is cached in `assets-cache/og-images`, keyed on its text, the template's source and its colors, so changing any of them renders it again. CI keeps `assets-cache/` between runs.
- **Node at build time:** rendering needs `sharp` and `fs`, so `astro.config.mjs` sets the Cloudflare adapter's `prerenderEnvironment: 'node'`, and `site`, which the image's URL starts with.

## Astroflare

This site was made from the [Astroflare](https://github.com/tylermercer/astro-cloudflare-starter) template. `astroflare.json` records which of the template's upgrade recipes the site has.

- **To bring in features added to Astroflare since:** follow `upgrades/README.md` in the template repo.
- **To remove a feature that came from Astroflare:** follow "Removing a feature" in that same file, and mark the feature's recipe `declined` in `astroflare.json` so a later upgrade doesn't add it back.
