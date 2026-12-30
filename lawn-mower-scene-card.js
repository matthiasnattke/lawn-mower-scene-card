/* Lawn Mower Scene Card – robot mower in the garden by day, by night and in winter, with its track and running totals.
   All Home Assistant languages, follows the user's language.  MIT License – see LICENSE */
const LMS_VERSION = '1.0.0';
// English and German are built in. All other languages of Home Assistant are in lawn-mower-scene-card-lang.js (made from translations/*.json) and are loaded when needed.
const LMS_ALIAS = { 'es-419': 'es', gsw: 'de', nn: 'nb', no: 'nb' };
const LMS_CODES = ['af', 'ar', 'bg', 'bn', 'bs', 'ca', 'cs', 'cy', 'da', 'el', 'eo', 'es', 'et', 'eu', 'fa', 'fi', 'fr', 'fy', 'ga', 'gl', 'he', 'hi', 'hr', 'hu', 'hy', 'id', 'is', 'it', 'ja', 'ka', 'ko', 'lb', 'lt', 'lv', 'mk', 'ml', 'ms', 'nb', 'nl', 'pl', 'pt', 'pt-BR', 'ro', 'ru', 'sk', 'sl', 'sq', 'sr', 'sr-Latn', 'sv', 'ta', 'te', 'th', 'tr', 'uk', 'ur', 'vi', 'zh-Hans', 'zh-Hant'];
const LMS_CARDS = new Set(), LMS_WAIT = {};
const LMS_LOAD = (l) => {
  if (LMS_WAIT[l]) return;
  LMS_WAIT[l] = import(new URL('./lawn-mower-scene-card-lang.js?v=' + LMS_VERSION, import.meta.url)).then((m) => {
    const x = m.load(l); if (!x) return;
    LMS_FORM[l] = x.LMS_FORM; LMS_I18N[l] = x.LMS_I18N;
    LMS_CARDS.forEach((ref) => { const c = ref.deref(); if (!c) { LMS_CARDS.delete(ref); return; } const h = c._hass || c._h; if (h) { c._sig = null; c.hass = h; } });
  }).catch((e) => console.warn('lawn-mower-scene-card: language file not loaded, texts stay in English', e));
};
const LMS_LANG = (h) => {
  const w = String((h && ((h.locale && h.locale.language) || h.language)) || 'en'), l = LMS_ALIAS[w] || (LMS_CODES.includes(w) ? w : w.split('-')[0]);
  if (LMS_I18N[l]) return l;
  if (LMS_CODES.includes(l)) LMS_LOAD(l);
  return 'en';
};
const LMS_I18N = {
  en: {
    winter: "Winter break",
    off: "The mower is switched off or out of reach.",
    gone: "not available",
    battery: "Battery",
    next: "Next start: {0}",
    start: "Start mowing",
    pause: "Pause",
    home: "Back to the dock",
    trk: "Track of the last {0}",
    distance: "Distance driven",
    cutting: "Mowing time",
    collisions: "Bumps",
    cycles: "Charging cycles",
    month: "Mowing hours per month",
    season: "Season {0}",
    bump: "one bump every {0}",
    search: "{0} of the time searching for the dock",
    earth: "{0} of the way around the earth",
  },
  de: {
    winter: "Winterpause",
    off: "Der Mäher ist ausgeschaltet oder nicht erreichbar.",
    gone: "nicht erreichbar",
    battery: "Batterie",
    next: "Nächster Start: {0}",
    start: "Mähen",
    pause: "Pause",
    home: "Zur Station",
    trk: "Fahrspur der letzten {0}",
    distance: "Gefahrene Strecke",
    cutting: "Mähzeit",
    collisions: "Anstöße",
    cycles: "Ladezyklen",
    month: "Mähstunden je Monat",
    season: "Saison {0}",
    bump: "alle {0} ein Anstoß",
    search: "{0} der Zeit auf Stationssuche",
    earth: "{0} einer Erdumrundung",
  },
};
// Labels of the visual editor follow the language of the Home Assistant user.
const LMS_UI = (o) => { const el = document.querySelector('home-assistant'); return o[LMS_LANG(el && el.hass)]; };
const LMS_FORM = {
  en: {
    entity: "Robot mower",
    title: "Title",
    track: "Show the track",
    stats: "Statistics shown below",
    sensors: "Choose entities yourself",
    battery: "Battery",
    tracker: "Location",
    next: "Start",
    distance: "Distance driven",
    cutting: "Mowing time",
    collisions: "Bumps",
    cycles: "Charging cycles",
  },
  de: {
    entity: "Mähroboter",
    title: "Titel",
    track: "Fahrspur zeigen",
    stats: "Statistik darunter zeigen",
    sensors: "Entitäten selbst wählen",
    battery: "Batterie",
    tracker: "Standort",
    next: "Start",
    distance: "Gefahrene Strecke",
    cutting: "Mähzeit",
    collisions: "Anstöße",
    cycles: "Ladezyklen",
  },
};
// Numbers and times follow the user's Home Assistant profile (number format, 12/24 hours).
let LMS_F = { n: 'en', t: {} }, LMS_L = null;
const LMS_SYNC = (h) => {
  const l = (h && h.locale) || null; if (!l || l === LMS_L) return; LMS_L = l;
  const num = { comma_decimal: 'en-US', decimal_comma: 'de', space_comma: 'fr', quote_decimal: 'de-CH', system: undefined }, f = l.number_format in num ? num[l.number_format] : l.language || 'en';
  let n = f; try { new Intl.NumberFormat(f); } catch (e) { n = 'en'; }
  LMS_F = { n, t: l.time_format === '12' ? { hour: 'numeric', hour12: true } : l.time_format === '24' ? { hourCycle: 'h23' } : {} };
};
// Accessibility: keyboard operation, names for screen readers, visible focus, no motion when the system asks for it.
const LMS_A11Y = (card, o) => {
  if (!card._i18n) { card._i18n = true; LMS_CARDS.add(new WeakRef(card)); }
  const root = card.shadowRoot; if (!root || root._a11y) return; root._a11y = true;
  try { const s = new CSSStyleSheet(); s.replaceSync('@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}svg{direction:ltr}:is(button,a,input,select,[tabindex]):focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:-2px}'); root.adoptedStyleSheets = [...root.adoptedStyleSheets, s]; } catch (e) { /* old browser */ }
  const all = (q) => (q ? [...root.querySelectorAll(q)] : []), set = (e, k, v) => { if (v && !e.hasAttribute(k)) e.setAttribute(k, v); }, txt = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
  const foc = () => all('button,a[href],input,select,[tabindex="0"]');
  // Name of a field or group: the label in front of it; for a switch the chosen side.
  const before = (e) => { for (let n = e; n && n !== root; n = n.parentNode) for (let p = n.previousElementSibling; p; p = p.previousElementSibling) if (p.matches(o.label)) return txt(p.querySelector('.on') || p); return ''; };
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  let last = null;
  // Right-to-left languages: a number and its unit stay together and in their order.
  const ltr = () => {
    if (getComputedStyle(card).direction !== 'rtl') return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), l = []; while (w.nextNode()) l.push(w.currentNode);
    const unit = '(?:°[CF]?|%|mph|km\\/h|m\\/s|kn|Bft|mm|cm|in|hPa|mbar|inHg|mmHg|kPa|psi|kg|g|AM|PM|min|h|s)(?:\\/h)?(?![A-Za-z])(?:\\s?\\/\\s?3\\s?h)?', num = '\\d(?:[\\d.,:/–]*\\d)?'; const re = new RegExp(`(?<![\\w.,])(?:[-+−]?${num}\\s?${unit}|[-+−]${num})|°[CF]`, 'g');
    l.forEach((n) => { if (/[\d°]/.test(n.data) && !n.data.includes('\u2066') && !n.parentNode.closest('style,svg,option')) n.data = n.data.replace(re, '\u2066$&\u2069'); });
  };
  const run = () => {
    ltr();
    all(o.keys).forEach((e) => { if (!e.matches('button,a')) { set(e, 'tabindex', '0'); set(e, 'role', 'button'); } });
    all(o.toggles).forEach((e) => set(e, 'aria-pressed', String(e.classList.contains('on'))));
    all(o.hide).forEach((e) => set(e, 'aria-hidden', 'true'));
    all(o.alert).forEach((e) => set(e, 'role', 'alert'));
    if (o.label) { all('input:not([type=checkbox]),select').forEach((e) => set(e, 'aria-label', before(e))); all(o.groups).forEach((e) => { set(e, 'role', 'group'); set(e, 'aria-label', before(e)); }); }
    all('svg').forEach((e) => { const n = o.svg ? o.svg(e, txt, card) : ''; if (n) { set(e, 'role', 'img'); set(e, 'aria-label', n); } else if (!e.hasAttribute('role')) set(e, 'aria-hidden', 'true'); });
    if (o.more) o.more(root, set, card);
    if (calm) all('animate,animateTransform,animateMotion').forEach((e) => e.remove());
    // The card is redrawn on updates: give the focus back to the same control.
    if (last && !last.el.isConnected && !root.activeElement) { const n = foc()[last.i]; if (n && n.tagName === last.el.tagName) setTimeout(() => { if (n.isConnected && !root.activeElement) n.focus({ preventScroll: true }); }); else last = null; }
  };
  root.addEventListener('focusin', (e) => { last = { el: e.target, i: foc().indexOf(e.target) }; });
  root.addEventListener('focusout', (e) => { const el = e.target; setTimeout(() => { if (last && last.el === el && el.isConnected) last = null; }); });
  root.addEventListener('keydown', (e) => { const t = e.target; if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && o.keys && t.matches(o.keys) && !t.matches('button,a')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true })); } });
  new MutationObserver(run).observe(root, { childList: true });  new MutationObserver(ltr).observe(root, { childList: true, subtree: true }); run();
};
const LMS_FILL = (s, ...a) => a.reduce((t, v, i) => t.split(`{${i}}`).join(v), s);
const LMS_ESC = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const LMS_REG = (h, id) => (h && h.entities && h.entities[id]) || {};
const LMS_OK = (s) => !!s && !['unknown', 'unavailable', ''].includes(s.state);
const LMS_NUM = (h, id) => { const s = id && h.states[id], v = LMS_OK(s) ? parseFloat(s.state) : NaN; return Number.isFinite(v) ? v : null; };
// All entities of the same device, without hidden ones.
const LMS_SIB = (h, id) => { const d = LMS_REG(h, id).device_id; return d ? Object.keys(h.entities).filter((i) => h.entities[i].device_id === d && h.states[i] && !h.entities[i].hidden) : []; };
// State and name in the user's language, as Home Assistant itself shows them.
const LMS_TXT = (h, id) => { const s = id && h.states[id]; if (!s) return ''; let t = s.state; try { if (h.formatEntityState) t = h.formatEntityState(s); } catch (e) { /* raw state */ } return t === s.state ? t.replace(/_/g, ' ') : t; };
const LMS_NAME = (h, id, short) => { const s = h.states[id], r = LMS_REG(h, id), d = h.devices && h.devices[r.device_id]; let n = String((s && s.attributes.friendly_name) || id || ''); const p = d && (d.name_by_user || d.name); if (short && p && n.startsWith(p + ' ')) n = n.slice(p.length + 1); return n; };
const LMS_MORE = (el, entityId) => entityId && el.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
const LMS_NF = (v, d = 0) => (v == null ? '–' : Number(v).toLocaleString(LMS_F.n, { maximumFractionDigits: d }));
const LMS_LOC = (h) => { const l = (h.locale && h.locale.language) || h.language || 'en'; try { new Intl.DateTimeFormat(l); return l; } catch (e) { return 'en'; } };
const LMS_CLOCK = (h, t) => { const l = LMS_LOC(h), h12 = new Intl.DateTimeFormat(l, { hour: 'numeric', ...LMS_F.t }).resolvedOptions().hour12; return new Date(t).toLocaleTimeString(l, { hour: h12 ? 'numeric' : '2-digit', minute: '2-digit', ...LMS_F.t }); };
// Right-to-left languages: number and unit stay together in their order.
const LMS_U = (t) => `\u2066${t}\u2069`;
const LMS_DUR = (m) => { const n = Math.max(0, Math.round(m)); return LMS_U(n < 60 ? `${n} min` : `${Math.floor(n / 60)} h${n % 60 ? ` ${n % 60} min` : ''}`); };
const LMS_FORMOF = (schema) => { const T = LMS_UI(LMS_FORM); return { schema: schema(T), computeLabel: (s) => T[s.name] || s.title || '' }; };
const LMS_CSS = `ha-card{display:block;padding:16px;container-type:inline-size;box-sizing:border-box;--mut:var(--secondary-text-color,#666);--fg:var(--primary-text-color,#212121);--line:var(--divider-color,#ddd);--soft:color-mix(in srgb,var(--fg) 8%,transparent);color:var(--fg)}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:4px 12px;flex-wrap:wrap}.ti{font-size:19px;overflow-wrap:anywhere}.mu{font-size:13px;color:var(--mut);overflow-wrap:anywhere}
button{font:inherit;font-size:13px;border:0;border-radius:99px;padding:7px 14px;min-height:34px;cursor:pointer;background:var(--soft);color:var(--fg)}button:disabled{cursor:default;opacity:.6}
svg text{font-family:inherit}`;
class LawnMowerSceneCard extends HTMLElement {
  static getStubConfig(h) { return { entity: Object.keys((h && h.states) || {}).find((i) => i.startsWith('lawn_mower.')) || '' }; }
  static getConfigForm() {
    const E = (domain) => ({ entity: { filter: { domain } } });
    return LMS_FORMOF((T) => [
      { name: 'entity', required: true, selector: E('lawn_mower') }, { name: 'title', selector: { text: {} } }, { type: 'grid', name: '', schema: [{ name: 'track', default: true, selector: { boolean: {} } }, { name: 'stats', default: true, selector: { boolean: {} } }] },
      { type: 'expandable', name: '', title: T.sensors, schema: ['battery', 'tracker', 'next', 'distance', 'cutting', 'collisions', 'cycles'].map((name) => ({ name, selector: E(name === 'tracker' ? 'device_tracker' : 'sensor') })) },
    ]);
  }
  setConfig(c) {
    if (!c || !String(c.entity || '').startsWith('lawn_mower.')) throw new Error('entity (robot mower) is required');
    this._c = c; this._sig = null; this._trk = []; this._mon = null; this._tT = this._sT = 0; this._uid = 'm' + Math.random().toString(36).slice(2); if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    LMS_A11Y(this, { keys: '.pic', svg: (e, t, card) => (e.classList.contains('pic') ? card._label : e.classList.contains('map') ? card._way : card._bars) });
  }
  getCardSize() { return 7; }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6 }; }

  // The other values come from the same device: Husqvarna Automower and similar integrations by their internal key.
  _ids(h) {
    const c = this._c, sib = LMS_SIB(h, c.entity), key = (i) => `${LMS_REG(h, i).translation_key || ''} ${i.split('.')[1]}`.toLowerCase(), f = (dom, re, dc) => sib.find((i) => i.startsWith(dom + '.') && (!dc || h.states[i].attributes.device_class === dc) && re.test(key(i)));
    return {
      battery: c.battery || f('sensor', /./, 'battery'), tracker: c.tracker || f('device_tracker', /./), next: c.next || f('sensor', /next|start|nachst/, 'timestamp'), error: f('sensor', /(^|_)error|fehler/), reason: f('sensor', /restricted|reason|einschrank/), lamp: f('select', /headlight|scheinwerfer/),
      distance: c.distance || f('sensor', /./, 'distance'), cutting: c.cutting || f('sensor', /cutting|schnittzeit|mowing_time/, 'duration'), running: f('sensor', /running|laufzeit/, 'duration'), searching: f('sensor', /search|suchzeit/, 'duration'), collisions: c.collisions || f('sensor', /collision|kollision/), cycles: c.cycles || f('sensor', /charging_cycle|charge_cycle|ladezyk/),
    };
  }
  set hass(h) {
    if (!h) return; LMS_SYNC(h); this._hass = h; const I = this._i = this._ids(h), m = h.states[this._c.entity], t = I.tracker && h.states[I.tracker], now = Date.now();
    const sig = LMS_LANG(h) + [this._c.entity, 'sun.sun', ...Object.values(I)].map((e) => (e && h.states[e] ? h.states[e].state : '-')).join('|') + (t ? `${t.attributes.latitude},${t.attributes.longitude}` : '') + new Date().getMonth();
    if (I.tracker && this._c.track !== false && now - this._tT > (m && ['mowing', 'returning'].includes(m.state) ? 12e4 : 9e5)) { this._tT = now; this._track(I.tracker); }
    if (this._c.stats !== false && (I.cutting || I.distance) && now - this._sT > 36e5) { this._sT = now; this._stats(I); }
    if (sig !== this._sig) { this._sig = sig; this._render(); }
  }
  _hrs() { const n = Number(this._c.hours); return n >= 1 && n <= 168 ? Math.round(n) : 12; }
  async _track(id) {
    try {
      const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - this._hrs() * 36e5).toISOString(), entity_ids: [id], minimal_response: false, no_attributes: false, significant_changes_only: false }), p = [];
      ((r && r[id]) || []).forEach((s) => { const a = s.a || s.attributes || {}, l = p[p.length - 1]; if (Number.isFinite(a.latitude) && Number.isFinite(a.longitude) && (!l || l[0] !== a.latitude || l[1] !== a.longitude)) p.push([a.latitude, a.longitude]); });
      this._trk = p; this._render();
    } catch (e) { /* no track without history */ }
  }
  _h(id) { return { s: 1 / 3600, min: 1 / 60, d: 24 }[((this._hass.states[id] || { attributes: {} }).attributes.unit_of_measurement)] || 1; }
  async _stats(I) {
    try {
      const y = new Date().getFullYear(), id = I.cutting || I.distance, r = await this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(y, 0, 1).toISOString(), statistic_ids: [I.cutting, I.distance].filter(Boolean), period: 'month', types: ['change'], units: { duration: 'h' } });
      const g = (k, f) => { const m = Array(12).fill(0); ((k && r && r[k]) || []).forEach((x) => { const d = new Date(x.start); if (d.getFullYear() === y) m[d.getMonth()] = Math.max(0, Number(x.change) || 0) * f; }); return m; };
      this._mon = { h: g(I.cutting, 1), d: g(I.distance, 1), id }; this._render();
    } catch (e) { /* no monthly values */ }
  }

  _scene({ off, winter, dark, s: sv, lit }) {
    const u = this._uid, go = sv === 'mowing' || sv === 'returning', sky = winter ? (dark ? ['#1c2533', '#3a475a'] : ['#c9d6e2', '#eef3f7']) : dark ? ['#0d1526', '#263650'] : ['#8ec9f2', '#dff1fb'], g1 = winter ? (dark ? '#aab6c4' : '#f4f8fb') : dark ? '#1f4a2a' : '#5cb85c', g2 = winter ? (dark ? '#8f9cab' : '#dfe8ef') : dark ? '#183d22' : '#4aa64c';
    let s = `<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2" stop-opacity=".75"/><stop offset="1" stop-color="#fff6c2" stop-opacity="0"/></linearGradient><radialGradient id="${u}g" cx=".5" cy=".25" r=".8"><stop offset="0" stop-color="#5a5f66"/><stop offset="1" stop-color="#2b2e33"/></radialGradient></defs><rect width="320" height="190" fill="url(#${u}s)"/>`;
    if (dark) s += [[30, 22], [70, 40], [118, 16], [205, 30], [262, 18], [296, 46], [160, 44]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 2 ? 1 : 1.4}" fill="#fff" class="tw" style="animation-duration:${(2 + i * 0.4).toFixed(1)}s"/>`).join('') + `<circle cx="268" cy="34" r="12" fill="#f2efd8"/><circle cx="273" cy="30" r="10" fill="${sky[0]}"/>`;
    else s += winter ? '<g fill="#fff" opacity=".8"><ellipse cx="80" cy="30" rx="34" ry="10"/><ellipse cx="230" cy="24" rx="40" ry="11"/></g>' : '<circle cx="266" cy="34" r="15" fill="#ffd95a"/><g fill="#fff" opacity=".9"><ellipse cx="70" cy="34" rx="24" ry="9"/><ellipse cx="88" cy="28" rx="16" ry="9"/></g>';
    s += winter ? `<path d="M42,112V70M42,88L28,72M42,80L56,64M42,72L34,58M56,64L62,54" stroke="${dark ? '#2a2f38' : '#6b5a4a'}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M26,72q8,-5 16,0M48,64q8,-5 14,0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : `<path d="M0,112q20,-16 40,-6q22,-18 46,-4q20,-12 40,0q26,-14 50,-2q24,-14 48,0q26,-12 50,0q24,-10 46,4V118H0Z" fill="${dark ? '#12301b' : '#3d8f45'}"/>`;
    s += `<path d="M0,112q80,-10 160,0t160,0V190H0Z" fill="${g1}"/><path d="M0,150q80,-8 160,0t160,0V190H0Z" fill="${g2}" opacity=".7"/>`;
    if (!winter && !off) for (let i = 0; i < 26; i++) { const x = 8 + i * 12, t = sv === 'mowing' && x > 168; s += `<path d="M${x},${t ? 176 : 180}l2,${t ? -12 : -5}l2,${t ? 12 : 5}" fill="${dark ? '#2b6a3a' : '#3f9a47'}"/>`; }
    if (sv === 'docked' || off) s += `<rect x="96" y="152" width="128" height="9" rx="4" fill="${winter ? '#cfd6dd' : '#3a3d42'}"/><rect x="200" y="112" width="16" height="44" rx="4" fill="#3a3d42"/><circle cx="208" cy="121" r="2.6" fill="${off ? '#59606a' : '#43d17a'}"${off ? '' : ' class="tw"'}/>`;
    if (lit) s += `<path d="M112,128L40,190H128L128,130Z" fill="url(#${u}b)"/><path d="M208,128L280,190H192L192,130Z" fill="url(#${u}b)"/>`;
    s += `<g${go ? ' class="wb"' : ''}><ellipse cx="160" cy="164" rx="74" ry="7" fill="#000" fill-opacity=".28"/><rect x="88" y="140" width="20" height="24" rx="6" fill="#17181a"/><rect x="212" y="140" width="20" height="24" rx="6" fill="#17181a"/><path d="M92,150Q88,120 116,104Q160,88 204,104Q232,120 228,150Q228,160 214,160H106Q92,160 92,150Z" fill="url(#${u}g)"/><path d="M118,112Q160,96 202,112Q210,122 206,134Q160,126 114,134Q110,122 118,112Z" fill="#3b3f45"/><path d="M136,104Q160,98 184,104L180,122Q160,119 140,122Z" fill="#4a4f56"/><rect x="144" y="98" width="32" height="6" rx="3" fill="${off ? '#8a5a48' : '#e8562f'}"/><path d="M144,136Q160,132 176,136L174,152Q160,155 146,152Z" fill="#484c53"/><rect x="100" y="126" width="18" height="6" rx="3" fill="${lit ? '#fff7c8' : '#8e949c'}"/><rect x="202" y="126" width="18" height="6" rx="3" fill="${lit ? '#fff7c8' : '#8e949c'}"/>${lit ? '<circle cx="109" cy="129" r="9" fill="#fff6c2" opacity=".35"/><circle cx="211" cy="129" r="9" fill="#fff6c2" opacity=".35"/>' : ''}<path d="M104,156H216Q214,164 204,164H116Q106,164 104,156Z" fill="#202226"/>`;
    if (winter) s += `<path d="M112,108Q160,84 208,108Q200,100 184,98Q160,86 136,98Q120,100 112,108Z" fill="#fff"/><path d="M118,110Q160,92 202,110Q160,100 118,110Z" fill="#fff"/><g fill="${dark ? '#dfe6ee' : '#6b7785'}"><text x="232" y="96" font-size="13">z</text><text x="242" y="84" font-size="10">z</text></g>`;
    if (sv === 'error') s += '<g transform="translate(160,74)"><path d="M0,-13L13,10H-13Z" fill="#ffb300" stroke="#7a5a00"/><text y="7" text-anchor="middle" font-size="14" font-weight="700" fill="#3a2a00">!</text></g>'; s += '</g>';
    if (sv === 'mowing') for (let i = 0; i < 7; i++) s += `<circle cx="${100 + i * 20}" cy="166" r="1.6" fill="#b8e986" class="cl" style="animation-delay:${(i * 0.17).toFixed(2)}s"/>`;
    if (winter) for (let i = 0; i < 16; i++) s += `<circle cx="${10 + i * 20}" cy="-6" r="${i % 3 ? 1.6 : 2.3}" fill="#fff" class="sn" style="animation-delay:${(-i * 0.63).toFixed(2)}s;animation-duration:${5 + (i % 4)}s"/>`;
    return `<svg viewBox="0 0 320 190" class="pic">${s}</svg>`;
  }
  // The track, drawn from the positions in the history, with scale and north arrow. Nothing leaves Home Assistant.
  _map(cur, docked, dk, T) {
    const all = cur ? this._trk.concat([cur]) : this._trk; if (all.length < 4) return '';
    const la = all.reduce((a, p) => a + p[0], 0) / all.length, lo = all.reduce((a, p) => a + p[1], 0) / all.length, k = Math.cos(la * Math.PI / 180) * 111320, xy = all.map((p) => [(p[1] - lo) * k, -(p[0] - la) * 110540]), xs = xy.map((p) => p[0]), ys = xy.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const W = 320, H = 200, sc = Math.min(276 / Math.max(6, x1 - x0), 156 / Math.max(6, y1 - y0)), P = xy.map((p) => [W / 2 + (p[0] - (x0 + x1) / 2) * sc, H / 2 + (p[1] - (y0 + y1) / 2) * sc]), d = P.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
    let len = 0; for (let i = 1; i < xy.length; i++) len += Math.hypot(xy[i][0] - xy[i - 1][0], xy[i][1] - xy[i - 1][1]);
    const us = ((this._hass.config || {}).unit_system || {}).length === 'mi', f = us ? 3.2808 : 1, dist = us ? (len > 1609 ? `${LMS_NF(len / 1609.34, 1)} mi` : `${LMS_NF(len * f)} ft`) : len >= 1000 ? `${LMS_NF(len / 1000, 1)} km` : `${LMS_NF(len)} m`, last = P[P.length - 1], pv = P[P.length - 2] || last, a = Math.atan2(last[1] - pv[1], last[0] - pv[0]) * 180 / Math.PI, home = docked ? last : P[0], bar = [200, 100, 50, 20, 10, 5, 2].find((m) => m / f * sc < 110) || 2, bw = bar / f * sc;
    this._way = `${LMS_FILL(T.trk, LMS_DUR(this._hrs() * 60))}, ${dist}`;
    return `<div class="mu mh">${LMS_FILL(T.trk, LMS_DUR(this._hrs() * 60))} · ≈ ${LMS_U(dist)}</div><svg viewBox="0 0 ${W} ${H}" class="map"><defs><pattern id="${this._uid}p" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><rect width="28" height="28" fill="${dk ? '#234f2d' : '#69c06a'}"/><rect width="14" height="28" fill="${dk ? '#1d4426' : '#5db45f'}"/></pattern></defs><rect width="${W}" height="${H}" rx="14" fill="url(#${this._uid}p)"/><path d="${d}" fill="none" stroke="${dk ? '#3f8a4c' : '#a6e3a1'}" stroke-width="${Math.max(5, Math.min(16, 0.72 * sc)).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path d="${d}" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 4" opacity=".9"/>
<g transform="translate(${home[0].toFixed(1)},${home[1].toFixed(1)})"><rect x="-9" y="-9" width="18" height="18" rx="5" fill="#2c2e32" stroke="#fff" stroke-width="1.5"/><path d="M1,-6L-4,1H0L-1,6L4,-1H0Z" fill="#ffd54f"/></g>${docked ? '' : `<g transform="translate(${last[0].toFixed(1)},${last[1].toFixed(1)}) rotate(${a.toFixed(0)})">${dk ? '<path d="M6,0L34,-12V12Z" fill="#fff6c2" opacity=".5"/>' : ''}<rect x="-9" y="-6.5" width="18" height="13" rx="5" fill="#3b3f45" stroke="#fff" stroke-width="1.5"/><rect x="4" y="-3" width="3" height="6" rx="1" fill="#e8562f"/><circle r="10" fill="none" stroke="#fff" class="rp"/></g>`}
<g transform="translate(${W - 22},22)"><circle r="11" fill="#1b2a1e"/><path d="M0,-8L3.5,3L0,1L-3.5,3Z" fill="#ff6b6b"/><text y="9.5" text-anchor="middle" font-size="6" fill="#fff">N</text></g><g transform="translate(14,${H - 14})"><rect x="-4" y="-13" width="${(bw + 8).toFixed(0)}" height="19" rx="5" fill="#1b2a1e"/><path d="M0,1h${bw.toFixed(1)}" stroke="#fff" stroke-width="2"/><text x="${(bw / 2).toFixed(1)}" y="-3" text-anchor="middle" font-size="8" fill="#fff">${bar} ${us ? 'ft' : 'm'}</text></g></svg>`;
  }

  _render() {
    if (!this._hass) return; const h = this._hass, c = this._c, T = LMS_I18N[LMS_LANG(h)], esc = LMS_ESC, I = this._i, loc = LMS_LOC(h), n = (k) => LMS_NUM(h, I[k]), s = h.states[c.entity], off = !LMS_OK(s), now = new Date(), mo = now.getMonth(), south = Number((h.config || {}).latitude) < 0;
    const winter = off && (south ? mo >= 5 && mo <= 7 : mo >= 10 || mo <= 2), sun = h.states['sun.sun'], dark = !!sun && sun.state === 'below_horizon', lamp = I.lamp && LMS_OK(h.states[I.lamp]) ? h.states[I.lamp].state : '', lit = !off && lamp !== 'always_off' && (lamp === 'always_on' || dark), sv = off ? 'off' : s.state;
    const title = c.title != null ? c.title : LMS_NAME(h, c.entity), st = off ? (winter ? T.winter : T.gone) : LMS_TXT(h, c.entity), bat = n('battery'), txt = (k, no) => (I[k] && LMS_OK(h.states[I[k]]) && !no.test(h.states[I[k]].state) ? LMS_TXT(h, I[k]) : ''), err = txt('error', /^(no_error|none|off|ok|0)$/i), why = txt('reason', /^(none|not_applicable)$/i); this._label = [title, st, err].filter(Boolean).join(', ');
    const nx = I.next && LMS_OK(h.states[I.next]) ? new Date(h.states[I.next].state) : null, nt = nx && nx > now ? LMS_FILL(T.next, `${nx.toDateString() === now.toDateString() ? '' : nx.toLocaleDateString(loc, { weekday: 'long' }) + ', '}${LMS_CLOCK(h, nx)}`) : '';
    const t = I.tracker && h.states[I.tracker], cur = t && Number.isFinite(t.attributes.latitude) && Number.isFinite(t.attributes.longitude) ? [t.attributes.latitude, t.attributes.longitude] : null, map = !off && c.track !== false ? this._map(cur, sv === 'docked', dark, T) : '';
    const sf = Number(s && s.attributes.supported_features) || 0, B = (k, l, cls) => `<button data-s="${k}" class="${cls || ''}">${l}</button>`, acts = off ? '' : (sv === 'mowing' && sf & 2 ? B('pause', `⏸ ${T.pause}`) : sf & 1 ? B('start_mowing', `▶ ${T.start}`, 'pr') : '') + (sf & 4 && sv !== 'docked' ? B('dock', `🏠 ${T.home}`) : '');
    let stats = '';
    if (c.stats !== false) {
      const M = this._mon, u = (k) => esc(h.states[I[k]].attributes.unit_of_measurement || ''), H = (k) => (n(k) == null ? null : n(k) * this._h(I[k])), run = H('running'), km = n('distance'), cells = [[km == null ? null : `${LMS_NF(km)} ${km == null ? '' : u('distance')}`, T.distance], [H('cutting') == null ? null : `${LMS_NF(H('cutting'))} h`, T.cutting], [n('collisions') == null ? null : LMS_NF(n('collisions')), T.collisions], [n('cycles') == null ? null : LMS_NF(n('cycles')), T.cycles]].filter((x) => x[0]);
      const sum = M ? M.h.reduce((a, x) => a + x, 0) : 0, mx = M ? Math.max(1, ...M.h) : 1, name = (i, o) => new Date(2000, i, 1).toLocaleDateString(loc, { month: o }), sd = M ? M.d.reduce((a, x) => a + x, 0) : 0; this._bars = M ? `${T.month}: ${M.h.map((x, i) => `${name(i, 'long')} ${LMS_NF(x)}`).join(', ')}` : '';
      const bars = sum > 0 ? `<div class="mu"><b>${LMS_FILL(T.season, now.getFullYear())}</b>: ${T.cutting} ${LMS_U(`${LMS_NF(sum)} h`)}${sd > 0 && km != null ? ` · ${T.distance} ${LMS_U(`${LMS_NF(sd)} ${u('distance')}`)}` : ''}</div><div class="mu mh">${T.month}</div><svg viewBox="0 0 300 92" class="ch">${M.h.map((x, i) => { const b = 62 * x / mx, X = 6 + i * 24.5; return `<rect x="${X}" y="${(74 - b).toFixed(1)}" width="18" height="${Math.max(b, 0.8).toFixed(1)}" rx="3" fill="${x === mx ? '#2e9b57' : '#7cc98a'}"/>${x > 0 ? `<text x="${X + 9}" y="${(71 - b).toFixed(1)}">${LMS_NF(x)}</text>` : ''}<text x="${X + 9}" y="87" class="m">${esc(name(i, 'narrow'))}</text>`; }).join('')}</svg>` : '';
      const kmv = km == null ? null : km * ({ m: 0.001, mi: 1.609344 }[h.states[I.distance].attributes.unit_of_measurement] || 1), P = (v) => LMS_U(`${LMS_NF(v, v < 10 ? 1 : 0)} %`), fun = [run && n('collisions') ? LMS_FILL(T.bump, LMS_DUR(run * 60 / n('collisions'))) : '', run && H('searching') != null ? LMS_FILL(T.search, P(100 * H('searching') / run)) : '', kmv > 40 ? LMS_FILL(T.earth, P(kmv / 400.75)) : ''].filter(Boolean).join(' · ');
      if (cells.length || bars) stats = `<div class="sx">${bars}${cells.length ? `<div class="kp">${cells.map((x) => `<div><b>${LMS_U(x[0])}</b><span>${x[1]}</span></div>`).join('')}</div>` : ''}${fun ? `<div class="mu">${fun}</div>` : ''}</div>`;
    }
    this.shadowRoot.innerHTML = `<style>${LMS_CSS}
.hd{align-items:center;flex-wrap:nowrap}.pl{flex:none;max-width:50%;font-size:13px;font-weight:600;padding:3px 11px;border-radius:99px;background:var(--soft);overflow-wrap:anywhere}.pl.mowing{background:color-mix(in srgb,#43b96b 24%,transparent)}.pl.paused{background:color-mix(in srgb,#ffb300 24%,transparent)}.pl.error{background:color-mix(in srgb,#e53935 20%,transparent)}
.pic,.map{display:block;width:100%;height:auto;border-radius:14px}.pic{margin-top:8px;cursor:pointer}.mh{margin:12px 0 5px}.ro{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px}.ro i{flex:1;height:8px;border-radius:4px;background:var(--soft);overflow:hidden}.ro b{display:block;height:100%;border-radius:4px}.er{font-size:14px;font-weight:600;margin-top:8px;padding:6px 10px;border-radius:10px;background:color-mix(in srgb,#e53935 18%,transparent)}.in{margin-top:6px}
.ac{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}button.pr{background:#23774a;color:#fff}.sx{margin-top:14px;border-top:1px solid var(--line);padding-top:10px}.ch{display:block;width:100%}.ch text{font-size:8px;text-anchor:middle;fill:var(--mut)}.kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin:8px 0}.kp div{background:var(--soft);border-radius:10px;padding:7px 4px;text-align:center}.kp b{display:block;font-size:15px}.kp span{font-size:12px;overflow-wrap:anywhere}
.wb{animation:wb 1.1s ease-in-out infinite alternate}@keyframes wb{from{transform:translate(-1.2px,0)}to{transform:translate(1.2px,.8px)}}.cl{animation:cl .9s ease-out infinite}@keyframes cl{to{transform:translateY(-16px);opacity:0}}.sn{animation:sn 6s linear infinite}@keyframes sn{to{transform:translate(14px,205px)}}.tw{animation:tw 2.4s ease-in-out infinite}@keyframes tw{50%{opacity:.3}}.rp{animation:rp 1.8s ease-out infinite}@keyframes rp{to{transform:scale(1.8);opacity:0}}
</style><ha-card><div class="hd">${title === '' ? '<span></span>' : `<div class="ti">${esc(title)}</div>`}<div class="pl ${esc(sv)}">${esc(st)}</div></div>${this._scene({ off, winter, dark, s: sv, lit })}
${off ? `<div class="mu in">${T.off}</div>` : ''}${!off && bat != null ? `<div class="ro"><span title="${T.battery}">🔋 ${LMS_U(`${LMS_NF(bat)} %`)}</span><i><b style="width:${Math.max(0, Math.min(100, bat))}%;background:${bat < 20 ? '#e53935' : bat < 40 ? '#ffb300' : '#43b96b'}"></b></i></div>` : ''}${!off && err ? `<div class="er">⚠️ ${esc(err)}</div>` : ''}${!off && (why || nt) ? `<div class="mu in">${esc([why, nt].filter(Boolean).join(' · '))}</div>` : ''}${acts ? `<div class="ac">${acts}</div>` : ''}${map}${stats}</ha-card>`;
    this.shadowRoot.querySelector('.pic').addEventListener('click', () => LMS_MORE(this, c.entity)); this.shadowRoot.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => h.callService('lawn_mower', b.dataset.s, { entity_id: c.entity })));
  }
}
if (!customElements.get('lawn-mower-scene-card')) customElements.define('lawn-mower-scene-card', LawnMowerSceneCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'lawn-mower-scene-card')) window.customCards.push({ type: 'lawn-mower-scene-card', name: 'Lawn Mower Scene Card', description: 'Robot mower in the garden by day, by night and in winter, with its track and running totals', preview: true, documentationURL: 'https://github.com/matthiasnattke/lawn-mower-scene-card', getEntitySuggestion: (h, id) => (id.startsWith('lawn_mower.') ? { config: { type: 'custom:lawn-mower-scene-card', entity: id } } : null) });
console.info(`%c LAWN-MOWER-SCENE-CARD %c ${LMS_VERSION} `, 'color:#fff;background:#2e7d43;font-weight:700', 'color:#2e7d43;background:#fff');
{ const el = document.querySelector('home-assistant'); if (el && el.hass) LMS_LANG(el.hass); }
