// Smoke test against the deployed GitHub Pages build.
// Usage: node live.js [url]   (defaults to the public site)
const { chromium } = require('playwright-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const URL = process.argv[2] || 'https://tekatech.github.io/MorseCommander/';

const rows = [];
const add = (n, p, d) => rows.push({ n, pass: !!p, d });

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 420, height: 860 } });
  const errs = [];
  page.on('pageerror', e => errs.push('pageerror ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/\/(actions|favicon)/.test(r.url())) errs.push('http ' + r.status() + ' ' + r.url()); });

  const body = () => page.evaluate(() => document.body.innerText);
  const tap = async (t, w = 300) => {
    const ok = await page.evaluate(x => {
      const b = [...document.querySelectorAll('button')].find(e => e.textContent.trim().includes(x));
      if (!b) return false;
      b.click();
      return true;
    }, t);
    if (w) await sleep(w);
    return ok;
  };

  try {
    await page.goto(URL, { waitUntil: 'load', timeout: 30000 });
    await sleep(1200);

    add('page reachable', true, URL);
    add('title is Morse Commander', (await page.title()).includes('Morse Commander'), await page.title());

    const t0 = await body();
    add('landing renders', /MORSE COMMANDER/.test(t0) && /NEW GAME|CONTINUE GAME/.test(t0), t0.split('\n').slice(0, 2).join(' | '));
    add('hero art loaded', await page.evaluate(() => {
      const img = document.querySelector('img');
      return !img || (img.complete && img.naturalWidth > 0);
    }), 'img ok');

    add('NEW GAME asks for confirmation', (await tap('NEW GAME', 300)) && /START A FRESH RUN/.test(await body()), 'START A FRESH RUN');
    add('Start Fresh issues mission 1', (await tap('Start Fresh', 600)) && /MISSION 1\/10/.test(await body()), (await body()).match(/MISSION \d+\/10/) || 'none');

    const t1 = await body();
    add('chart + keypad present', /DOT/.test(t1) && /DASH/.test(t1) && /LAUNCH/.test(t1), 'controls');
    add('junior guidance shows STEP 1/3', /STEP 1\/3/.test(t1), 'coach bar');
    add('LAUNCH blocked before decode', (await tap('LAUNCH', 200)) && /Decode all blanks first/.test(await body()), 'guard');

    add('DOT echoes into the line', (await tap('DOT', 150)) && /(?:\u2022|\u2014|Clear)/.test(await body()), 'DOT');
    add('progress persisted to localStorage', await page.evaluate(() => !!localStorage.getItem('morse-progress-v1')), 'morse-progress-v1');
    add('no runtime errors', errs.length === 0, errs.slice(0, 3));
  } catch (e) {
    add('SMOKE CRASHED', false, String(e && e.message).slice(0, 200));
  } finally {
    await page.screenshot({ path: 'live.png' }).catch(() => {});
    await browser.close();
  }

  for (const r of rows) console.log((r.pass ? 'PASS ' : 'FAIL ') + r.n + '   [' + (typeof r.d === 'string' ? r.d : JSON.stringify(r.d)) + ']');
  console.log('\n' + rows.filter(r => r.pass).length + '/' + rows.length);
})();
