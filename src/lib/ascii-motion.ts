/* eslint-disable */
// @ts-nocheck
/**
 * AsciiMotion — ported from char-animation-demo.netlify.app
 * Supports source: 'generator' (plasma | matrix | etc.)
 */

export interface AsciiMotionOptions {
  source?: 'noise' | 'generator' | 'video' | 'image' | 'text';
  src?: string | null;
  cols?: number;
  aspect?: number;
  ramp?: string;
  invert?: boolean;
  colorMode?: 'mono' | 'ramp' | 'full';
  fg?: string;
  bg?: string;
  bright?: number;
  contrast?: number;
  gamma?: number;
  genSpeed?: number;
  genScale?: number;
  genDensity?: number;
  genAmplitude?: number;
  genSpacing?: number;
  charDensity?: number;
  genShapeAspect?: number;
  noiseType?: string;
  noiseSpeed?: number;
  noiseScale?: number;
  noiseOctaves?: number;
  noisePersistence?: number;
  noiseContrast?: number;
  noise?: {
    mode?: string;
    type?: string;
    scale?: number;
    speed?: number;
    octaves?: number;
    persistence?: number;
    contrast?: number;
    strength?: number;
  } | null;
  generator?: 'plasma' | 'matrix' | 'particles' | 'starfield' | 'ripple' | 'fire' | 'vortex';
  genSeed?: number;
  fit?: boolean;
  fontSize?: number;
  responsive?: boolean;
  static?: boolean;
  autoStart?: boolean;
  targetFps?: number;
  onFrame?: (() => void) | null;
}

export interface AsciiMotionInstance {
  stop(): void;
  el: HTMLElement;
  opt: Required<AsciiMotionOptions>;
}

// ── Internals ─────────────────────────────────────────────────

const DEFAULTS: Required<AsciiMotionOptions> = {
  source: 'noise', src: null, text: null,
  cols: 120, aspect: 0.55, ramp: ' .:-=+*#%@', invert: false,
  colorMode: 'mono', fg: '#a3ff5a', bg: '#0b0b0c',
  bright: 0, contrast: 0, gamma: 1.0, edge: 0,
  genSpeed: 1.0, genScale: 1.0, genDensity: 1.0, genAmplitude: 1.0,
  genSpacing: 1, charDensity: 1.0, genShapeAspect: 1.0,
  noiseType: 'perlin', noiseSpeed: 0.6, noiseScale: 0.06,
  noiseOctaves: 4, noisePersistence: 0.5, noiseContrast: 1.0,
  noise: null,
  generator: 'matrix', genSeed: 1234,
  fit: true, fontSize: 11, responsive: true, static: false, autoStart: true,
  onFrame: null, targetFps: 30,
} as any;

function clamp(v: number, a: number, b: number) { return v < a ? a : v > b ? b : v; }

function hexToRgb(h: string) {
  const m = /^#([0-9a-f]{6})$/i.exec(h);
  if (!m) return { r: 255, g: 255, b: 255 };
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function makeRng(seed: number) {
  let s = seed >>> 0;
  return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function hash2(x: number, y: number) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function smooth(t: number) { return t * t * (3 - 2 * t); }

function valueNoise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const a = hash2(xi, yi), b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  const u = smooth(xf), v = smooth(yf);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

const GRAD2 = [[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
function gradNoise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  function dot(ix: number, iy: number, dx: number, dy: number) {
    const g = GRAD2[(hash2(ix, iy) * 8) | 0];
    return g[0] * dx + g[1] * dy;
  }
  const u = smooth(xf), v = smooth(yf);
  const a = dot(xi, yi, xf, yf);
  const b = dot(xi + 1, yi, xf - 1, yf);
  const c = dot(xi, yi + 1, xf, yf - 1);
  const d = dot(xi + 1, yi + 1, xf - 1, yf - 1);
  return clamp(((a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v + 1) / 2, 0, 1);
}

function noiseLayer(type: string, x: number, y: number, t: number): number {
  switch (type) {
    case 'value': return valueNoise(x, y + t);
    case 'perlin': return gradNoise(x, y + t);
    case 'simplex': return (gradNoise(x, y + t) + gradNoise(y + t * 0.7, x)) / 2;
    case 'wave': return 0.5 + 0.5 * Math.sin((x + y) * 0.5 + t * 2);
    case 'flow': return 0.5 + 0.5 * Math.sin(x + t) * Math.cos(y - t * 0.7);
    case 'plasma':
      return (Math.sin(x + t) + Math.sin((y + t) / 2) + Math.sin((x + y + t) / 2) +
              Math.sin(Math.sqrt(x * x + y * y) + t) + 4) / 8;
    case 'ridged': return clamp(1 - 2 * Math.abs(gradNoise(x, y + t) - 0.5), 0, 1);
    case 'turbulence': return Math.abs(gradNoise(x, y + t) - 0.5) * 2;
    default: return valueNoise(x, y + t);
  }
}

function noiseField(opt: any, x: number, y: number, t: number): number {
  const oct = Math.max(1, opt.noiseOctaves | 0);
  const per = opt.noisePersistence;
  let v = 0, a = 1, f = 1, sum = 0;
  for (let i = 0; i < oct; i++) {
    v += a * noiseLayer(opt.noiseType, x * f, y * f, t * f);
    sum += a; a *= per; f *= 2;
  }
  let r = sum > 0 ? v / sum : v;
  r = clamp((r - 0.5) * (opt.noiseContrast || 1) + 0.5, 0, 1);
  return r;
}

const _rampIdxCache = new Map<string, Map<string, number>>();
function getRampIdxMap(ramp: string) {
  let m = _rampIdxCache.get(ramp);
  if (m) return m;
  m = new Map();
  for (let i = 0; i < ramp.length; i++) {
    const ch = ramp[i];
    if (!m.has(ch)) m.set(ch, i);
  }
  _rampIdxCache.set(ramp, m);
  return m;
}

const _SIN_LUT_SIZE = 1024;
const _SIN_LUT_MASK = _SIN_LUT_SIZE - 1;
const _SIN_LUT_SCALE = _SIN_LUT_SIZE / (Math.PI * 2);
const _sinLUT = new Float32Array(_SIN_LUT_SIZE);
for (let i = 0; i < _SIN_LUT_SIZE; i++) {
  _sinLUT[i] = Math.sin((i / _SIN_LUT_SIZE) * Math.PI * 2);
}
function fastSin(x: number) {
  return _sinLUT[(x * _SIN_LUT_SCALE) & _SIN_LUT_MASK];
}

function pickChar(opt: any, b: number): string {
  const r = opt.invert ? 1 - b : b;
  const ramp = opt.ramp || ' .:-=+*#%@';
  const idx = clamp(Math.floor(r * (ramp.length - 1) + 0.0001), 0, ramp.length - 1);
  return ramp[idx];
}

const _rampLUTCache = new Map<string, string[]>();
function getRampLUT(fg: string, bg: string): string[] {
  const key = fg + '|' + bg;
  let lut = _rampLUTCache.get(key);
  if (lut) return lut;
  const fgC = hexToRgb(fg), bgC = hexToRgb(bg);
  lut = new Array(256);
  for (let i = 0; i < 256; i++) {
    const t = i / 255;
    lut[i] = 'rgb(' +
      ((bgC.r + (fgC.r - bgC.r) * t) | 0) + ',' +
      ((bgC.g + (fgC.g - bgC.g) * t) | 0) + ',' +
      ((bgC.b + (fgC.b - bgC.b) * t) | 0) + ')';
  }
  _rampLUTCache.set(key, lut);
  return lut;
}

const _fullColorCache = new Map<number, string>();
function pickColor(opt: any, b: number, r: number, g: number, bl: number): string {
  if (opt.colorMode === 'mono') return opt.fg;
  if (opt.colorMode === 'full') {
    const qr = (r | 0) & 0xF8, qg = (g | 0) & 0xF8, qb = (bl | 0) & 0xF8;
    const key = (qr << 16) | (qg << 8) | qb;
    let s = _fullColorCache.get(key);
    if (!s) { s = 'rgb(' + qr + ',' + qg + ',' + qb + ')'; _fullColorCache.set(key, s); }
    return s;
  }
  const lut = getRampLUT(opt.fg, opt.bg);
  const t = b < 0 ? 0 : b > 1 ? 1 : b;
  return lut[(t * 255) | 0];
}

interface Grid {
  cols: number;
  rows: number;
  chars: string[][];
  colors: string[][];
}

function ensureGrid(buf: Grid | null, cols: number, rows: number): Grid {
  if (buf && buf.cols === cols && buf.rows === rows) return buf;
  const chars: string[][] = new Array(rows);
  const colors: string[][] = new Array(rows);
  for (let y = 0; y < rows; y++) {
    chars[y] = new Array(cols);
    colors[y] = new Array(cols);
  }
  return { cols, rows, chars, colors };
}

function applyNoiseOverlay(opt: any, grid: Grid, t: number) {
  const n = opt.noise;
  if (!n || n.mode !== 'overlay') return;
  const ramp = opt.ramp;
  const rampN = ramp.length - 1;
  const blank = ramp[0];
  const sc = n.scale || 0.08;
  const tt = t * (n.speed || 1);
  const strength = (n.strength != null) ? n.strength : 0.5;
  const invStrength = 1 - strength;
  const nopt = {
    noiseType: n.type || 'value', noiseOctaves: n.octaves || 4,
    noisePersistence: (n.persistence != null) ? n.persistence : 0.5,
    noiseContrast: (n.contrast != null) ? n.contrast : 1,
  };
  const idxMap = getRampIdxMap(ramp);
  const isFull = opt.colorMode === 'full';
  const rows = grid.rows, cols = grid.cols;
  const chars = grid.chars, colors = grid.colors;
  const invRampN = 1 / Math.max(1, rampN);
  for (let y = 0; y < rows; y++) {
    const cRow = chars[y], colRow = colors[y];
    const ySc = y * sc;
    for (let x = 0; x < cols; x++) {
      const ch = cRow[x];
      if (ch === undefined || ch === blank) continue;
      const idx = idxMap.get(ch);
      if (idx === undefined) continue;
      const lum = idx * invRampN;
      const nz = noiseField(nopt, x * sc, ySc, tt);
      let newLum = lum * invStrength + nz * strength;
      if (newLum < 0) newLum = 0; else if (newLum > 1) newLum = 1;
      cRow[x] = ramp[Math.min(rampN, (newLum * rampN) | 0)];
      if (!isFull) colRow[x] = pickColor(opt, newLum, 0, 0, 0);
    }
  }
}

function makeGenState(opt: any, cols: number, rows: number) {
  const rand = makeRng(opt.genSeed | 0);
  const state: any = { cols, rows, rand, t: 0 };
  if (opt.generator === 'matrix') {
    state.drops = new Array(cols).fill(0).map(() => rand() * rows);
    state.speed = new Array(cols).fill(0).map(() => 0.3 + rand() * 0.8);
  }
  return state;
}

function generatorFrame(opt: any, gen: any, gridBuf: Grid | null): Grid {
  const cols = gen.cols, rows = gen.rows, t = gen.t;
  const ramp = opt.ramp, rampN = ramp.length - 1;
  const amp = opt.genAmplitude || 1;
  const spacing = Math.max(1, opt.genSpacing | 0);
  const grid = ensureGrid(gridBuf, cols, rows);
  const chars = grid.chars, colors = grid.colors;
  const blankCh = ramp[0];
  const blankCol = opt.bg;
  for (let y = 0; y < rows; y++) {
    const cR = chars[y], colR = colors[y];
    for (let x = 0; x < cols; x++) { cR[x] = blankCh; colR[x] = blankCol; }
  }
  if (opt.generator === 'plasma') {
    const sc = 0.1 / (opt.genScale || 1);
    for (let y = 0; y < rows; y += spacing) {
      const cR = chars[y], colR = colors[y];
      const ySc = y * sc;
      const ySc2 = ySc / 2;
      const ySq = y * y;
      for (let x = 0; x < cols; x += spacing) {
        const xSc = x * sc;
        const v = fastSin(xSc + t)
                + fastSin(ySc2 + t * 0.5)
                + fastSin((xSc + ySc + t) * 0.5)
                + fastSin(Math.sqrt(x * x + ySq) * sc + t);
        let lum = ((v + 4) * 0.125) * amp;
        if (lum < 0) lum = 0; else if (lum > 1) lum = 1;
        cR[x] = pickChar(opt, lum);
        colR[x] = pickColor(opt, lum, 0, 0, 0);
      }
    }
  } else if (opt.generator === 'matrix') {
    const tailLen = Math.max(4, Math.floor(12 * amp));
    for (let x = 0; x < cols; x += spacing) {
      gen.drops[x] += gen.speed[x] * 0.5;
      const head = gen.drops[x] % rows;
      for (let k = 0; k < tailLen; k++) {
        const y = ((head - k) + rows * 10) % rows;
        const lum2 = 1 - k / tailLen;
        chars[y | 0][x] = ramp[Math.min(rampN, Math.floor(lum2 * rampN + 0.001))];
        colors[y | 0][x] = pickColor(opt, lum2, 0, 0, 0);
      }
    }
  }
  return grid;
}

let _mountCount = 0;
const PHASE_STEP_MS = 14;

export function mount(
  target: string | HTMLElement,
  userOpt?: AsciiMotionOptions
): AsciiMotionInstance {
  const el = typeof target === 'string'
    ? (document.querySelector(target) as HTMLElement)
    : target;
  if (!el) throw new Error('AsciiMotion: target not found');

  const opt: any = Object.assign({}, DEFAULTS, userOpt || {});
  const _phaseOffsetMs = (_mountCount++ * PHASE_STEP_MS);
  let _curCols = opt.cols, _curRows = 30;

  el.style.background = opt.bg;
  el.style.color = opt.fg;
  el.style.fontFamily = 'ui-monospace, "SF Mono", "Menlo", "Consolas", monospace';
  el.style.fontSize = (opt.fontSize || 11) + 'px';
  el.style.lineHeight = '1';
  el.style.whiteSpace = 'pre';
  el.style.overflow = 'hidden';
  el.style.display = 'flex';
  el.style.alignItems = 'center';
  el.style.justifyContent = 'center';
  el.style.userSelect = 'none';

  const pre = document.createElement('pre');
  pre.style.margin = '0';
  pre.style.font = 'inherit';
  pre.style.color = 'inherit';
  pre.style.background = 'transparent';
  pre.style.whiteSpace = 'pre';
  el.innerHTML = '';
  el.appendChild(pre);

  let rafId: ReturnType<typeof setTimeout> | null = null;
  let stopped = false;
  let genState: any = null;
  let _gridBuf: Grid | null = null;
  let _lastHtml = '';
  const _needEscape = /[&<>]/.test(opt.ramp || '');
  let startT = performance.now();

  let _charPx: { w: number; h: number } | null = null;
  function measureCharPx() {
    if (_charPx) return _charPx;
    const probe = document.createElement('span');
    probe.textContent = 'M'.repeat(40);
    probe.style.font = 'inherit';
    probe.style.position = 'absolute';
    probe.style.visibility = 'hidden';
    probe.style.whiteSpace = 'pre';
    el.appendChild(probe);
    const w = probe.getBoundingClientRect().width / 40;
    const h = probe.getBoundingClientRect().height;
    probe.remove();
    _charPx = { w: w || 6.6, h: h || 11 };
    return _charPx;
  }

  function computeColsRows() {
    const r = el.getBoundingClientRect();
    const W = r.width || 800, H = r.height || 450;
    if (opt.responsive !== false) {
      const cp = measureCharPx();
      return {
        cols: Math.max(8, Math.floor(W / cp.w)),
        rows: Math.max(6, Math.floor(H / cp.h)),
      };
    }
    const cols2 = opt.cols;
    const rows2 = Math.max(8, Math.floor((H / W) * cols2 / opt.aspect));
    return { cols: cols2, rows: rows2 };
  }

  function renderText(grid: Grid) {
    if (!grid) return;
    const _unsafeRe = /[&<>]/g;
    function _unsafeFn(c: string) {
      return c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;';
    }
    if (opt.colorMode === 'mono') {
      const lines = [];
      for (let y = 0; y < grid.rows; y++) lines.push(grid.chars[y].join(''));
      const txt = lines.join('\n');
      if (txt !== _lastHtml) { pre.textContent = txt; _lastHtml = txt; }
    } else {
      const rows2 = grid.rows;
      const parts: string[] = [];
      const segBuf: string[] = [];
      for (let y = 0; y < rows2; y++) {
        const colsArr = grid.colors[y];
        const charsArr = grid.chars[y];
        const cols2 = grid.cols;
        let runColor = colsArr[0];
        segBuf.length = 0;
        segBuf.push(charsArr[0]);
        for (let x = 1; x < cols2; x++) {
          const c = colsArr[x];
          if (c === runColor) {
            segBuf.push(charsArr[x]);
          } else {
            let seg = segBuf.join('');
            if (_needEscape) seg = seg.replace(_unsafeRe, _unsafeFn);
            parts.push('<span style="color:', runColor, '">', seg, '</span>');
            runColor = c;
            segBuf.length = 0;
            segBuf.push(charsArr[x]);
          }
        }
        if (segBuf.length) {
          let seg = segBuf.join('');
          if (_needEscape) seg = seg.replace(_unsafeRe, _unsafeFn);
          parts.push('<span style="color:', runColor, '">', seg, '</span>');
        }
        parts.push('\n');
      }
      const html = parts.join('');
      if (html !== _lastHtml) { pre.innerHTML = html; _lastHtml = html; }
    }
  }

  let _lastFrameAt = -_phaseOffsetMs;
  const targetFps = opt.targetFps || 30;
  const FRAME_INTERVAL = 1000 / targetFps;
  let _crCache: { cols: number; rows: number } | null = null;
  let _crAt = 0;
  function getColsRowsThrottled(now: number) {
    if (_crCache && now - _crAt < 250) return _crCache;
    _crCache = computeColsRows();
    _crAt = now;
    return _crCache;
  }

  function frame() {
    if (stopped) return;
    const now = performance.now();
    _lastFrameAt = now;
    const t = (now - startT) / 1000;
    const cr = getColsRowsThrottled(now);
    if (cr.cols !== _curCols || cr.rows !== _curRows) {
      _curCols = cr.cols; _curRows = cr.rows;
      opt.cols = cr.cols;
      genState = null;
      _gridBuf = null;
      _lastHtml = '';
    }
    if (opt.source === 'generator') {
      if (!genState) genState = makeGenState(opt, _curCols, _curRows);
      genState.t += (1 / 30) * (opt.genSpeed || 1);
      const g = generatorFrame(opt, genState, _gridBuf);
      _gridBuf = g;
      applyNoiseOverlay(opt, g, t);
      renderText(g);
    }
    if (!opt.static) scheduleNextFrame();
  }

  function scheduleNextFrame() {
    const now = performance.now();
    const wait = FRAME_INTERVAL - (now - _lastFrameAt);
    if (wait <= 0) rafId = setTimeout(frame, 0);
    else rafId = setTimeout(frame, wait);
  }

  function start() {
    stopped = false;
    startT = performance.now();
    rafId = setTimeout(frame, 0);
  }

  if (opt.autoStart) start();

  if (typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver((entries) => {
      const visible = entries[0].isIntersecting;
      if (visible && stopped) {
        stopped = false;
        _lastFrameAt = 0;
        rafId = setTimeout(frame, 0);
      } else if (!visible && !stopped) {
        stopped = true;
        if (rafId) clearTimeout(rafId);
      }
    }, { threshold: 0.01 });
    io.observe(el);
  }

  return {
    stop() { stopped = true; if (rafId) clearTimeout(rafId); },
    el,
    opt,
  };
}
