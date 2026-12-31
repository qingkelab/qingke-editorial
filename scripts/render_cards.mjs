#!/usr/bin/env node
/**
 * qingke-editorial: render editorial HTML to per-page PNGs + one borderless PDF,
 * then run deterministic layout QA gates in the same pass.
 *
 * No npm dependencies. Needs Node >= 22 (built-in WebSocket) and a local Chrome/Chromium.
 *
 * Usage:
 *   node scripts/render_cards.mjs --html editorial.html --out dist
 *   node scripts/render_cards.mjs --html editorial.html --out dist --scale 1.5
 *
 * Options:
 *   --html <file>       HTML source (default: editorial.html)
 *   --out <dir>         output directory (default: dist)
 *   --pages-dir <dir>   PNG directory name inside out (default: pages)
 *   --pdf <name>        PDF filename inside out (default: editorial.pdf)
 *   --scale <n>         PNG pixel density factor (default: 1.5)
 *   --width <px>        expected page width (optional; otherwise detected)
 *   --height <px>       expected page height (optional; otherwise detected)
 *   --chrome <path>     Chrome/Chromium executable (optional; auto-detected)
 *   --no-png / --no-pdf skip an output for QA-only runs
 *   --max-void <px>     warning threshold for content-page spacer (default: 120)
 *   --max-edge-void <px> warning threshold for cover/closing spacer (default: 260)
 *   --strict            treat QA warnings as a failed run (exit code 2)
 *   --help
 *
 * PDF pages are derived from the .page boxes (one PDF page per .page).
 * Set QINGKE_DEBUG=1 to print phase timings to stderr.
 *
 * Exit codes: 0 = pass (warnings allowed), 2 = QA failure or strict warning,
 *             1 = structural error or script/runtime error.
 */

import fs from 'node:fs';
import os from 'node:os';
import net from 'node:net';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DEBUG = !!process.env.QINGKE_DEBUG;
const T0 = Date.now();
const mark = (label) => { if (DEBUG) console.error(`[debug] ${((Date.now() - T0) / 1000).toFixed(1)}s ${label}`); };

function parseArgs(argv) {
  const a = {};
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--help' || k === '-h') { a.help = true; continue; }
    if (!k.startsWith('--')) continue;
    const key = k.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) { a[key] = next; i++; }
    else a[key] = true;
  }
  return a;
}

const args = parseArgs(process.argv);
if (args.help) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^\/\*\*?/, '').replace(/^\s*\* ?/gm, ''));
  process.exit(0);
}
if (typeof WebSocket === 'undefined') {
  console.error('This script needs Node.js >= 22 (built-in WebSocket).');
  process.exit(1);
}

const htmlPath = path.resolve(String(args.html || 'editorial.html'));
if (!fs.existsSync(htmlPath)) { console.error(`HTML not found: ${htmlPath}`); process.exit(1); }
const outDir = path.resolve(String(args.out || 'dist'));
const pagesFolder = String(args['pages-dir'] || 'pages');
const pdfName = String(args.pdf || 'editorial.pdf');
const scale = Number(args.scale || 1.5);
const wantPng = !args['no-png'];
const wantPdf = !args['no-pdf'];
const maxVoid = Number(args['max-void'] || 120);
const maxEdgeVoid = Number(args['max-edge-void'] || 260);
const strict = !!args.strict;

function findChrome() {
  if (args.chrome) {
    if (fs.existsSync(String(args.chrome))) return String(args.chrome);
    throw new Error(`--chrome path not found: ${args.chrome}`);
  }
  const cands = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  for (const c of cands) if (fs.existsSync(c)) return c;
  throw new Error('Chrome/Chromium not found. Pass --chrome /path/to/chrome or set CHROME_PATH.');
}

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => {
      const port = s.address().port;
      s.close(() => resolve(port));
    });
  });
}

function httpJson(url, timeoutMs = 1500) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, (res) => {
      let d = '';
      res.on('data', (c) => { d += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(d)); } catch (e) { reject(e); }
      });
    });
    req.setTimeout(timeoutMs, () => req.destroy(new Error('timeout')));
    req.on('error', reject);
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launchChrome() {
  mark('launchChrome: start');
  const chrome = findChrome();
  const port = await freePort();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'qingke-editorial-'));
  const child = spawn(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--allow-file-access-from-files', '--remote-allow-origins=*',
    `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' });
  let lastErr;
  for (let i = 0; i < 50; i++) {
    try {
      await httpJson(`http://127.0.0.1:${port}/json/version`);
      const list = await httpJson(`http://127.0.0.1:${port}/json/list`);
      const page = list.find((t) => t.type === 'page') || list[0];
      if (!page?.webSocketDebuggerUrl) throw new Error('no page target');
      mark(`launchChrome: CDP ready (${chrome})`);
      return { port, child, profile, wsUrl: page.webSocketDebuggerUrl };
    } catch (e) { lastErr = e; await sleep(200); }
  }
  try { child.kill('SIGKILL'); } catch {}
  fs.rmSync(profile, { recursive: true, force: true });
  throw new Error(`Chrome did not expose CDP on port ${port}: ${lastErr?.message || lastErr}`);
}

let ws;
const pending = new Map();
let nextId = 0;
function cmd(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => {
      if (pending.has(id)) {
        pending.delete(id);
        reject(new Error(`CDP timeout: ${method}`));
      }
    }, 60000);
    pending.set(id, { resolve, reject, timer });
    try {
      ws.send(JSON.stringify({ id, method, params }));
    } catch (e) {
      clearTimeout(timer);
      pending.delete(id);
      reject(e);
    }
  });
}

const METRICS_EXPR = `(() => {
  const pages = [...document.querySelectorAll('.page')];
  const q = (p, sel) => p.querySelector(sel);
  const bottomOf = (el, pageRect) => {
    if (!el) return null;
    const kids = [...el.children].filter((k) => getComputedStyle(k).position !== 'absolute');
    if (!kids.length) return null;
    return Math.round(Math.max(...kids.map((k) => k.getBoundingClientRect().bottom - pageRect.top)));
  };
  const pageMarks = pages.map((p, i) => {
    const foot = q(p, '.foot');
    return { i: i + 1, foot: !!foot, mark: foot?.lastElementChild?.textContent?.trim() || null,
      head: !!q(p, '.runhead'), headMark: q(p, '.runhead')?.lastElementChild?.textContent?.trim() || null };
  });
  return pages.map((p, idx) => {
    const r = p.getBoundingClientRect();
    const foot = q(p, '.foot');
    const check = q(p, '.check');
    const guide = q(p, '.spacer');
    const lastCols = [...p.querySelectorAll('.cols')].pop();
    let mainBottom = null, marginBottom = null, colDiff = null;
    if (lastCols) {
      mainBottom = bottomOf(q(lastCols, '.main'), r);
      marginBottom = bottomOf(q(lastCols, '.margin'), r);
      if (mainBottom != null && marginBottom != null) colDiff = Math.abs(mainBottom - marginBottom);
    }
    return {
      index: idx + 1,
      className: p.className,
      x: Math.round(r.left + window.scrollX),
      y: Math.round(r.top + window.scrollY),
      width: Math.round(r.width),
      height: Math.round(r.height),
      overflowY: p.scrollHeight - p.clientHeight,
      overflowX: p.scrollWidth - p.clientWidth,
      spacer: guide ? Math.round(guide.getBoundingClientRect().height) : 0,
      check: !!check,
      runhead: !!q(p, '.runhead'),
      foot: !!foot,
      footLink: !!q(p, '.foot a[href]'),
      footBottom: foot ? Math.round(foot.getBoundingClientRect().bottom - r.top) : null,
      mainBottom, marginBottom, colDiff,
      marks: pageMarks[idx],
    };
  });
})()`;

const MEASURE_EXPR = `(() => {
  const pages = [...document.querySelectorAll('.page')];
  const svgClips = [];
  for (const svg of pages.flatMap((p) => [...p.querySelectorAll('svg')])) {
    if (svg.classList.contains('ink-defs')) continue;
    const s = svg.getBoundingClientRect();
    if (s.width === 0 || s.height === 0) continue;
    for (const t of svg.querySelectorAll('text')) {
      const r = t.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.left < s.left - 2 || r.right > s.right + 2 || r.top < s.top - 2 || r.bottom > s.bottom + 2) {
        svgClips.push((t.textContent || '').trim().slice(0, 32));
      }
    }
  }
  const orphanCells = [];
  for (const td of pages.flatMap((p) => [...p.querySelectorAll('table td, table th')])) {
    const range = document.createRange();
    range.selectNodeContents(td);
    const rects = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
    const lineMap = [];
    for (const r of rects) {
      if (!lineMap.some((l) => Math.abs(l.y - r.top) < 6)) lineMap.push({ y: r.top, w: 0 });
    }
    if (lineMap.length < 2) continue;
    for (const l of lineMap) l.w = rects.filter((r) => Math.abs(r.top - l.y) < 6).reduce((a, b) => a + b.width, 0);
    const last = lineMap.reduce((a, b) => (a.y > b.y ? a : b));
    const txt = (td.innerText || '').trim();
    if (last.w < 42 && txt.length > 5) orphanCells.push({ cell: txt.slice(0, 28), lastW: Math.round(last.w) });
  }
  const imagesOk = [...document.images].every((img) => img.complete && img.naturalWidth > 0);
  const fontsOk = document.fonts ? [...document.fonts].every((f) => f.status !== 'error') : true;
  return { svgClips, orphanCells, imagesOk, fontsOk, title: document.title };
})()`;

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const pagesDir = path.join(outDir, pagesFolder);
  if (wantPng) fs.mkdirSync(pagesDir, { recursive: true });

  mark('launching browser');
  const browser = await launchChrome();
  const cleanup = async () => {
    try { ws?.close(); } catch {}
    if (browser.child.exitCode === null && browser.child.signalCode === null) {
      try { browser.child.kill('SIGKILL'); } catch {}
      await new Promise((resolve) => {
        const timer = setTimeout(resolve, 2000);
        browser.child.once('exit', () => { clearTimeout(timer); resolve(); });
      });
    }
    try { fs.rmSync(browser.profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); } catch {}
  };
  try {
    ws = new WebSocket(browser.wsUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = () => reject(new Error('CDP WebSocket connection failed'));
    });
    mark('CDP socket open');
    ws.onmessage = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { resolve, reject, timer } = pending.get(m.id);
        pending.delete(m.id);
        clearTimeout(timer);
        if (m.error) reject(new Error(m.error.message || JSON.stringify(m.error)));
        else resolve(m.result);
      }
    };
    ws.onclose = () => {
      for (const { reject, timer } of pending.values()) {
        clearTimeout(timer);
        reject(new Error('CDP connection closed'));
      }
      pending.clear();
    };
    await cmd('Page.enable');
    await cmd('Emulation.setDeviceMetricsOverride', { width: 1200, height: 1600, deviceScaleFactor: 1, mobile: false });
    mark('Page.enable + viewport set');
    await cmd('Page.navigate', { url: pathToFileURL(htmlPath).href });
    mark('navigation requested');
    await sleep(800);
    await cmd('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = r; i.onerror = r; }))); })()`,
    });
    mark('fonts + images ready');
    await sleep(300);

    const raw = await cmd('Runtime.evaluate', { returnByValue: true, expression: METRICS_EXPR });
    if (raw.exceptionDetails) throw new Error(raw.exceptionDetails.text || 'metrics failed');
    const metrics = raw.result.value;
    if (!metrics.length) throw new Error('No .page elements found');
    const W = metrics[0].width, H = metrics[0].height;
    if (args.width && Number(args.width) !== W) throw new Error(`Page width is ${W}, but --width ${args.width} was given`);
    if (args.height && Number(args.height) !== H) throw new Error(`Page height is ${H}, but --height ${args.height} was given`);
    for (const m of metrics) {
      if (m.width !== W || m.height !== H) throw new Error(`All .page elements must share one size (found ${m.width}x${m.height} on page ${m.index})`);
    }
    await cmd('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await sleep(200);
    mark(`page size ${W}x${H}`);

    const measure = await cmd('Runtime.evaluate', { returnByValue: true, expression: MEASURE_EXPR });
    const mm = measure.result.value;
    const fresh = await cmd('Runtime.evaluate', { returnByValue: true, expression: METRICS_EXPR });
    mark('layout metrics collected');
    const pages = fresh.result.value;
    const N = pages.length;

    let hardFailures = [];
    let warnings = [];
    const expectedPng = new Set(pages.map((p) => `page-${String(p.index).padStart(2, '0')}.png`));
    const stalePages = fs.existsSync(pagesDir)
      ? fs.readdirSync(pagesDir).filter((f) => /^page-\d+\.png$/.test(f) && !expectedPng.has(f)).sort()
      : [];
    const reportPages = pages.map((p, idx) => {
      const isCover = /(^|\s)cover(\s|$)/.test(p.className);
      const isClosing = idx === N - 1;
      const isSingleCover = N === 1 && isCover;
      const isContent = !isCover && !isClosing;
      const expectedMark = `${idx + 1} / ${N}`;
      const issues = [];
      const warns = [];
      if (p.overflowY > 0) issues.push(`overflowY=${p.overflowY}px`);
      if (p.overflowX > 0) issues.push(`overflowX=${p.overflowX}px`);
      if (!p.foot) {
        if (!isSingleCover) issues.push('missing .foot');
      }
      else {
        if (p.footBottom > H + 1) issues.push(`.foot outside page (${p.footBottom}px)`);
        if (!isSingleCover && p.marks.mark !== expectedMark) issues.push(`foot page mark "${p.marks.mark}" != "${expectedMark}"`);
      }
      if (p.marks.head && p.marks.headMark !== expectedMark) issues.push(`runhead page mark "${p.marks.headMark}" != "${expectedMark}"`);
      if (isContent && !p.check) issues.push('content page missing .check self-check line');
      if (isContent && !p.marks.head) issues.push('content page missing .runhead');
      if (p.foot && !p.footLink) issues.push('footer has no clickable link');
      if (isContent && p.spacer > maxVoid) warns.push(`large bottom void ${p.spacer}px (soft target <= ${maxVoid}px)`);
      if ((isCover || isClosing) && p.spacer > maxEdgeVoid) warns.push(`large edge void ${p.spacer}px (soft target <= ${maxEdgeVoid}px)`);
      return { ...p, isCover, isClosing, isSingleCover, isContent, expectedMark, issues, warns };
    });
    if (!mm.imagesOk) hardFailures.push('one or more images failed to load');
    if (!mm.fontsOk) hardFailures.push('one or more fonts failed to load');
    if (mm.svgClips.length) hardFailures.push(`SVG text clipping: ${JSON.stringify(mm.svgClips.slice(0, 4))}`);
    if (mm.orphanCells.length) warnings.push(`table orphan cells: ${JSON.stringify(mm.orphanCells.slice(0, 4))}`);
    if (stalePages.length) warnings.push(`stale page images in ${path.join(outDir, pagesFolder)}: ${stalePages.join(', ')} (remove them or write to a clean --out directory)`);
    for (const p of reportPages) {
      for (const i of p.issues) hardFailures.push(`page ${p.index}: ${i}`);
      for (const w of p.warns) warnings.push(`page ${p.index}: ${w}`);
    }

    const failed = hardFailures.length > 0 || (strict && warnings.length > 0);
    for (const p of reportPages) {
      const status = p.issues.length ? 'FAIL' : p.warns.length ? 'WARN' : 'PASS';
      console.log(`[${status}] page ${p.index}/${N} ${p.width}x${p.height} overflow=${p.overflowY}/${p.overflowX} foot=${p.footBottom ?? '-'} spacer=${p.spacer} colDiff=${p.colDiff ?? '-'} check=${p.check ? 'yes' : 'no'} ${p.issues.concat(p.warns).join(' ; ')}`);
    }
    console.log(`[QA] ${failed ? 'FAIL' : 'PASS'}${strict && warnings.length && !hardFailures.length ? ' (strict: warnings)' : ''}  hardFailures=${hardFailures.length} warnings=${warnings.length}  images=${mm.imagesOk} fonts=${mm.fontsOk} svgClips=${mm.svgClips.length} orphanCells=${mm.orphanCells.length}`);
    if (hardFailures.length) for (const f of hardFailures) console.log(`  FAIL: ${f}`);
    if (warnings.length) for (const w of warnings) console.log(`  WARN: ${w}`);

    if (wantPng) {
      for (const p of pages) {
        const shot = await cmd('Page.captureScreenshot', {
          format: 'png', captureBeyondViewport: true,
          clip: { x: p.x, y: p.y, width: p.width, height: p.height, scale },
        });
        const fn = `page-${String(p.index).padStart(2, '0')}.png`;
        fs.writeFileSync(path.join(pagesDir, fn), Buffer.from(shot.data, 'base64'));
        console.log(`[PNG] ${path.join(pagesFolder, fn)}`);
      }
    }
    if (wantPdf) {
      // For fixed-page publications, the .page boxes define the PDF pages.
      // Inject print rules so a stale or different screen @page rule cannot split or resize pages.
      const printCss = [
        `@page { size: ${W}px ${H}px; margin: 0; }`,
        '@media print {',
        '  html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }',
        '  .page { break-after: page !important; page-break-after: always !important; break-inside: avoid !important; }',
        '  .page.qk-last-page { break-after: auto !important; page-break-after: auto !important; }',
        '}',
      ].join('\n');
      await cmd('Runtime.evaluate', {
        expression: `(() => {
          const pages = [...document.querySelectorAll('.page')];
          pages.forEach((p) => p.classList.remove('qk-last-page'));
          if (pages.length) pages[pages.length - 1].classList.add('qk-last-page');
          let style = document.getElementById('__qingke_print_override');
          if (!style) {
            style = document.createElement('style');
            style.id = '__qingke_print_override';
            document.head.appendChild(style);
          }
          style.textContent = ${JSON.stringify(printCss)};
        })()`,
      });
      await sleep(50);
      const pdf = await cmd('Page.printToPDF', {
        printBackground: true, preferCSSPageSize: false, displayHeaderFooter: false,
        paperWidth: W / 96, paperHeight: H / 96, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
      });
      fs.writeFileSync(path.join(outDir, pdfName), Buffer.from(pdf.data, 'base64'));
      console.log(`[PDF] ${pdfName} (${N} pages)`);
    }

    fs.writeFileSync(path.join(outDir, 'qa-report.json'), JSON.stringify({ html: htmlPath, width: W, height: H, pages: reportPages, imagesOk: mm.imagesOk, fontsOk: mm.fontsOk, svgClips: mm.svgClips, orphanCells: mm.orphanCells, stalePages, warnings, hardFailures }, null, 2));
    mark('exports and report complete');
    process.exitCode = failed ? 2 : 0;
  } finally {
    mark('cleanup: start');
    await cleanup();
    mark('cleanup: done');
  }
}

main().catch((err) => {
  cleanBrowserOnError(err);
});

function cleanBrowserOnError(err) {
  console.error(`[ERROR] ${err?.message || err}`);
  if (DEBUG) console.error(err?.stack || err);
  try { ws?.close(); } catch {}
  process.exit(1);
}
