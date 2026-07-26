# Deploying for free (GitHub Pages)

Three of the browser tools here are pure client-side static apps (no server-side
logic — `server.mjs` is only a local-dev convenience). A GitHub Actions workflow
(`.github/workflows/deploy-pages.yml`, repo root) builds all three into one
combined static site and publishes it via GitHub Pages, mirroring the local
`server.mjs` mount layout: PDF scanner at the site root, the other two under
`/quiz-maker-v2/` and `/data-processor-v2/`.

`exam-uploader-firestore/` was removed (Node CLI + Firebase Admin credential,
not a web app, nothing to deploy).

## Caveat: GitHub Pages (free tier) requires a public repo

Unlike a host that can publish just a build output while the source repo stays
private, GitHub Pages on the free plan needs the **whole repo** to be public
(private-repo Pages needs GitHub Pro/Team/Enterprise). Before enabling Pages,
the repo was scanned for secrets/credentials (`.env`, `service-account.json`,
`*.pem`, `*.key` are all gitignored; no hardcoded API keys found — `GEMINI_API_KEY`
is read from an env var) and for files that shouldn't be public. The only large
tracked files are legitimate vendored libraries (mupdf-wasm, Tesseract, tessdata)
and sample exam PDFs/JSON used by the tools themselves.

## One-time setup

1. **Settings → General → Danger Zone → Change visibility → Make public.**
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Push to the `live-server` branch (or run the workflow manually via
   **Actions → Deploy to GitHub Pages → Run workflow**) — the workflow in
   `.github/workflows/deploy-pages.yml` triggers on push to `live-server`.

Once enabled, the site is published at
`https://<github-username>.github.io/<repo-name>/`, with the other two apps at
`.../quiz-maker-v2/` and `.../data-processor-v2/` under that same origin.

## Why the data processor needs a build step

That folder also has real working files the STEP tools never read —
`pipeline/` (a separate Gemini-based Node CLI), `samples/`, `STEPS/`,
`Working directry/`, `translator.js`, `translated_questions_hindi*.json`.
Publishing the whole folder would put those on the public internet too.
`build-pages.mjs` copies only the four self-contained `STEP *.html` tools
into `dist/` (plus a generated `index.html` linking them) — that's what the
workflow publishes under `/data-processor-v2/`; everything else stays out of
the published site (though, unlike the old Cloudflare setup, it's still
visible in the public repo's source).

`testly-quiz-maker`'s folder needed the same curation — it originally had
`final/` and `test/` (~52MB of real question-bank JSON the app never fetches;
`script.js` only reads `data.json`). Those have already been deleted from the
repo, so that folder is publish-ready as-is with no build step.

## Local dev is unaffected

`cd "PDF scanner/exam-json-tool" && npm start` still serves all three apps
from one process at `localhost:5173` exactly as before — none of the above
changes `server.mjs` or how local development works. The PDF scanner's nav
links (`index.html`) use plain relative paths (`data-processor-v2/`,
`quiz-maker-v2/`) that resolve correctly both locally and once combined under
the deployed Pages site.
