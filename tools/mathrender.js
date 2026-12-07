(function () {
'use strict';
/*
 * mathrender.js — convierte la notación Unicode/ASCII de la guía a TeX (KaTeX).
 * Módulo puro (sin DOM): corre en Node (tests) y en el navegador (window.MathRender).
 *
 *   convertRun(texto, 'formula') -> TeX de un bloque completo (div.f)
 *   convertRun(texto, 'inline')  -> TeX de un tramo ya identificado como matemática
 *   findRuns(texto)              -> [{start, end, raw, tex}] tramos matemáticos dentro de prosa
 *
 * Reglas: superíndices/subíndices Unicode y ^ / _ ASCII pasan a scripts; en ∫ y ∑ el
 * primer script es el límite inferior y el segundo el superior (posicional, así ∫ᵇₐ = \int_{b}^{a});
 * "dx" -> \,\mathrm{d}x; "d/dx" y "dy/dx" -> \frac; en bloques de fórmula las palabras
 * de 2+ letras van en \text{}; en prosa solo se convierte lo que tiene scripts, integrales,
 * raíces, primas, diferenciales o una relación (=, ≤, ⟹...) entre valores.
 */

const SUP = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  'ᵃ': 'a', 'ᵇ': 'b', 'ᶜ': 'c', 'ᵈ': 'd', 'ᵉ': 'e', 'ᶠ': 'f', 'ᵍ': 'g', 'ʰ': 'h', 'ⁱ': 'i', 'ʲ': 'j',
  'ᵏ': 'k', 'ˡ': 'l', 'ᵐ': 'm', 'ⁿ': 'n', 'ᵒ': 'o', 'ᵖ': 'p', 'ʳ': 'r', 'ˢ': 's', 'ᵗ': 't', 'ᵘ': 'u',
  'ᵛ': 'v', 'ʷ': 'w', 'ˣ': 'x', 'ʸ': 'y', 'ᶻ': 'z',
  '⁻': '-', '⁺': '+', '⁼': '=', '⁽': '(', '⁾': ')', 'ᐟ': '/',
  'ª': '\\mathrm{a}', 'º': '\\mathrm{o}',
};

const SUB = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
  'ₐ': 'a', 'ₑ': 'e', 'ₕ': 'h', 'ᵢ': 'i', 'ⱼ': 'j', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₒ': 'o',
  'ₚ': 'p', 'ᵣ': 'r', 'ₛ': 's', 'ₜ': 't', 'ᵤ': 'u', 'ᵥ': 'v', 'ₓ': 'x',
  '₋': '-', '₊': '+', '₌': '=', '₍': '(', '₎': ')', '꜀': 'c',
};

const GREEK = {
  'α': '\\alpha ', 'β': '\\beta ', 'γ': '\\gamma ', 'δ': '\\delta ', 'ε': '\\varepsilon ',
  'θ': '\\theta ', 'λ': '\\lambda ', 'μ': '\\mu ', 'π': '\\pi ', 'σ': '\\sigma ',
  'φ': '\\varphi ', 'ω': '\\omega ', 'Δ': '\\Delta ', 'Ω': '\\Omega ',
  'Γ': '\\Gamma ', 'Θ': '\\Theta ', 'Λ': '\\Lambda ', 'Ξ': '\\Xi ', 'Π': '\\Pi ', 'Σ': '\\Sigma ', 'Φ': '\\Phi ', 'Ψ': '\\Psi ',
  'ν': '\\nu ', 'ξ': '\\xi ', 'η': '\\eta ', 'ζ': '\\zeta ', 'κ': '\\kappa ', 'ρ': '\\rho ', 'τ': '\\tau ', 'χ': '\\chi ', 'ψ': '\\psi ', 'ι': '\\iota ', 'υ': '\\upsilon ',
};

const FUNCS = {
  sen: '\\operatorname{sen} ', arcsen: '\\operatorname{arcsen} ', senh: '\\operatorname{senh} ',
  sin: '\\sin ', cos: '\\cos ', tan: '\\tan ', cot: '\\cot ', sec: '\\sec ', csc: '\\csc ',
  arcsin: '\\arcsin ', arccos: '\\arccos ', arctan: '\\arctan ',
  cosh: '\\cosh ', tanh: '\\tanh ', ln: '\\ln ', log: '\\log ', exp: '\\exp ',
  lim: '\\lim ', max: '\\max ', min: '\\min ',
};

// [clase, TeX]. Clases: op (binario), rel (relación/flecha), big (∫ ∑ ...), sqrt, const, prime,
// slash, num, bar, comma, open, close.
const SYM = {
  '+': ['op', '+'], '-': ['op', '-'], '−': ['op', '-'], '–': ['op', '-'],
  '*': ['op', '\\cdot '], '·': ['op', '\\cdot '], '×': ['op', '\\times '], '÷': ['op', '\\div '], '±': ['op', '\\pm '],
  '=': ['rel', '='], '<': ['rel', '<'], '>': ['rel', '>'],
  '≤': ['rel', '\\le '], '≥': ['rel', '\\ge '], '≠': ['rel', '\\ne '], '≈': ['rel', '\\approx '],
  '≡': ['rel', '\\equiv '], '∝': ['rel', '\\propto '], '∈': ['rel', '\\in '],
  '⇒': ['rel', '\\Rightarrow '], '⟹': ['rel', '\\Longrightarrow '],
  '⇔': ['rel', '\\Leftrightarrow '], '⟺': ['rel', '\\Longleftrightarrow '], '⇐': ['rel', '\\Leftarrow '], '⟸': ['rel', '\\Longleftarrow '],
  '∧': ['op', '\\land '], '∨': ['op', '\\lor '], '∆': ['const', '\\Delta '], '∘': ['op', '\\circ '], '⋅': ['op', '\\cdot '],
  '∉': ['rel', '\\notin '], '⊂': ['rel', '\\subset '], '⊆': ['rel', '\\subseteq '], '∪': ['op', '\\cup '], '∩': ['op', '\\cap '],
  '→': ['rel', '\\to '], '←': ['rel', '\\gets '], '↔': ['rel', '\\leftrightarrow '],
  '∫': ['big', '\\int'], '∬': ['big', '\\iint'], '∮': ['big', '\\oint'], '∑': ['big', '\\sum'], '∏': ['big', '\\prod'],
  '√': ['sqrt', ''], '∞': ['const', '\\infty '], '∂': ['const', '\\partial '], '∇': ['const', '\\nabla '],
  '∀': ['const', '\\forall '], '∃': ['const', '\\exists '],
  '′': ['prime', "'"], '″': ['prime', "''"], '‴': ['prime', "'''"],
  '/': ['slash', '/'],
  '½': ['num', '\\tfrac{1}{2}'], '¼': ['num', '\\tfrac{1}{4}'], '¾': ['num', '\\tfrac{3}{4}'],
  '|': ['bar', '|'], ',': ['comma', ','], ';': ['comma', ';'],
  '(': ['open', '('], '[': ['open', '['], '{': ['open', '\\{'],
  ')': ['close', ')'], ']': ['close', ']'], '}': ['close', '\\}'],
};

const DIFF_RE = /^d[xyzuvtsr]$/;
const SPANISH_1 = 'aeoy'; // letras sueltas que en prosa suelen ser palabras (a, e, o, y)
const BOUNDARY_RE = /[\s,.;:!?¿¡()]/;
const EDGE = new Set(['space', 'comma', 'op', 'rel', 'slash']);

const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const isLetter = (ch) => /\p{L}/u.test(ch);
const isGreek = (ch) => /[\u0370-\u03FF]/.test(ch);
const isBoundary = (ch) => ch === '' || BOUNDARY_RE.test(ch);

function classify(w) {
  if (Array.from(w).length === 1) return { k: 'var', v: has(GREEK, w) ? GREEK[w] : w };
  if (DIFF_RE.test(w)) return { k: 'diff', v: w[1] };
  if (has(FUNCS, w)) return { k: 'func', v: FUNCS[w] };
  return { k: 'word', v: w };
}

// Una letra suelta (a, e, o, y) entre palabras es palabra; entre valores es variable.
function settleSpanish(toks) {
  const pIdx = (q) => { for (let p = q - 1; p >= 0; p--) if (toks[p].k !== 'space') return p; return -1; };
  const nIdx = (q) => { for (let p = q + 1; p < toks.length; p++) if (toks[p].k !== 'space') return p; return -1; };
  const END = ['num', 'var', 'close', 'prime', 'const', 'diff'];
  const START = ['num', 'var', 'open', 'func', 'diff', 'const', 'big', 'sqrt'];
  const WALL = ['rel', 'op', 'big', 'sup', 'sub', 'caret', 'under', 'sqrt'];
  const SIGN = (t) => !!t && t.k === 'op' && (t.v === '+' || t.v === '-');
  for (let q = 0; q < toks.length; q++) {
    const t = toks[q];
    if (!t.maybe) continue;
    delete t.maybe;
    const ia = pIdx(q);
    const ib = nIdx(q);
    const a = ia >= 0 ? toks[ia] : null;
    const b = ib >= 0 ? toks[ib] : null;
    const aa = ia >= 0 ? pIdx(ia) : -1;
    const spaced = q > 0 && toks[q - 1].k === 'space' && q + 1 < toks.length && toks[q + 1].k === 'space';
    // Tabla de signos: "de + a − en c": la "a" es preposición.
    if (SIGN(a) && SIGN(b) && aa >= 0 && toks[aa].k === 'word') { t.k = 'word'; continue; }
    // Conjunción entre operandos: "x = 0 y x =", "Dom(f) y [ … ]".
    if (spaced && a && b && END.includes(a.k) && START.includes(b.k)) { t.k = 'word'; continue; }
    // Cierre de run con conjunción: "du = g′(x)dx y" (la y queda al final del run).
    if (q > 0 && toks[q - 1].k === 'space' && a && END.includes(a.k) && !b) { t.k = 'word'; continue; }
    // Coma antes de función o paréntesis: "dt, y csc·cot".
    if (q > 0 && toks[q - 1].k === 'space' && a && a.k === 'comma' && b && ['func', 'open', 'num', 'sqrt', 'big', 'diff'].includes(b.k)) { t.k = 'word'; continue; }
    // Variable antes de dos puntos: "Respecto a y: A = …".
    if (b && b.r === ':') continue;
    // Operador, relación o script pegado: es variable (Si a = 2; es a ≥ 0).
    if (b && WALL.includes(b.k)) continue;
    if ((a && a.k === 'word') || (b && b.k === 'word')) t.k = 'word';
  }
}

function settleFuncs(toks) {
  for (let q = 0; q < toks.length; q++) {
    const t = toks[q];
    if (t.k !== 'func') continue;
    let n = null;
    for (let p = q + 1; p < toks.length; p++) {
      if (toks[p].k !== 'space') {
        n = toks[p];
        break;
      }
    }
    if (n && n.k === 'word') {
      t.k = 'word';
      t.v = t.raw;
    }
  }
}

// ^ y _ sin argumento válido (x^ , _____) pasan a texto literal: no se inventan scripts vacíos.
function settleScripts(toks) {
  for (let q = 0; q < toks.length; q++) {
    if (toks[q].k !== 'caret' && toks[q].k !== 'under') continue;
    if (!parseArg(toks, q + 1, 'inline').tex) toks[q].k = 'other';
  }
}

function tokenize(s) {
  const toks = [];
  let i = 0;
  while (i < s.length) {
    const st = i;
    const c = String.fromCodePoint(s.codePointAt(i));
    let en = st + c.length;
    let tok;
    if (has(SUP, c)) tok = { k: 'sup', v: SUP[c] };
    else if (has(SUB, c)) tok = { k: 'sub', v: SUB[c] };
    else if (c === '^') tok = { k: 'caret', v: '^' };
    else if (c === '_') tok = { k: 'under', v: '_' };
    else if (/\s/.test(c)) tok = { k: 'space', v: ' ' };
    else if (c >= '0' && c <= '9') {
      const re = /[0-9]+(?:\.[0-9]+)?/y;
      re.lastIndex = st;
      const m = re.exec(s);
      en = st + m[0].length;
      tok = { k: 'num', v: m[0] };
    } else if (isLetter(c)) {
      let w = c;
      let j = en;
      while (!isGreek(c) && j < s.length) {
        const cj = String.fromCodePoint(s.codePointAt(j));
        if (!isLetter(cj) || isGreek(cj) || has(SUP, cj) || has(SUB, cj)) break;
        w += cj;
        j += cj.length;
      }
      en = j;
      tok = classify(w);
      tok.raw = w;
      if (tok.k === 'var' && SPANISH_1.includes(w) && isBoundary(s.charAt(st - 1)) && isBoundary(s.charAt(en))) {
        tok.maybe = true;
      }
    } else if (c === "'") {
      const prev = toks[toks.length - 1];
      tok = prev && (prev.k === 'var' || prev.k === 'close' || prev.k === 'func')
        ? { k: 'prime', v: "'" } : { k: 'other', v: "'" };
    } else if (has(SYM, c)) tok = { k: SYM[c][0], v: SYM[c][1] };
    else tok = { k: 'other', v: c };
    tok.r = c;
    tok.s = st;
    tok.e = en;
    toks.push(tok);
    i = en;
  }
  settleSpanish(toks);
  settleFuncs(toks);
  settleScripts(toks);
  return toks;
}

function otherTex(c, mode) {
  if (mode === 'formula' && c === ':') return '\\colon '; // dos puntos = puntuación (TeX los trata como relación y les mete espacio)
  if (mode === 'formula' && '.!?'.includes(c)) return c;
  const esc = {
    '\\': '\\textbackslash{}', '#': '\\#', '$': '\\$', '%': '\\%', '&': '\\&', '_': '\\_',
    '{': '\\{', '}': '\\}', '~': '\\textasciitilde{}', '^': '\\textasciicircum{}',
  };
  return '\\text{' + (has(esc, c) ? esc[c] : c) + '}';
}

function matchClose(toks, j) {
  let d = 0;
  for (let k = j; k < toks.length; k++) {
    if (toks[k].k === 'open') d++;
    else if (toks[k].k === 'close' && --d === 0) return k;
  }
  return -1;
}

// Argumento de ^ o _ : (grupo), {grupo}, √..., -1, x, 1.5, ∞, etc.
function parseArg(toks, j, mode) {
  while (j < toks.length && toks[j].k === 'space') j++;
  const t = toks[j];
  if (!t) return { tex: '', next: j };
  if (t.k === 'open' && (t.r === '(' || t.r === '{')) {
    const c = matchClose(toks, j);
    const end = c < 0 ? toks.length : c;
    return { tex: emit(toks.slice(j + 1, end), mode), next: c < 0 ? toks.length : c + 1 };
  }
  if (t.k === 'sqrt') {
    const a = parseArg(toks, j + 1, mode);
    return { tex: '\\sqrt{' + a.tex + '}', next: a.next };
  }
  const nx = toks[j + 1];
  if (t.k === 'op' && (t.v === '-' || t.v === '+') && nx && (nx.k === 'num' || nx.k === 'var')) {
    return { tex: t.v + nx.v, next: j + 2 };
  }
  if (t.k === 'num' || t.k === 'var' || t.k === 'const' || t.k === 'func') {
    return { tex: t.v, next: j + 1 };
  }
  return { tex: '', next: j };
}

// Junta scripts consecutivos del mismo tipo; ^ y _ con argumento. Devuelve [{kind, tex}].
function collectScripts(toks, j, max, mode) {
  const items = [];
  while (j < toks.length && items.length < max) {
    const t = toks[j];
    if (t.k === 'sup' || t.k === 'sub') {
      let tex = '';
      while (j < toks.length && toks[j].k === t.k) {
        tex += toks[j].v;
        j++;
      }
      items.push({ kind: t.k === 'sup' ? '^' : '_', tex });
    } else if (t.k === 'caret' || t.k === 'under') {
      const a = parseArg(toks, j + 1, mode);
      items.push({ kind: t.k === 'caret' ? '^' : '_', tex: a.tex });
      j = a.next;
    } else {
      break;
    }
  }
  return { items, next: j };
}

function simpleTex(toks, i, mode) {
  const t = toks[i];
  const prev = toks[i - 1];
  const nx = toks[i + 1];
  switch (t.k) {
    case 'space':
      // Espacio visible en TeX: junto a una palabra o tras . ! ? (si no, sale «x).50»).
      if ((prev && prev.k === 'other' && prev.v.length === 1 && '.!?'.includes(prev.v)) || (prev && prev.k === 'word') || (nx && nx.k === 'word')) return '\\ ';
      return '';
    case 'word':
      return '\\text{' + t.v + '}';
    case 'op':
      return t.v === '\\cdot ' && nx && nx.k === 'diff' ? '' : t.v;
    case 'other':
      return otherTex(t.v, mode);
    case 'diff':
      return '\\,\\mathrm{d}' + t.v;
    default:
      return t.v;
  }
}

function emit(toks, mode) {
  let out = '';
  let i = 0;
  while (i < toks.length) {
    const t = toks[i];
    const nx = toks[i + 1];
    if (((t.k === 'var' && t.v === 'd') || t.k === 'diff') && nx && nx.k === 'slash'
        && toks[i + 2] && toks[i + 2].k === 'diff') {
      out += '\\frac{' + (t.k === 'diff' ? '\\mathrm{d}' + t.v : '\\mathrm{d}') + '}{\\mathrm{d}' + toks[i + 2].v + '}';
      i += 3;
    } else if (t.k === 'sup' || t.k === 'sub' || t.k === 'caret' || t.k === 'under') {
      const r = collectScripts(toks, i, 99, mode);
      if (out === '' || /\\ $/.test(out)) out += '{}';
      for (const it of r.items) out += it.kind + '{' + it.tex + '}';
      i = r.next;
    } else if (t.k === 'big') {
      const r = collectScripts(toks, i + 1, 2, mode);
      let lo = null;
      let up = null;
      if (r.items.length === 2) {
        lo = r.items[0];
        up = r.items[1];
      } else if (r.items.length === 1) {
        if (r.items[0].kind === '_') lo = r.items[0];
        else up = r.items[0];
      }
      out += t.v + (lo || up ? '' : ' ');
      if (lo) out += '_{' + lo.tex + '}';
      if (up) out += '^{' + up.tex + '}';
      i = r.next;
    } else if (t.k === 'sqrt') {
      const a = parseArg(toks, i + 1, mode);
      out += a.tex ? '\\sqrt{' + a.tex + '}' : '\\surd ';
      i = a.next;
    } else {
      out += simpleTex(toks, i, mode);
      i++;
    }
  }
  return out;
}

// Quita operadores y paréntesis sueltos en los bordes; deja el tramo balanceado.
function trimRun(toks) {
  let a = 0;
  let b = toks.length;
  for (;;) {
    while (a < b && EDGE.has(toks[a].k)) a++;
    while (b > a && EDGE.has(toks[b - 1].k)) b--;
    if (a >= b) return [];
    let bal = 0;
    for (let q = a; q < b; q++) {
      if (toks[q].k === 'open') bal++;
      else if (toks[q].k === 'close') bal--;
    }
    if (bal > 0 && toks[a].k === 'open') a++;
    else if (bal > 0 && toks[b - 1].k === 'open') b--;
    else if (bal < 0 && toks[b - 1].k === 'close') b--;
    else if (bal < 0 && toks[a].k === 'close') a++;
    else break;
  }
  return toks.slice(a, b);
}

function acceptRun(toks) {
  const kinds = new Set(toks.map((t) => t.k));
  const strong = kinds.has('sup') || kinds.has('sub') || kinds.has('caret') || kinds.has('under');
  const structural = kinds.has('big') || kinds.has('sqrt') || kinds.has('prime') || kinds.has('diff');
  const value = kinds.has('var') || kinds.has('num') || kinds.has('func') || kinds.has('const');
  return strong || structural || (kinds.has('rel') && value);
}

function findRuns(text) {
  const toks = tokenize(text);
  const runs = [];
  let cur = [];
  const flush = () => {
    const t = trimRun(cur);
    if (t.length && acceptRun(t)) {
      const start = t[0].s;
      const end = t[t.length - 1].e;
      const raw = text.slice(start, end);
      // Ordinal suelto (…1.ª derivada): el ª queda como texto, no como {}^{a} con base vacía.
      if (!/^[ªº]+$/.test(raw)) runs.push({ start, end, raw, tex: emit(t, 'inline') });
    }
    cur = [];
  };
  for (const t of toks) {
    if (t.k === 'word' || t.k === 'other') flush();
    else cur.push(t);
  }
  flush();
  return runs;
}

function convertRun(text, mode) {
  if (mode === 'formula') return emit(tokenize(text), 'formula');
  return emit(trimRun(tokenize(text)), 'inline');
}

const API = { convertRun, findRuns, tokenize, emit, trimRun, acceptRun };
if (typeof module !== 'undefined' && module.exports) module.exports = API;
if (typeof globalThis !== 'undefined') globalThis.MathRender = API;
else globalThis.MathRender = API;

// ───────── Navegador: KaTeX sobre el texto de la guía (solo si KaTeX cargó) ─────────
const SIG_RE = /[·±¼½¾×÷Ͱ-Ͽ᐀-ᙿᴀ-ᶿ′″⁰-₟←-⇿∀-⋿−⟀-⟿⤀-⥿꜀-ꟿ]|[\^_*=<>/+]/;
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'CODE', 'PRE', 'TITLE', 'SVG', 'MATH', 'TEMPLATE']);
const OBS_OPTS = { childList: true, subtree: true, characterData: true };
API.stats = { formulas: 0, runs: 0, errors: 0, ready: false };

function renderKatex(tex, display) {
  try {
    return window.katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: 'ignore' });
  } catch (e) {
    return null; // KaTeX no pudo con este tramo: queda el texto original
  }
}
function insideSkipped(node) {
  for (let el = node.parentElement; el; el = el.parentElement) {
    if (SKIP_TAGS.has(el.tagName.toUpperCase()) || el.classList.contains('katex') || el.classList.contains('mr')) return true;
  }
  return false;
}
function convertFormulaNode(tn) {
  const html = renderKatex(convertRun(tn.nodeValue, 'formula'), true);
  if (html === null) return;
  const span = document.createElement('span');
  span.className = 'mr mr-d';
  span.innerHTML = html;
  tn.parentNode.replaceChild(span, tn);
  API.stats.formulas++;
}
function convertProseNode(tn) {
  const text = tn.nodeValue;
  const frag = document.createDocumentFragment();
  let pos = 0;
  let n = 0;
  for (const r of findRuns(text)) {
    const html = renderKatex(r.tex, false);
    if (html === null) continue; // este tramo queda tal cual
    if (r.start > pos) frag.appendChild(document.createTextNode(text.slice(pos, r.start)));
    const sp = document.createElement('span');
    sp.className = 'mr';
    sp.innerHTML = html;
    frag.appendChild(sp);
    pos = r.end;
    n++;
  }
  if (!n) return;
  if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
  tn.parentNode.replaceChild(frag, tn);
  API.stats.runs += n;
}
function handleText(tn) {
  try {
    const text = tn.nodeValue;
    if (!tn.parentNode || !text || !text.trim() || insideSkipped(tn)) return;
    if (tn.parentElement && tn.parentElement.classList.contains('f')) convertFormulaNode(tn);
    else if (SIG_RE.test(text)) convertProseNode(tn);
  } catch (e) {
    API.stats.errors++; // nunca rompe la página: el texto queda original
  }
}
function scanTree(root) {
  if (root.nodeType === 3) { handleText(root); return; }
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const list = [];
  while (w.nextNode()) list.push(w.currentNode);
  for (const tn of list) handleText(tn);
}
function startMathRender() {
  if (!window.katex || !document.body) return; // sin CDN: la guía sigue igual
  scanTree(document.body);
  const obs = new MutationObserver((muts) => {
    obs.disconnect();
    try {
      for (const m of muts) {
        if (m.type === 'characterData') scanTree(m.target);
        else for (const n of m.addedNodes) scanTree(n);
      }
    } finally {
      obs.observe(document.body, OBS_OPTS);
    }
  });
  obs.observe(document.body, OBS_OPTS);
  API.stats.ready = true;
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startMathRender);
  else startMathRender();
}

})();
