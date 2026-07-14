/*
 * translate.js — optional offline Hindi→English translation to boost EN↔HI
 * matching recall. Uses transformers.js (Xenova/opus-mt-hi-en) running locally
 * in the browser via WASM.
 *
 * The model (~40 MB, quantized) is downloaded once from a CDN and cached by the
 * browser; after that it works offline. Only this optional feature needs the
 * internet — the rest of the app is fully offline after `npm run setup`.
 *
 * To vendor the model for a fully-offline booster, host transformers.js + the
 * Xenova/opus-mt-hi-en files locally and set TRANSFORMERS_URL / env.* below.
 */
const TRANSFORMERS_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1';
const MODEL = 'Xenova/opus-mt-hi-en';

let _translator = null;
const _cache = new Map();

export async function loadTranslator(onStatus = () => {}) {
  if (_translator) return _translator;
  onStatus('loading translation engine…');
  const { pipeline } = await import(/* @vite-ignore */ TRANSFORMERS_URL);
  onStatus('downloading model (one-time ~40 MB)…');
  _translator = await pipeline('translation', MODEL);
  onStatus('translation engine ready');
  return _translator;
}

// Translate one Hindi string to English (cached). Empty/blank -> ''.
export async function translate(text) {
  const t = (text || '').trim();
  if (!t) return '';
  if (_cache.has(t)) return _cache.get(t);
  const out = await _translator(t);
  const en = Array.isArray(out) ? out[0].translation_text : out.translation_text;
  _cache.set(t, en);
  return en;
}

// Attach _mtQ (translated question) and _mtCorrect (translated correct option)
// to each given Hindi question, reporting progress.
export async function annotate(questions, onProgress = () => {}) {
  await loadTranslator(onProgress);
  let i = 0;
  for (const q of questions) {
    i++;
    onProgress(`translating ${i}/${questions.length}…`);
    if (!q._mtQ) q._mtQ = await translate(q.question);
    const c = q.correct ? q.options[q.correct] : '';
    if (c && !q._mtCorrect) q._mtCorrect = await translate(c);
  }
}
