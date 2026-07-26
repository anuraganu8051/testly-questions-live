# Deploying for free (Cloudflare Pages, repo stays private)

Three of the browser tools here are pure client-side static apps (no server-side
logic — `server.mjs` is only a local-dev convenience). Cloudflare Pages' free
tier can deploy each straight from this **private** GitHub repo — only the
built site is public, the repo and everything not in the build output stays
private. `exam-uploader-firestore/` was removed (Node CLI + Firebase Admin
credential, not a web app, nothing to deploy).

## One-time setup

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Install Cloudflare's GitHub App, scoped to just this repo (not all repos).
3. Create **three separate Pages projects** against the same repo, one per
   sub-app, using these exact settings (project names matter — the PDF
   scanner's nav links assume them; rename in
   `PDF scanner/exam-json-tool/public/index.html` if you pick different names):

| Project name | Root directory | Build command | Build output directory |
|---|---|---|---|
| `testly-pdf-scanner` | `Testly Data Processor v3/PDF scanner/exam-json-tool` | *(none)* | `public` |
| `testly-quiz-maker` | `Testly Data Processor v3/Testly Quiz question maker v2` | *(none)* | `/` |
| `testly-data-processor` | `Testly Data Processor v3/Testly data processor v2/Row data to pars data` | `node build-pages.mjs` | `dist` |

Each project gets its own `https://<project-name>.pages.dev` URL. Every push
to the connected branch auto-redeploys.

## Why three separate projects, not one unified site

Locally, `server.mjs` mounts all three apps under one port
(`/`, `/data-processor-v2/`, `/quiz-maker-v2/`) — but that mounting logic is
server-side code, which a static host doesn't run. So on Cloudflare Pages each
app is its own independent site/domain instead. The PDF scanner's nav links to
the other two detect this: on `localhost` they use the local mount paths, on
any other host they point at the `.pages.dev` URLs above (see the inline
`<script>` right after `<nav class="toolnav">` in its `index.html`).

## Why `testly-data-processor` needs a build command

That folder also has real working files the STEP tools never read —
`pipeline/` (a separate Gemini-based Node CLI), `samples/`, `STEPS/`,
`Working directry/`, `translator.js`, `translated_questions_hindi*.json`.
Publishing the whole folder would put those on the public internet too.
`build-pages.mjs` copies only the four self-contained `STEP *.html` tools
into `dist/` (plus a generated `index.html` linking them) — that's what gets
published; everything else stays in the private repo, unpublished.

`testly-quiz-maker`'s folder needed the same curation — it originally had
`final/` and `test/` (~52MB of real question-bank JSON the app never fetches;
`script.js` only reads `data.json`). Those have already been deleted from the
repo, so that folder is publish-ready as-is with no build step.

## Local dev is unaffected

`cd "PDF scanner/exam-json-tool" && npm start` still serves all three apps
from one process at `localhost:5173` exactly as before — none of the above
changes `server.mjs` or how local development works.
