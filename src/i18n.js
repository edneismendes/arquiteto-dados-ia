export const LANGS = ['en', 'pt', 'es'];

// Textos compartilhados; cada módulo junta os seus em T.
export const T = {
  "en": {},
  "pt": {},
  "es": {}
};

export function detectLang() {
  try { const s = localStorage.getItem('lang'); if (LANGS.includes(s)) return s; } catch {}
  const n = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return LANGS.includes(n) ? n : 'en';
}

export function applyLang(lang) {
  const d = T[lang];
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v) el.textContent = v; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = d[el.dataset.i18nPh] || ''; });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  try { localStorage.setItem('lang', lang); } catch {}
}
