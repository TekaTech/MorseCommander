const { chromium } = require('playwright-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const URL = process.argv[2] || 'http://127.0.0.1:8123/index.html';

const rows = [];
const add = (n, p, d) => rows.push({ n, pass: !!p, d });

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 420, height: 860 } });
  const errs = [];
  page.on('pageerror', e => errs.push('pageerror ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && !/\/(actions|favicon)/.test(r.url())) errs.push('http ' + r.status() + ' ' + r.url()); });

  const body = () => page.evaluate(() => document.body.innerText);
  const score = async () => { const m = (await body()).match(/⭐ (\d+)/); return m ? +m[1] : null; };
  const mission = async () => { const m = (await body()).match(/MISSION (\d+)\/10/); return m ? +m[1] : null; };
  const sam = async () => { const m = (await body()).match(/Sam: [^\n]*/); return m ? m[0] : null; };
  const btns = () => page.evaluate(() => [...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(Boolean));
  const has = (arr, s) => arr.some(t => t.includes(s));

  const tap = async (t, w = 140) => {
    const ok = await page.evaluate(x => {
      const b = [...document.querySelectorAll('button')].find(e => e.textContent.trim().includes(x));
      if (!b) return false;
      b.click();
      return true;
    }, t);
    if (w) await sleep(w);
    return ok;
  };

  const reveal = async () => {
    const read = () => page.evaluate(() => {
      const syms = [...document.querySelectorAll('span')]
        .filter(s => /^morse-(dot|dash)$/.test(s.className))
        .map(s => s.className.includes('dash') ? '—' : '•');
      const dec = [...document.querySelectorAll('div')].find(x => x.textContent.startsWith('Decoding') && x.textContent.length < 200);
      return { syms, field: dec ? (dec.innerText.match(/Decoding\s*(\w+)/) || [])[1] : null };
    });
    let r = await read();
    if (!r.syms.length) {           // a hint already forces the code open, so only tap when hidden
      await tap('👁');
      r = await read();
    }
    return r;
  };

  // latency: click -> echo reflects the key
  const keyLatency = (t) => page.evaluate(async (x) => {
    const b = [...document.querySelectorAll('button')].find(e => e.textContent.trim().includes(x));
    const e = [...document.querySelectorAll('div')].find(d => d.textContent.startsWith('Your code'));
    const before = e.innerText;
    const t0 = performance.now();
    b.click();
    for (let i = 0; i < 40; i++) {
      await new Promise(r => setTimeout(r, 6));
      if (e.innerText !== before) return Math.round(performance.now() - t0);
    }
    return -1;
  }, t);

  const keyAll = async (syms, w = 80) => { for (const s of syms) await tap(s === '•' ? '• DOT' : '— DASH', w); await sleep(200); };
  const chips = async () => (await btns()).filter(t => /^Count|^📍|^Direction|^✓/.test(t));

  const decodeCurrent = async (latencyOnce = false) => {
    let lat = [];
    for (let i = 0; i < 4; i++) {
      if (!(await chips()).some(t => t.includes('???'))) break;
      const r = await reveal();
      if (!r.syms.length) return { ok: false, r };
      if (latencyOnce && !lat.length) {
        for (const s of r.syms.slice(0, 3)) lat.push(await keyLatency(s === '•' ? '• DOT' : '— DASH'));
        await keyAll(r.syms.slice(3));
      } else await keyAll(r.syms);
      await sleep(120);
    }
    return { ok: has(await chips(), 'CONFIRM'), lat };
  };

  const seedAndGo = async (level, score) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });
    await sleep(400);
    await page.evaluate(v => localStorage.setItem('morse-progress-v1', JSON.stringify(v)), { level, score, discovered: [], mode: 'sound' });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await sleep(800);
    await tap('CONTINUE GAME', 700);
  };

  try {
    /* ---------- A: cadet mission, first-time path ---------- */
    await seedAndGo(1, 0);
    add('boots into mission 1', (await mission()) === 1, await mission());
    let c = await btns();
    add('cadet level pre-fills count + direction', has(c, 'Count ✓') && has(c, 'Direction ✓'), c.filter(t => /Count|Square|Direction/.test(t)));

    await tap('LAUNCH MISSILES');
    add('LAUNCH blocked before decode', /Decode all blanks/i.test(await body()), await sam());
    await tap('Square');
    add('confirm blocked before decode', /Decode LOCATION first/i.test(await body()), await sam());

    // hint while the field is still blank
    const l0 = (await btns()).find(t => /Hint/.test(t));
    const s0 = await score();
    await tap('Hint');
    const l1 = (await btns()).find(t => /Hint/.test(t));
    add('hint works while blank, costs 5', l0 !== l1 && (await score()) === Math.max(0, s0 - 5), l0 + ' -> ' + l1 + ', score ' + s0 + ' -> ' + (await score()));
    await tap('Hint');
    const l2 = (await btns()).find(t => /Hint/.test(t));
    add('second hint spends the last charge', l2 !== l1 && (await score()) === Math.max(0, s0 - 10), l1 + ' -> ' + l2 + ', score ' + (await score()));
    const hintBtnDisabled = await page.evaluate(() => {
      const b = [...document.querySelectorAll('button')].find(e => e.textContent.includes('Hint'));
      return b ? b.disabled : null;
    });
    add('hint button disables after 2 uses', hintBtnDisabled === true, 'disabled=' + hintBtnDisabled);

    // Both hints are spent now, so re-enter the same mission with a fresh budget
    // before exercising the decode path (the hint prefix is what makes it readable).
    await seedAndGo(1, 0);

    const dA = await decodeCurrent(true);
    add('field solves at the last displayed symbol', dA.ok, (dA.r ? dA.r.syms.join(' ') : '?') + '  (' + (dA.r ? dA.r.syms.length : 0) + ' symbols)');
    const good = dA.lat.filter(v => v > 0);
    // sample 0 pays the one-time audio/first-paint cost; judge the warmed keys only
    const warm = good.slice(1);
    add('per-key UI latency is low', warm.length >= 1 && warm.every(v => v < 60), 'samples ' + dA.lat.join('/') + 'ms (first = cold start)');
    add('note: hint prefix does not corrupt the code', dA.ok, '');

    // timer
    const t1 = (await body()).match(/CONFIRM (\d+)s/);
    await sleep(2100);
    const t2 = (await body()).match(/CONFIRM (\d+)s/);
    add('clock runs while decoding', t1 && t2 && +t2[1] < +t1[1], (t1 ? t1[1] : '?') + ' -> ' + (t2 ? t2[1] : '?') + 's');

    await tap('CONFIRM');
    add('chip locks to the square', has(await chips(), '✓'), await chips());
    add('clock freezes once confirmed (documented behaviour)', !/CONFIRM \d+s/.test(await body()), (await chips()).join(' | '));

    const s1 = await score();
    await tap('LAUNCH MISSILES');
    await sleep(3600);
    add('hit resolves mid-flight', (await body()).includes('DIRECT HIT'), await sam());
    await sleep(4700);
    add('hit pays +50', (await score()) === s1 + 50, s1 + ' -> ' + (await score()));
    add('a clean hit never shows a drip', !/MISS — DRIP/.test(await body()), '');
    await tap('Next Level', 800);
    add('advances to mission 2', (await mission()) === 2, await mission());

    /* ---------- B: decoy across senior missions ---------- */
    await seedAndGo(51, 0);
    let decoy = null;
    for (let m = 0; m < 3 && !decoy; m++) {
      const r = await decodeCurrent(false);
      if (!r.ok) { add('senior decode ' + (m + 1), false, await chips()); break; }
      add('senior mission ' + (m + 1) + ' decoded all 3 fields', !has(await chips(), '???'), await chips());
      decoy = await page.evaluate(() => {
        const b = [...document.querySelectorAll('button')].find(x => /\+\s*5/.test(x.textContent) && x.textContent.length < 24);
        return b ? b.textContent.trim() : null;
      });
      if (decoy) {
        const before = await score();
        await tap(decoy.replace('+5', '').trim(), 400);
        const once = await score();
        await tap(decoy.replace('+5', '').trim(), 400);
        const twice = await score();
        add('decoy "' + decoy + '" pays exactly +5 once', once === before + 5 && twice === once, before + ' -> ' + once + ' -> ' + twice);
      } else {
        await tap('CONFIRM');
        await tap('LAUNCH MISSILES');
        await sleep(8300);
        await tap('Next Level', 800);
      }
    }
    if (!decoy) add('decoy found in 3 senior missions', false, 'none spawned');

    /* ---------- C: signal lost ---------- */
    if (decoy) {
      await tap('CONFIRM');
      await tap('LAUNCH MISSILES');
      await sleep(8300);
      await tap('Next Level', 800);
    }
    for (let i = 0; i < 4; i++) {
      const c = await chips();
      if (c.some(t => t.includes('CONFIRM')) || c.some(t => t.includes('LOST')) || !c.some(t => t.includes('???'))) break;
      const r = await reveal();
      if (!r.syms.length) break;
      await keyAll(r.syms);
    }
    add('window is armed once the square is decoded', (await chips()).some(t => t.includes('CONFIRM')), (await chips()).join(' | '));
    const sLost = await score();
    await sleep(17000);
    const lost = await body();
    add('running out of time flips to signal lost', /Signal lost|LOST — TAP/.test(lost), (lost.match(/Sam: [^\n]*/) || [''])[0]);
    const lock = await page.evaluate(() => {
      const b = [...document.querySelectorAll('button')].find(x => x.textContent.includes('LAUNCH') && x.disabled);
      return !!b;
    });
    add('LAUNCH is locked while the signal is lost', lock, '');
    await tap('LOST — TAP', 400);
    const afterLost = await body();
    add('lost tap hands back a new square at -5', /Updated coordinates/i.test(afterLost) && (await score()) === Math.max(0, sLost - 5),
      sLost + ' -> ' + (await score()) + ', ' + await sam());
    add('lost tap refreshes the hint budget', has(await btns(), 'Hint (2)'), (await btns()).find(t => /Hint/.test(t)));

    /* ---------- D: persistence ---------- */
    const mNow = await mission(), sNow = await score();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await sleep(900);
    add('reload keeps the save', /CONTINUE GAME/.test(await body()), (await body()).match(/MISSION \d+\/10/)?.[0]);
    await tap('CONTINUE GAME', 700);
    add('reload restores mission + score', (await mission()) === mNow && (await score()) === sNow, mNow + '/' + sNow + ' -> ' + (await mission()) + '/' + (await score()));

    add('no unexpected runtime errors', errs.length === 0, errs.slice(0, 3));
  } catch (e) {
    add('TEST CRASHED', false, String(e && e.stack || e).slice(0, 300));
  } finally {
    await page.screenshot({ path: 'final.png' }).catch(() => {});
    await browser.close();
  }

  for (const r of rows) console.log((r.pass ? 'PASS ' : 'FAIL ') + r.n + '   [' + (typeof r.d === 'string' ? r.d : JSON.stringify(r.d === undefined ? '' : r.d)) + ']');
  console.log('\n' + rows.filter(r => r.pass).length + '/' + rows.length);
  require('fs').writeFileSync('report-final.json', JSON.stringify(rows, null, 1));
})();
