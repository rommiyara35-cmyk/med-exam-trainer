import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const REPO = '/Users/rommiyara/.gemini/antigravity/scratch/med-exam-trainer';
const OUT_DIR = '/Users/rommiyara/.gemini/antigravity/brain/57180900-b7c6-46ee-ba20-c738231ed47b/scratch/e2e_wave4a';
const PROFILE_DIR = '/Users/rommiyara/.gemini/antigravity/brain/57180900-b7c6-46ee-ba20-c738231ed47b/scratch/chrome_wave4a_profile';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.rmSync(PROFILE_DIR, { recursive: true, force: true });
fs.mkdirSync(PROFILE_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.css': 'text/css; charset=utf-8',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const full = path.resolve(REPO, rel);
  if (!full.startsWith(REPO) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(full);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(full).pipe(res);
});

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}/`;

const chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--window-size=430,932',
  `--user-data-dir=${PROFILE_DIR}`,
  '--remote-debugging-port=0',
  'about:blank',
], { stdio: ['ignore', 'pipe', 'pipe'] });

const wsUrl = await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Chrome DevTools timeout')), 15000);
  let buf = '';
  const onData = (chunk) => {
    buf += chunk.toString();
    const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
    if (m) {
      clearTimeout(timer);
      resolve(m[1]);
    }
  };
  chrome.stderr.on('data', onData);
  chrome.stdout.on('data', onData);
});

const targetsRes = await fetch(wsUrl.replace('ws://', 'http://').replace(/\/devtools\/browser\/.*/, '/json/list'));
const targets = await targetsRes.json();
const pageWsUrl = targets.find(t => t.type === 'page')?.webSocketDebuggerUrl;
if (!pageWsUrl) throw new Error('No page target found');

const ws = new WebSocket(pageWsUrl);
await new Promise(res => ws.addEventListener('open', res, { once: true }));

let msgId = 0;
const pending = new Map();
const consoleErrors = [];
const pageExceptions = [];

ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  } else if (msg.method === 'Runtime.exceptionThrown') {
    pageExceptions.push(msg.params.exceptionDetails?.text || JSON.stringify(msg.params));
  } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
    consoleErrors.push(msg.params.args.map(a => a.value || a.description).join(' '));
  }
});

function cdp(method, params = {}) {
  const id = ++msgId;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

async function evalJs(expression) {
  const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) {
    throw new Error('JS eval exception: ' + JSON.stringify(r.exceptionDetails));
  }
  return r.result?.value;
}

const BAD_TEXT_RE = '(\\\\(?:frac|text|Delta|mu|sigma|implies|gg|circ|propto|sqrt)|\\bNaN\\b|\\bundefined\\b|\\*E\\.\\s*coli\\*|\\*de novo\\*|10\\^13|[\\uE000-\\uE4FF])';
const BAD_BIDI_RE = '(?:[⁺²³⁴⁻]+Ca|(?<!F)[₀-₉]+F|\\[ᵢP\\]|\\(4,5\\)PI|(?<!\\d)30\\.5-|54\\.\\.-46-|⁴⁻ATP|[¹²³⁰-⁹⁻⁺]+~?10|8\\/1 טרימרי|מותיר 8\\/1|⁴⁻~10)';

const SVG_CHECK_HELPER = `
  function checkSvgsInRoot(root, chId) {
    const svgs = [...root.querySelectorAll('svg')];
    const isModernWave = chId.startsWith('cell-biology-ch-') || chId.startsWith('molecular-biology-ch-') || /^biochemistry-ch-0[1-7]$/.test(chId);
    return svgs.map((s, idx) => {
      const r = s.getBoundingClientRect();
      const stxt = s.textContent || '';
      const badSvg = /font-size=|textLength=|lengthAdjust=/.test(stxt);
      const hasRootLtr = isModernWave && (/direction\\s*:\\s*ltr/i.test(s.getAttribute('style') || '') || s.style.direction === 'ltr');
      const hebTextLengthCount = [...s.querySelectorAll('text')].filter(t => /[\\u0590-\\u05FF]/.test(t.textContent || '') && t.hasAttribute('textLength')).length;
      const overflowTexts = isModernWave ? [...s.querySelectorAll('text')].map(t => {
        try { const bb = t.getBBox(); return (bb.x < 1 || (bb.x + bb.width) > 329) ? { txt: t.textContent, x: Math.round(bb.x), r: Math.round(bb.x + bb.width) } : null; } catch { return null; }
      }).filter(Boolean) : [];
      const allRects = [...s.querySelectorAll('rect')].map(el => ({
        x: parseFloat(el.getAttribute('x') || 0),
        y: parseFloat(el.getAttribute('y') || 0),
        w: parseFloat(el.getAttribute('width') || 0),
        h: parseFloat(el.getAttribute('height') || 0),
        fill: el.getAttribute('fill') || ''
      })).filter(b => !(b.x <= 2 && b.y <= 2 && b.w >= 320));
      const leafRects = allRects.filter(b =>
        b.w <= 160 && b.h <= 95 && b.fill !== 'none' &&
        !allRects.some(other => other !== b && other.x > b.x && other.y > b.y && (other.x + other.w) < (b.x + b.w) && (other.y + other.h) < (b.y + b.h))
      );
      const allTextBoxes = [...s.querySelectorAll('text')].map(t => {
        try { const bb = t.getBBox(); return { txt: t.textContent || '', x: bb.x, y: bb.y, w: bb.width, h: bb.height }; } catch { return null; }
      }).filter(Boolean);
      const innerBoxOverflows = [];
      const textOverlaps = [];
      if (isModernWave) {
        const innerBoxes = allRects.filter(b => b.w >= 40 && b.h >= 18);
        for (const tb of allTextBoxes) {
          const cx = tb.x + tb.w / 2;
          const cy = tb.y + tb.h / 2;
          const enclosing = innerBoxes
            .filter(b => cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h)
            .sort((a, b) => (a.w * a.h) - (b.w * b.h))[0];
          if (enclosing && (tb.x < enclosing.x + 0.5 || (tb.x + tb.w) > (enclosing.x + enclosing.w - 0.5))) {
            innerBoxOverflows.push({ txt: tb.txt, tx: +tb.x.toFixed(1), tr: +(tb.x + tb.w).toFixed(1), bx: enclosing.x, br: enclosing.x + enclosing.w });
          }
        }
        for (let i = 0; i < allTextBoxes.length; i++) {
          for (let j = i + 1; j < allTextBoxes.length; j++) {
            const a = allTextBoxes[i], b = allTextBoxes[j];
            const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
            const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
            if (ox > 3 && oy > 3) {
              textOverlaps.push({ a: a.txt, b: b.txt, ox: +ox.toFixed(1), oy: +oy.toFixed(1) });
            }
          }
        }
      }
      const arrowOverlaps = [];
      if (isModernWave) {
        for (const ln of s.querySelectorAll('line[marker-end]')) {
          const x1 = parseFloat(ln.getAttribute('x1') || 0), y1 = parseFloat(ln.getAttribute('y1') || 0);
          const x2 = parseFloat(ln.getAttribute('x2') || 0), y2 = parseFloat(ln.getAttribute('y2') || 0);
          for (const b of leafRects) {
            const insidePt = (px, py) => px > b.x + 1 && px < b.x + b.w - 1 && py > b.y + 1 && py < b.y + b.h - 1;
            const crossesX = Math.abs(y1 - y2) <= 2 && y1 > b.y + 2 && y1 < b.y + b.h - 2 && Math.min(x1, x2) < b.x + 1 && Math.max(x1, x2) > b.x + b.w - 1;
            const crossesY = Math.abs(x1 - x2) <= 2 && x1 > b.x + 2 && x1 < b.x + b.w - 2 && Math.min(y1, y2) < b.y + 1 && Math.max(y1, y2) > b.y + b.h - 1;
            if (insidePt(x1, y1) || insidePt(x2, y2) || crossesX || crossesY) {
              arrowOverlaps.push({ x1, y1, x2, y2, box: { x: b.x, y: b.y, w: b.w, h: b.h } });
            }
          }
        }
      }
      return { idx, w: Math.round(r?.width || 0), h: Math.round(r?.height || 0), badSvg, hasRootLtr, hebTextLengthCount, overflowTexts, arrowOverlaps, innerBoxOverflows, textOverlaps };
    });
  }
`;

try {
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: 430, height: 932, deviceScaleFactor: 2, mobile: true });

  await cdp('Page.navigate', { url: baseUrl });
  await new Promise(r => setTimeout(r, 1500));

  const runtimeCheck = await evalJs(`(() => {
    const wave4aIds = [
      'lesson_biochemistry-ch-01','lesson_biochemistry-ch-02','lesson_biochemistry-ch-03',
      'lesson_biochemistry-ch-04','lesson_biochemistry-ch-05','lesson_biochemistry-ch-06','lesson_biochemistry-ch-07'
    ];
    const wave3Ids = [
      'lesson_molecular-biology-ch-01','lesson_molecular-biology-ch-04','lesson_molecular-biology-ch-05',
      'lesson_molecular-biology-ch-06','lesson_molecular-biology-ch-07','lesson_molecular-biology-ch-08','lesson_molecular-biology-ch-09'
    ];
    const wave2bIds = ['lesson_cell-biology-ch-16','lesson_cell-biology-ch-17','lesson_cell-biology-ch-18','lesson_cell-biology-ch-19'];
    const wave2aIds = ['lesson_cell-biology-ch-10','lesson_cell-biology-ch-12','lesson_cell-biology-ch-13','lesson_cell-biology-ch-14','lesson_cell-biology-ch-15'];
    const wave1Ids = ['lesson_physiology-ch-02','lesson_physiology-ch-04','lesson_physiology-ch-05','lesson_physiology-ch-06','lesson_physiology-ch-12'];
    return {
      lessonsCount: LESSONS.length,
      questionsCount: QUESTIONS.length,
      sbsCount: Object.keys(STEP_BY_STEP_PILOTS).length,
      taughtCount: Object.keys(PILOT_TAUGHT_QUESTIONS).length,
      renderers: Object.keys(window.WAVE_DIAGRAM_RENDERERS || {}).length,
      all4aInSbs: wave4aIds.every(id => !!STEP_BY_STEP_PILOTS[id]),
      all4aInTaught: wave4aIds.every(id => !!PILOT_TAUGHT_QUESTIONS[id]),
      all4aInReady: wave4aIds.every(id => ACTIVE_LEARN_AUDIT.readyLessonIds.includes(id)),
      readyLen: ACTIVE_LEARN_AUDIT.readyLessonIds.length,
      telegraphicLen: ACTIVE_LEARN_AUDIT.telegraphicKeyPointLessonIds.length,
      missingLen: ACTIVE_LEARN_AUDIT.missingLessonChapterIds.length,
      none4aInTelegraphic: wave4aIds.every(id => !ACTIVE_LEARN_AUDIT.telegraphicKeyPointLessonIds.includes(id)),
      wave3Preserved: wave3Ids.every(id => !!STEP_BY_STEP_PILOTS[id]),
      wave2bPreserved: wave2bIds.every(id => !!STEP_BY_STEP_PILOTS[id]),
      wave2aPreserved: wave2aIds.every(id => !!STEP_BY_STEP_PILOTS[id]),
      wave1Preserved: wave1Ids.every(id => !!STEP_BY_STEP_PILOTS[id]),
      fcTotalCards: JSON.parse(localStorage.getItem('medexam2_flashcards'))?.decks?.reduce((a, d) => a + d.cards.length, 0) || 0,
    };
  })()`);
  console.log('Runtime Wave 4A check:', JSON.stringify(runtimeCheck));
  for (const [k, v] of Object.entries(runtimeCheck)) {
    if (k === 'missingLen') {
      if (v !== 0) throw new Error('missingLessonChapterIds not empty!');
    } else if (v === false || v === 0) {
      throw new Error('Runtime assertion failed on ' + k);
    }
  }
  if (
    runtimeCheck.lessonsCount !== 40 ||
    runtimeCheck.questionsCount !== 509 ||
    runtimeCheck.sbsCount < 28 ||
    runtimeCheck.taughtCount < 28 ||
    runtimeCheck.renderers < 139 ||
    runtimeCheck.readyLen !== 32 ||
    runtimeCheck.telegraphicLen !== 8 ||
    runtimeCheck.fcTotalCards !== 1073
  ) {
    throw new Error('Unexpected counts: ' + JSON.stringify(runtimeCheck));
  }

  const rtlChecks = await evalJs(`(() => {
    const tests = [
      // Wave 2B + Wave 3 regression checks:
      ['Ca²⁺-ו cAMP', '<bdi dir="ltr" style="white-space:nowrap">Ca²⁺</bdi>-ו'],
      ['במכונת F₁F₀ ATP synthase', '<bdi dir="ltr">F₁F₀ ATP synthase</bdi>'],
      ['יחס [ATP]/[ADP][Pᵢ] גבוה', '<bdi dir="ltr" style="white-space:nowrap">[ATP]/[ADP][Pᵢ]</bdi>'],
      ['מפל E\\\'₀ (NADH -320 mV → O₂ +820 mV; ΔG₀ = -n(0.096)ΔE\\\'₀) בסופרקומפלקס', '<bdi dir="ltr">(NADH -320 mV → O₂ +820 mV;'],
      ['מונע O₂•–, חסום', '<bdi dir="ltr" style="white-space:nowrap">O₂•–</bdi>,'],
      ['במצב אחיד: Cc(−) = Cc(+)', 'במצב אחיד: <bdi dir="ltr"><bdi dir="ltr" style="white-space:nowrap">Cc(−)</bdi> = <bdi dir="ltr" style="white-space:nowrap">Cc(+)</bdi></bdi>'],
      ['מתח מתיחה פי 3 (PDF pp. 988–997).', 'פי <bdi dir="ltr" style="white-space:nowrap">3</bdi> <bdi dir="ltr">(PDF pp. 988–997)</bdi>.'],
      ['מנגנון CRISPR–Cas ו-5mC מוביל', '<bdi dir="ltr" style="white-space:nowrap">CRISPR–Cas</bdi>'],
      ['נוסחת 0.61 λ / (n sin θ) וקואופרטיביות h≫1', '0.61 λ / (n sin θ)'],
      // Wave 4A assertions:
      ['נוסחה ΔG = ΔH − TΔS בתא', '<bdi dir="ltr"><bdi dir="ltr">ΔG = ΔH</bdi> − TΔS</bdi>'],
      ['חישוב pH = pKa − 1 בבופר', '<bdi dir="ltr"><bdi dir="ltr">pH = pKa</bdi> − 1</bdi>'],
      ['יון Fe²⁺ בקבוצת Heme', '<bdi dir="ltr" style="white-space:nowrap">Fe²⁺</bdi>'],
      ['דו-סוכר Glc(α1→4)Glc ומלטוז', 'Glc(α1→4)Glc'],
      // Wave 4A visual-audit BiDi assertions:
      ['נוסחה כללית (CH₂O)ₙ של סוכר', '<bdi dir="ltr" style="white-space:nowrap">(CH₂O)ₙ</bdi>'],
      ['נוסחה (CH₂O)n של פחמימה', '<bdi dir="ltr" style="white-space:nowrap">(CH₂O)n</bdi>'],
      ['משוואה 1/V₀ = (Km/Vmax)(1/[S]) + 1/Vmax בגרף', '1/V₀ = <bdi dir="ltr" style="white-space:nowrap">(Km/Vmax)</bdi>(1/<bdi dir="ltr" style="white-space:nowrap">[S]</bdi>) + 1/Vmax</bdi>'],
      ['גליצין pI = ½(pK₁ + pK₂) = ½(2.34+9.60) = 5.97', '<bdi dir="ltr">pI = ½(pK₁ + pK₂) = ½(2.34+9.60) = 5.97</bdi>'],
      ['בגליצין pI = 1/2(2.34 + 9.60) = 5.97', '<bdi dir="ltr">pI = 1/2(2.34 + 9.60) = 5.97</bdi>'],
      ['מכפלה Kw = (55.5 M)(1.8 × 10⁻¹⁶ M) = 10⁻¹⁴ M²', '<bdi dir="ltr">Kw = <bdi dir="ltr">(55.5 M)</bdi>(1.8 × 10⁻¹⁶ M) = 10⁻¹⁴ M²</bdi>'],
      ['יחס של 20:1 בדם', '<bdi dir="ltr" style="white-space:nowrap">20:1</bdi>'],
      ['עם P₅₀ = 0.26 kPa במיוגלובין', '<bdi dir="ltr">P₅₀ = 0.26 kPa</bdi>'],
      ['בליבה (ε ≈ 4) מול מים (ε ≈ 80)', '<bdi dir="ltr">(ε ≈ 4)</bdi>'],
      ['במים (ε ≈ 80) קוטביים', '<bdi dir="ltr">(ε ≈ 80)</bdi>'],
      ['קונפיגורציה ω = trans יציבה', '<bdi dir="ltr">ω = trans</bdi>'],
      ['בתא ~−50 kJ/mol של אנרגיה', '<bdi dir="ltr">~−50 kJ/mol</bdi>'],
      ['ציטוזול ~7.0–7.4 ביונק', '<bdi dir="ltr" style="white-space:nowrap">~7.0–7.4</bdi>'],
      ['מחסום ΔG‡ יורד', '<bdi dir="ltr" style="white-space:nowrap">ΔG‡</bdi>'],
      ['הקשר C—N מישורי', '<bdi dir="ltr" style="white-space:nowrap">C—N</bdi>'],
      ['יציב ב-5–65 kJ/mol בלבד', '<bdi dir="ltr">5–65 kJ/mol</bdi>'],
      ['מדד ([S]₀.₅) וגם [S]₀.₅', '<bdi dir="ltr" style="white-space:nowrap">([S]₀.₅)</bdi>'],
      ['וגם [S]₀.₅ בסיגמואיד', '<bdi dir="ltr" style="white-space:nowrap">[S]₀.₅</bdi>'],
    ];
    return tests.map(([inp, exp]) => {
      const out = formatRTL(inp, false);
      return { inp, exp, out, ok: out.includes(exp) && !/[\\uE000-\\uE4FF]/.test(out) };
    });
  })()`);
  console.log('formatRTL checks:', rtlChecks.length, 'passed=', rtlChecks.every(t => t.ok));
  for (const t of rtlChecks) {
    if (!t.ok) throw new Error('formatRTL assertion failed: ' + JSON.stringify(t));
  }

  const svgLtrChecks = await evalJs(`(() => {
    const fn = window.WAVE_SVG_HELPERS?.isolateSvgLtr;
    if (!fn) return { missing: true };
    return {
      frac: fn('ALPS: מוטנט מותיר 1/8 תקין'),
      reynolds: fn('פיזיקה Re~10⁻⁴ ומונע 8/1'),
      auroraLow: fn('מתח נמוך ← Aurora-B מזרחן Ndc80 ← ניתוק'),
      primePol: fn('קוטביות 5′→3′ ו-3′–OH'),
      gibbs: fn('משוואת גיבס ΔG = ΔH − TΔS בתא'),
      pkaMinus: fn('גבול pH = pKa − 1 בבופר'),
      tildeNeg: fn('בתא (Q=5×10⁻⁴): ~−50 kJ/mol'),
      cBond: fn('אופי כפול חלקי: C—N קצר'),
      actBar: fn('אנזים מוריד רק את ΔG‡!'),
      lbEq: fn('עקום 1/V₀ = (Km/Vmax)(1/[S]) + 1/Vmax בגרף'),
      piEq: fn('נקודה pI = ½(pK₁ + pK₂) = ½(2.34+9.60) = 5.97'),
      kwEq: fn('מים Kw = [H⁺][OH⁻] = (55.5 M)(1.8×10⁻¹⁶ M) = 10⁻¹⁴ M²'),
      ch2o: fn('סוכר (CH₂O)ₙ כללי'),
      p50: fn('יחס 20:1 עם P₅₀ = 0.26 kPa במיוגלובין'),
    };
  })()`);
  if (
    svgLtrChecks.missing ||
    !svgLtrChecks.frac.includes('>1/8</tspan>') ||
    !svgLtrChecks.reynolds.includes('>Re~10⁻⁴</tspan>') ||
    !svgLtrChecks.auroraLow.includes('>Aurora-B</tspan> מזרחן <tspan direction="ltr" unicode-bidi="isolate">Ndc80</tspan> ← ניתוק') ||
    !svgLtrChecks.primePol.includes('>5′→3′</tspan>') ||
    !svgLtrChecks.gibbs.includes('>ΔG = ΔH − TΔS</tspan>') ||
    !svgLtrChecks.pkaMinus.includes('>pH = pKa − 1</tspan>') ||
    !svgLtrChecks.tildeNeg.includes('>~−50 kJ/mol</tspan>') ||
    !svgLtrChecks.cBond.includes('>C—N</tspan>') ||
    !svgLtrChecks.actBar.includes('>ΔG‡</tspan>') ||
    !svgLtrChecks.lbEq.includes('>1/V₀ = (Km/Vmax)(1/[S]) + 1/Vmax</tspan>') ||
    !svgLtrChecks.piEq.includes('>pI = ½(pK₁ + pK₂) = ½(2.34+9.60) = 5.97</tspan>') ||
    !svgLtrChecks.kwEq.includes('>Kw = [H⁺][OH⁻] = (55.5 M)(1.8×10⁻¹⁶ M) = 10⁻¹⁴ M²</tspan>') ||
    !svgLtrChecks.ch2o.includes('>(CH₂O)ₙ</tspan>') ||
    !svgLtrChecks.p50.includes('>20:1</tspan>') ||
    !svgLtrChecks.p50.includes('>P₅₀ = 0.26 kPa</tspan>')
  ) {
    throw new Error('isolateSvgLtr assertion failed: ' + JSON.stringify(svgLtrChecks));
  }
  console.log('isolateSvgLtr checks verified (Wave 2B/3 + Wave 4A).');

  const chapters = [
    'biochemistry-ch-01',
    'biochemistry-ch-02',
    'biochemistry-ch-03',
    'biochemistry-ch-04',
    'biochemistry-ch-05',
    'biochemistry-ch-06',
    'biochemistry-ch-07',
    'molecular-biology-ch-01',
    'cell-biology-ch-19',
    'physiology-ch-02',
  ];

  const shotConfig = {
    'biochemistry-ch-01': { activeLight: true, activeDark: false, darkSbs: false, units: [2, 5] },
    'biochemistry-ch-02': { activeLight: false, activeDark: true, darkSbs: true, units: [3, 5] },
    'biochemistry-ch-03': { activeLight: true, activeDark: false, darkSbs: false, units: [2, 4] },
    'biochemistry-ch-04': { activeLight: false, activeDark: true, darkSbs: true, units: [1, 4] },
    'biochemistry-ch-05': { activeLight: true, activeDark: false, darkSbs: false, units: [2, 5] },
    'biochemistry-ch-06': { activeLight: false, activeDark: true, darkSbs: true, units: [3, 5] },
    'biochemistry-ch-07': { activeLight: true, activeDark: false, darkSbs: false, units: [2, 5] },
  };

  const allVisualFailures = [];
  for (const chId of chapters) {
    for (const scheme of ['light', 'dark']) {
      await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }] });
      const activeInfo = await evalJs(`(() => {
        ${SVG_CHECK_HELPER}
        startActiveLesson('${chId}');
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const bodyBg = getComputedStyle(document.body).backgroundColor;
        const bodyEl = document.getElementById('al-step-body');
        const cards = [...bodyEl.querySelectorAll('.concept-card')];
        const svgs = checkSvgsInRoot(bodyEl, '${chId}');
        const txt = bodyEl?.innerText || '';
        const bad = txt.match(new RegExp(${JSON.stringify(BAD_TEXT_RE)}));
        const badBidi = txt.match(new RegExp(${JSON.stringify(BAD_BIDI_RE)}));
        return { chId: '${chId}', scheme: '${scheme}', isDark, bodyBg, cards: cards.length, quizLen: ACTIVE_SESSION.quizQueue.length, svgs, bad: bad ? bad[0] : null, badBidi: badBidi ? badBidi[0] : null };
      })()`);
      if (scheme === 'light' && (activeInfo.isDark !== false || activeInfo.bodyBg === 'rgb(0, 0, 0)')) {
        throw new Error(`Light theme failed for ${chId}: ` + JSON.stringify(activeInfo));
      }
      if (scheme === 'dark' && (activeInfo.isDark !== true || activeInfo.bodyBg !== 'rgb(0, 0, 0)')) {
        throw new Error(`Dark theme failed for ${chId}: ` + JSON.stringify(activeInfo));
      }
      if (activeInfo.bad || activeInfo.badBidi) {
        allVisualFailures.push({ chId, scheme, bad: activeInfo.bad, badBidi: activeInfo.badBidi });
      }
      const badSvgs = activeInfo.svgs.filter(s => s.w < 200 || s.h < 80 || s.badSvg || s.hasRootLtr || s.hebTextLengthCount > 0 || s.overflowTexts.length || s.arrowOverlaps.length || s.innerBoxOverflows.length || s.textOverlaps.length);
      if (badSvgs.length) {
        allVisualFailures.push({ chId, scheme, badSvgs });
      }
      if (chId === 'biochemistry-ch-02' && scheme === 'light') {
        const tildeOrder = await evalJs(`(() => {
          const tspans = [...document.querySelectorAll('#al-step-body svg tspan')].filter(t => (t.textContent || '').includes('~7.0'));
          return tspans.map(t => ({ txt: t.textContent, x0: t.getStartPositionOfChar(0).x, xLast: t.getStartPositionOfChar(t.getNumberOfChars() - 1).x }));
        })()`);
        console.log('Chrome SVG ~7.0-7.4 glyph X order:', JSON.stringify(tildeOrder));
        if (!tildeOrder.length || tildeOrder.some(o => o.x0 >= o.xLast)) {
          allVisualFailures.push({ chId, scheme, tildeOrder });
        }
      }
      const cfg = shotConfig[chId];
      if (cfg && ((scheme === 'light' && cfg.activeLight) || (scheme === 'dark' && cfg.activeDark))) {
        await new Promise(r => setTimeout(r, 200));
        const tag = chId.replace('biochemistry-', '');
        fs.writeFileSync(path.join(OUT_DIR, `wave4a_${tag}_active_${scheme}.png`), Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
      }
    }

    await evalJs(`startChapterLesson('${chId}');`);
    const stepsLen = await evalJs(`SBS_STATE.pilot.steps.length`);
    const cfg = shotConfig[chId];
    const dark = cfg ? cfg.darkSbs : false;
    await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }] });
    for (let i = 0; i < stepsLen; i++) {
      const stInfo = await evalJs(`(() => {
        ${SVG_CHECK_HELPER}
        goToStepByStepIdx(${i});
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const bodyBg = getComputedStyle(document.body).backgroundColor;
        const step = SBS_STATE.pilot.steps[${i}];
        const bodyEl = document.getElementById('sbs-step-body');
        const svgs = checkSvgsInRoot(bodyEl, '${chId}');
        const txt = bodyEl?.innerText || '';
        const bad = txt.match(new RegExp(${JSON.stringify(BAD_TEXT_RE)}));
        const badBidi = txt.match(new RegExp(${JSON.stringify(BAD_BIDI_RE)}));
        return { i: ${i}, isDark, bodyBg, type: step.type, conceptNum: step.conceptNum || null, svgs, bad: bad ? bad[0] : null, badBidi: badBidi ? badBidi[0] : null };
      })()`);
      if (stInfo.isDark !== dark || (dark ? stInfo.bodyBg !== 'rgb(0, 0, 0)' : stInfo.bodyBg === 'rgb(0, 0, 0)')) {
        throw new Error(`SBS theme assertion failed ${chId} step ${i}: ` + JSON.stringify(stInfo));
      }
      if (stInfo.bad || stInfo.badBidi) allVisualFailures.push({ chId, sbsStep: i, bad: stInfo.bad, badBidi: stInfo.badBidi });
      const badSbsSvgs = stInfo.svgs.filter(s => s.badSvg || s.hasRootLtr || s.hebTextLengthCount > 0 || s.overflowTexts.length || s.arrowOverlaps.length || s.innerBoxOverflows.length || s.textOverlaps.length);
      if (badSbsSvgs.length) {
        allVisualFailures.push({ chId, sbsStep: i, badSbsSvgs });
      }
      if (stInfo.type === 'concept' && (!stInfo.svgs.length || stInfo.svgs[0].w < 200 || stInfo.svgs[0].h < 80)) {
        allVisualFailures.push({ chId, sbsStep: i, sizeFail: stInfo });
      }
      if (cfg && stInfo.type === 'concept' && cfg.units.includes(stInfo.conceptNum)) {
        await new Promise(r => setTimeout(r, 200));
        const tag = chId.replace('biochemistry-', '');
        fs.writeFileSync(path.join(OUT_DIR, `wave4a_${tag}_u${stInfo.conceptNum}_sbs_${dark ? 'dark' : 'light'}.png`), Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
      }
    }
    console.log(`SBS ${chId}: ${stepsLen} steps OK`);
  }

  if (allVisualFailures.length) {
    throw new Error('Visual/SVG checks failed across chapters:\n' + JSON.stringify(allVisualFailures, null, 2));
  }

  console.log('Console errors:', consoleErrors);
  console.log('Page exceptions:', pageExceptions);
  if (consoleErrors.length || pageExceptions.length) {
    throw new Error('Runtime console/page errors detected!');
  }
  console.log('WAVE 4A E2E CHROME VERIFICATION PASSED 100%.');
} finally {
  try { ws.close(); } catch {}
  try { chrome.kill('SIGKILL'); } catch {}
  server.close();
  await new Promise(r => setTimeout(r, 300));
  fs.rmSync(PROFILE_DIR, { recursive: true, force: true });
}
