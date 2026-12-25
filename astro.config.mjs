// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import metaTags from "astro-meta-tags";

// https://astro.build/config
export default defineConfig({
  env: {
    schema: {
      // The commit being built, logged in the browser console. Set by CI.
      PUBLIC_COMMIT_HASH: envField.string({ context: "client", access: "public", optional: true }),
      // Set by CI when building a pull request's preview deploy (see src/utils/env.ts).
      IS_PR_DEPLOY: envField.boolean({ context: "client", access: "public", default: false }),
      // Set when a coding agent builds the site to check its work.
      CLAUDE_ENV: envField.boolean({ context: "client", access: "public", default: false }),
    },
  },
  // The site's address, which the link preview image's URL starts with.
  site: 'https://stubbypringle.tylermercer.net',
  adapter: cloudflare({
    // Prerender in Node rather than workerd, so build-time code can use Node: the Open Graph image
    // (src/pages/og-images/) renders with sharp and reads its fonts from disk.
    prerenderEnvironment: 'node',
  }),
  integrations: [metaTags()],
  // The site doesn't use Astro sessions. Without this, the Cloudflare adapter adds a SESSION KV
  // binding, which Workers Previews (`wrangler preview`) can't deploy because previews don't
  // inherit production bindings. Remove it if you start using sessions, and give previews their
  // own KV namespace under `previews` in wrangler.jsonc.
  session: false,
  vite: {
    ssr: {
      // Node modules the Open Graph image's renderer uses at build time.
      external: ['astro/container', 'crypto', 'fs', 'path', 'sharp', 'esbuild'].flatMap((id) => [id, `node:${id}`]),
    },
  },
});