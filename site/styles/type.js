// Text settings: turns type.json into the managed block of CSS variables in index.html.
// Every text rule in index.html reads --t-<id>-w (weight), --t-<id>-s (size), --t-<id>-l (line height) and --t-<id>-t (letter spacing).
// color: 'black' sets --t-<id>-c. 'grey' leaves it unset, so each rule falls back to its own grey.
const round = (n, d) => +Number(n).toFixed(d);

// size: a number (px), or {min, vw, max} for text that grows with the screen. phone: optional fixed size up to 600px wide.
export const sizeCss = (t) => t.size === null ? null
  : typeof t.size === 'object' ? `clamp(${t.size.min}px,${round(t.size.vw, 3)}vw,${t.size.max}px)` : `${t.size}px`;
// fixed sizes get a px line height, so nested text doesn't rescale it
export const lineCss = (t) => typeof t.size === 'number' && t.phone === undefined ? `${round(t.size * t.line, 1)}px` : String(t.line);
export const trackCss = (t) => t.track === 0 ? '0px' : t.unit === '%' ? `${round(t.track / 100, 4)}em` : `${t.track}px`;

export function buildType(list) {
  const lines = list.map((t) => '  ' + [`--t-${t.id}-w:${t.weight};`, t.size === null ? '' : `--t-${t.id}-s:${sizeCss(t)};`, `--t-${t.id}-l:${lineCss(t)};`, `--t-${t.id}-t:${trackCss(t)}`].join(''));
  const phone = list.filter((t) => t.phone !== undefined).map((t) => `--t-${t.id}-s:${t.phone}px`);
  const black = list.filter((t) => t.color === 'black').map((t) => `--t-${t.id}-c:var(--ink)`);
  return `<!-- type:start · managed by /site/styles, edits inside this block get replaced -->\n<style>\n:root{\n${lines.join(';\n')}\n}\n${black.length ? `:root,.cs-sheet{${black.join(';')}}\n` : ''}${phone.length ? `@media(max-width:600px){:root{${phone.join(';')}}}\n` : ''}</style>\n<!-- type:end -->`;
}

const BLOCK = /<!-- type:start[\s\S]*?<!-- type:end -->/;
export function applyType(html, list) {
  if (!BLOCK.test(html)) throw new Error('index.html on this branch has no text settings block');
  return html.replace(BLOCK, () => buildType(list));
}

// lay the edits {id: {min, max, size, phone, line, track, weight, color}} over a list, without touching the original
export function withEdits(list, edits) {
  return list.map((t) => {
    const e = edits[t.id];
    if (!e) return t;
    const n = { ...t };
    if (typeof t.size === 'object' && t.size) {
      const max = e.max ?? t.size.max;
      n.size = { min: e.min ?? t.size.min, vw: round(t.size.vw * max / t.size.max, 3), max };
    } else if (e.size !== undefined) n.size = e.size;
    for (const k of ['phone', 'line', 'track', 'weight', 'color']) if (e[k] !== undefined) n[k] = e[k];
    return n;
  });
}
