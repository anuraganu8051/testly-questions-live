// Persistent cache of English -> Hindi translations, keyed by the exact
// source text sent to Google Translate. Survives across separate `node
// run.js` invocations (different PDFs, --force re-runs, repeated testing) so
// identical text is never re-translated - the Apps Script webhook has a
// per-day quota that's easy to burn through just from iterating on the same
// paper.
const fs = require("fs");
const path = require("path");

const CACHE_PATH = path.join(__dirname, "..", ".translate_cache.json");

let cache = null;

function loadCache() {
  if (cache) return cache;
  if (fs.existsSync(CACHE_PATH)) {
    try {
      cache = JSON.parse(fs.readFileSync(CACHE_PATH, "utf-8"));
    } catch {
      cache = {};
    }
  } else {
    cache = {};
  }
  return cache;
}

function saveCache() {
  if (!cache) return;
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2), "utf-8");
}

module.exports = { loadCache, saveCache };
