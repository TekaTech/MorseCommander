const { chromium } = require('playwright-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const URL = 'http://127.0.0.1:8123/index.html';
const rows = [];
const add = (n, p, d) => rows.push({ n, pass: !!p, d });

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 420, height: 860 } });
  const body = () => page.evaluate(() => document.body.innerText);
  const score = async () => { const m = (await body()).match(/⭐ (\d+)/); return m ? +m[1] : null; };
  const sam = async () => ((await body()).match(/Sam: [^\n]*/) || [''])[0];
  const btns = () => page.evaluate(() => [...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(Boolean));
  const chips = async () => (await btns()).filter(t => /^Count|^📍|^Direction|^✓/.test(t));
  const tap = async (t, w = 140) => {
    const ok = await page.evaluate(x => {
      const b = [...document.querySelectorAll('button')].find(e => e.textContent.trim().includes(x));
      if (!b) return false; b.click(); return true;
    }, t);
    if (w) await sleep(w);
    return ok;
  };
  const reveal = async () => {
    await tap('👁');
    return page.evaluate(() => {
      const d = [...document.querySelectorAll('div')].find(x => x.textContent.startsWith('Decoding') && x.textContent.length < 260);
      const echo = [...d.querySelectorAll('div')].find(x => x.textContent.startsWith('Your code'));
      return [...d.querySelectorAll('span')].filter(s => !echo.contains(s) && /^morse-(dot|dash)$/.test(s.className))
        .map(s => s.className.includes('dash') ? '—' : '•');
    });
  };
  const keyAll = async (s) => { for (const k of s) await tap(k === '•' ? '• DOT' : '— DASH', 70); await sleep(150); };

  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await sleep(400);
  await page.evaluate(() => localStorage.setItem('morse-progress-v1', JSON.stringify({ level: 41, score: 200, discovered: [], mode: 'sound' })));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await sleep(800);
  await tap('CONTINUE GAME', 700);

  // decode fields until the SQUARE is solved (that is what starts the window)
  for (let i = 0; i < 4; i++) {
    if (chips().then) { }
    const c = await chips();
    if (c.some(t => t.includes('CONFIRM'))) break;
    if (!c.some(t => t.includes('???'))) break;
    const syms = await reveal();
    await keyAll(syms);
  }
  const c1 = await chips();
  add('square solved so the window is armed', c1.some(t => t.includes('CONFIRM')), c1.join(' | '));
  const armed = (await body()).match(/CONFIRM (\d+)s/);
  add('window shows a countdown', !!armed, armed ? armed[0] : 'no countdown');

  const s0 = await score();
  await sleep(17000);   // senior window is 15s
  const t = await body();
  add('clock expiry flips to signal lost', /Signal lost|LOST — TAP/.test(t), await sam());
  add('lost state is visible on the chip', (await chips()).some(x => x.includes('LOST')), (await chips()).join(' | '));
  add('LAUNCH is locked', await page.evaluate(() => !!([...document.querySelectorAll('button')].find(x => x.textContent.includes('LAUNCH') && x.disabled))), '');

  await tap('LOST — TAP', 400);
  add('lost tap delivers new coordinates', /Updated coordinates/i.test(await body()), await sam());
  add('lost tap costs 5 points', (await score()) === s0 - 5, s0 + ' -> ' + (await score()));
  add('hint budget is refreshed', (await btns()).some(x => x.includes('Hint (2)')), (await btns()).find(x => x.includes('Hint')));
  const c2 = await chips();
  add('new square is blank again', c2.some(x => x.includes('Square')), c2.join(' | '));
  add('window re-arms only after re-decoding', !/CONFIRM \d+s/.test(await body()), c2.join(' | '));

  // and the strict wrong-key behaviour, on the fresh field
  const syms = await reveal();
  const first = syms[0];
  await tap(first === '•' ? '— DASH' : '• DOT', 200);
  add('one wrong symbol clears the input', /cleared/i.test(await sam()), await sam());

  for (const r of rows) console.log((r.pass ? 'PASS ' : 'FAIL ') + r.n + '   [' + r.d + ']');
  console.log('\n' + rows.filter(r => r.pass).length + '/' + rows.length);
  await browser.close();
})();
