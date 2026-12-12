# Aniimo.games

Static Aniimo guide site built with Vite and React.

## Cloudflare Pages

Use Node.js 22.12.0 through 22.x. Cloudflare Pages should use these production settings:

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

The repository pins Node through `.node-version`, `.nvmrc`, and `package.json` so the Pages build environment matches Vite 7's supported runtime.

## IndexNow after deployment

After the changed pages are deployed, list their canonical URLs in a UTF-8 text file (one URL per line). Validate the list without sending requests:

```sh
npm run submit:indexnow -- --urls-file plans/season-two-changed-urls-2026-12-12.txt --dry-run
```

To notify IndexNow, rerun without `--dry-run`. Only URLs in the current sitemaps are accepted. The scheduled maintenance audit does not repeatedly submit the full sitemap.
