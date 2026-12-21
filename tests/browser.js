// Browser tests for the things a syntax check cannot see.
// Run from the repo root: node tests/browser.js   (needs playwright)
// Every outside API is stubbed, so results do not depend on the network.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer(function(req, res){
  let file = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if(file.startsWith(ROOT) && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if(!file.startsWith(ROOT) || !fs.existsSync(file)){ res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

const failures = [];
let checks = 0;
function check(ok, what){ checks++; if(!ok) failures.push(what); }

const LIVE = {
  '/api/v1/prices': { USD: 80000 },
  '/api/v1/historical-price': { prices: Array.from({ length: 400 }, (_, i) => ({ time: 1750000000 - i * 86400, USD: 90000 - i * 10 })) },
  '/api/blocks/tip/height': 981000,
  '/api/mempool': { count: 4321 },
  '/api/v1/fees/recommended': { fastestFee: 3 },
  '/api/v1/mining/hashrate/3d': { currentHashrate: 9.3e20 }
};
async function open(browser, base, opts){
  const ctx = await browser.newContext({ viewport: opts.phone ? { width: 390, height: 844 } : { width: 1280, height: 800 }, isMobile: !!opts.phone, hasTouch: !!opts.phone, serviceWorkers: 'block', reducedMotion: opts.motion ? 'no-preference' : 'reduce' });
  await ctx.route(url => url.origin !== base, function(route){
    const u = new URL(route.request().url());
    if(opts.live && u.hostname === 'mempool.space' && u.pathname in LIVE) return route.fulfill({ json: LIVE[u.pathname], headers: { 'Access-Control-Allow-Origin': '*' } });
    return route.abort();
  });
  const page = await ctx.newPage();
  page.on('pageerror', e => check(false, 'page error: ' + e.message));
  await page.goto(base + '/' + (opts.hash || ''));
  await page.waitForFunction(() => typeof showSection === 'function' && document.querySelector('.fig-m'));
  return page;
}
const state = page => page.evaluate(() => ({ active: Array.from(document.querySelectorAll('.section-content.active')).map(e => e.id).join(), hash: location.hash }));

// Every lesson opens, stays inside the screen, and shows a readable picture
async function lessons(browser, base, phone){
  const page = await open(browser, base, { phone });
  const name = phone ? 'phone' : 'desktop';
  const ids = await page.evaluate(() => sectionOrder);
  for(const id of ids){
    await page.evaluate(i => showSection(i), id);
    await page.waitForTimeout(60);
    const r = await page.evaluate(function(i){
      const sec = document.getElementById('sec-' + i);
      const shown = s => Array.from(sec.querySelectorAll(s)).filter(e => e.offsetParent).length;
      return { active: sec.classList.contains('active'), over: document.documentElement.scrollWidth - innerWidth, m: shown('.fig-m'), d: shown('.fig-d'), has: sec.querySelectorAll('.fig-d').length, wide: Array.from(sec.querySelectorAll('.fig-m, .fig-m *')).filter(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth).length, note: document.getElementById('teachingNote').textContent.length };
    }, id);
    check(r.active, `${name} ${id}: did not open`);
    check(r.over <= 0, `${name} ${id}: scrolls sideways by ${r.over}px`);
    check(r.note > 10, `${name} ${id}: no key takeaway`);
    if(r.has) check(phone ? r.m === 1 && r.d === 0 : r.m === 0 && r.d === 1, `${name} ${id}: wrong picture version`);
    check(!r.wide, `${name} ${id}: phone picture overflows`);
  }
  await page.context().close();
}

async function navigation(browser, base){
  const page = await open(browser, base, { motion: true });
  await page.click('#nav-money'); await page.click('#nav-inflation'); await page.click('#nav-pizza');
  let s = await state(page);
  check(s.active === 'sec-pizza' && s.hash === '#pizza', 'fast clicks: ended on ' + JSON.stringify(s));
  await page.goBack(); await page.waitForTimeout(100); s = await state(page);
  check(s.active === 'sec-inflation' && s.hash === '#inflation', 'back during the animation: ' + JSON.stringify(s));
  await page.waitForTimeout(900);
  check(await page.locator('.chain-overlay').count() === 0, 'transition overlay was left behind');
  for(const [btn, to] of [['#welcomeBeginBtn', 'money'], ['#welcomeSkepticBtn', 'caseagainst'], ['#welcomeBuyBtn', 'firstbitcoin']]){
    await page.evaluate(() => showSection('welcome')); await page.waitForTimeout(700);
    await page.click(btn); s = await state(page);
    check(s.active === 'sec-' + to, btn + ' opened ' + s.active);
  }
  await page.context().close();
}

async function figures(browser, base){
  let page = await open(browser, base, {});
  await page.waitForTimeout(500);
  const read = p => p.evaluate(() => ['blockHeight', 'mempoolTx', 'btcChange', 'btcPrice', 'minedSupply'].map(i => document.getElementById(i).textContent));
  let v = await read(page);
  check(v.slice(0, 4).every(t => t === '...') && v[4].startsWith('~'), 'offline: placeholders look live: ' + v);
  await page.context().close();
  page = await open(browser, base, { live: true });
  await page.waitForFunction(() => document.getElementById('mempoolTx').textContent === '4,321', null, { timeout: 5000 }).catch(() => {});
  v = await read(page);
  check(v[0] === '981,000' && v[1] === '4,321' && v[2] === '...' && v[3] === '$80,000.00', 'live figures: ' + v);
  await page.evaluate(() => openPriceChart('btcusd'));
  await page.waitForFunction(() => document.getElementById('priceChartCanvas').style.display === 'block', null, { timeout: 5000 }).catch(() => {});
  const info = await page.textContent('#priceChartInfo');
  check(/\$86,010.*\$90,000/.test(info), 'price chart from mempool.space: ' + info);
  await page.context().close();
}

async function teacher(browser, base){
  const page = await open(browser, base, { hash: '#mining' });
  check(await page.textContent('#noteHeading') === 'KEY TAKEAWAY', 'learners should see the takeaway first');
  await page.click('#teacherToggle');
  check(await page.textContent('#noteHeading') === 'TEACHER NOTES', 'teacher notes did not switch on');
  await page.reload(); await page.waitForFunction(() => document.querySelector('.fig-m'));
  check(await page.textContent('#noteHeading') === 'TEACHER NOTES', 'teacher mode was not remembered');
  await page.context().close();
}

// Every lab opens ready to use, with no questions in front of it, and every lesson stays short
async function labs(browser, base){
  const page = await open(browser, base, {});
  const ids = await page.evaluate(() => Array.from(document.querySelectorAll(LAB_SEL)).map(e => e.closest('.section-content').id.slice(4)));
  for(const id of ids){
    await page.evaluate(i => { showSection(i); document.querySelector('#sec-' + i + ' .inline-demo').scrollIntoView(); }, id);
    const ok = await page.waitForFunction(function(i){
      const host = document.querySelector('#sec-' + i + ' .inline-demo'), body = host.querySelector('.lab-body');
      return body && body.textContent.trim().length > 40;
    }, id, { timeout: 5000 }).then(() => true, () => false);
    check(ok, 'lab did not load: ' + id);
    // A fixed-height card with taller contents spills over its neighbours and cannot be read
    const spill = await page.evaluate(function(i){
      const host = document.querySelector('#sec-' + i + ' .inline-demo');
      host.querySelectorAll('details').forEach(d => { d.open = true; });
      return Array.from(host.querySelectorAll('.lab-body *')).filter(function(e){ const c = getComputedStyle(e); return e.clientHeight > 20 && c.overflowY === 'visible' && c.display !== 'inline' && (e.scrollHeight - e.clientHeight > 14 || e.scrollWidth - e.clientWidth > 8); }).map(e => e.id || e.className).slice(0, 3);
    }, id);
    check(!spill.length, id + ': contents spill out of ' + spill);
  }
  check(!(await page.locator('.lab-predict, #quickCheck, .lab-body.locked').count()), 'a lab still asks a question');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(800); // the sidebars slide away first
  const lessonIds = await page.evaluate(() => sectionOrder.filter(i => !/welcome|finalexam|bibliography/.test(i)));
  for(const id of lessonIds){
    await page.evaluate(i => showSection(i), id);
    await page.waitForFunction(i => { const s = document.getElementById('sec-' + i), l = s.querySelector(LAB_SEL); return s.classList.contains('active') && (!l || l.dataset.mounted); }, id);
    const r = await page.evaluate(function(i){
      const s = document.getElementById('sec-' + i), rows = Array.from(s.querySelectorAll('.more > .more-row'));
      s.querySelectorAll('details').forEach(d => { d.open = false; });
      const tall = s.scrollHeight / 844;
      // Nothing may be lost: every row has a title and something inside
      const empty = rows.filter(d => !d.querySelector('summary').textContent.trim() || d.querySelector('.more-body').textContent.trim().length < 40 && !d.querySelector('.inline-demo, .inline-read')).length;
      return { tall: tall, parts: Array.from(s.children).map(e => e.className + ' ' + e.offsetHeight).join(', '), rows: rows.length, empty: empty };
    }, id);
    check(r.tall < 3.2, id + ': ' + r.tall.toFixed(1) + ' phone screens long before anything is opened: ' + r.parts);
    check(r.rows > 0 && !r.empty, id + ': ' + r.rows + ' rows, ' + r.empty + ' empty');
  }
  await page.context().close();
}

const skipTo = async function(page, id){
  await page.evaluate(i => showSection(i), id);
  await page.waitForSelector('#sec-' + id + ' .lab-body *', { state: 'attached' });
};

// The homepage opening plays from start to finish, and Escape leaves it
async function opening(browser, base){
  const page = await open(browser, base, { phone: true });
  await page.click('#openingPlay');
  const next = () => page.click('#opening .op-1');
  await next();
  for(let i = 0; i < 6; i++) await next();
  const left = await page.locator('.op-basket svg:not(.gone)').count();
  check(left === 9, 'opening: ' + left + ' of 20 items left after printing');
  await next(); await next();
  check(/said no/.test(await page.textContent('.op-text')), 'opening: bitcoin could be printed');
  await next(); await next();
  await page.waitForSelector('.op-chain .won', { timeout: 60000 });
  check(/^0000/.test(await page.textContent('.op-hash')), 'opening: block hash has no proof of work');
  await next(); await next();
  check((await state(page)).active === 'sec-money' && !(await page.locator('#opening').count()), 'opening: did not hand over to the first lesson');
  await page.evaluate(() => showSection('welcome'));
  await page.click('#openingPlay'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('Escape');
  check((await state(page)).active === 'sec-welcome' && !(await page.locator('#opening').count()), 'opening: keyboard leaked into the page behind');
  await page.context().close();
}

// The scam drill shows one message at a time and reaches a score
async function drill(browser, base){
  const page = await open(browser, base, { phone: true, hash: '#scamdrill' });
  for(let i = 0; i < 8; i++){
    check(await page.locator('#scamGame > .demo-step:visible').count() === 1, 'scam drill: more than one message on screen');
    await page.click('#scamGame .sd-opt:visible >> nth=0');
    if(i < 7) await page.click('#scamGame .sd-next:visible');
  }
  check(/\/ 8/.test(await page.textContent('#scamScore')), 'scam drill: no score at the end');
  // An optional quiz opens inside its row
  await page.evaluate(() => showSection('tulips'));
  await page.click('#sec-tulips summary:has-text("Optional quiz")');
  check(await page.locator('#sec-tulips .lab-body button:visible').count() > 0, 'optional quiz does not open');
  await page.context().close();
}

// One payment, key to block, in lesson order, then the finish and the certificate
async function payment(browser, base){
  const page = await open(browser, base, {});
  const steps = () => page.evaluate(() => JOURNEY.filter(s => engage.journey[s.k]).map(s => s.k).join());
  await skipTo(page, 'network'); await page.click('#netDoubleSpendBtn');
  check(await steps() === '', 'payment: sent before it existed');
  await skipTo(page, 'keys'); await page.click('#seedShuffleBtn');
  await page.waitForFunction(() => engage.journey.addr);
  await skipTo(page, 'transactions');
  await page.evaluate(function(){
    const coins = Array.from(document.querySelectorAll('#txCoins .demo-coin'));
    coins.forEach(function(c){ if(/0\.(18|22)/.test(c.textContent)) c.click(); });
    const ch = document.getElementById('txChange'); ch.value = '0.0995'; ch.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('broadcastTxBtn').click();
  });
  await page.waitForFunction(() => engage.journey.tx, null, { timeout: 15000 });
  await skipTo(page, 'signatures'); await page.waitForTimeout(300); await page.click('#signMsgBtn');
  await page.waitForFunction(() => engage.journey.sig);
  await skipTo(page, 'network'); await page.click('#netDoubleSpendBtn');
  await skipTo(page, 'mining'); await page.click('#mineBtn');
  await page.waitForSelector('#mineResult:not(.hidden)', { timeout: 60000 });
  await page.waitForTimeout(100);
  check(await steps() === 'key,addr,tx,sig,sent,block', 'payment: finished with ' + await steps());
  check(/^0000/.test(await page.evaluate(() => engage.journey.blockHash || '')), 'payment: block hash was not kept');
  check(/Locked in a block/.test(await page.textContent('#sec-mining .slip-stamp')), 'payment: slip does not show the block');
  check(!(await page.evaluate(() => courseState().complete)), 'course counted as finished without the labs or exam');
  await page.evaluate(function(){
    sectionOrder.forEach(s => abcVisited.add(s)); checkCompletion();
  });
  check(!(await page.locator('#abcCloseCardBtn').count()), 'opening every page still counts as finishing');
  await page.evaluate(function(){
    document.querySelectorAll('.inline-demo').forEach(h => { engage.done[h.dataset.demo] = true; });
    localStorage.setItem('abc_exam_v1', JSON.stringify({ passed: true, score: 24, date: '2026-12-21' })); checkCompletion();
  });
  check(await page.locator('#abcCloseCardBtn').count() === 1, 'finishing everything did not count');
  await page.click('#abcCloseCardBtn');
  await page.evaluate(() => { showSection('finalexam'); document.getElementById('certArea').classList.remove('hidden'); });
  check(await page.locator('#finishCard li.ok').count() === 3, 'finish card is not all ticked');
  await page.click('#certMintBtn'); await page.waitForSelector('#certOutput:not(.hidden)');
  check((await page.textContent('#certHash')).length === 64, 'certificate has no ID');
  await page.context().close();
}

// The rebuilt labs reach their endings
async function play(browser, base){
  const page = await open(browser, base, { phone: true });
  const text = s => page.textContent(s);
  await skipTo(page, 'fiatgraveyard');
  for(let i = 0; i < 7; i++) await page.click('[data-c=print]');
  check(/currency is dead/.test(await text('#cbEvent')), 'central bank: always printing should kill the currency');
  await page.click('#cbAgain');
  for(let i = 0; i < 5; i++) await page.click('[data-c=tax]');
  check(/Voted out/.test(await text('#cbEvent')), 'central bank: always taxing should lose the voters');
  await skipTo(page, 'blockchain'); await page.click('#fgSteal');
  check(await page.locator('.fg-block.bad').count() === 4, 'blockchain: one edit should break blocks 2 to 5');
  check(await page.locator('.fg-block button:visible').count() === 1, 'blockchain: only the first broken block can be redone');
  for(let i = 0; i < 4; i++){ await page.click('.fg-block button:not(.hidden)'); await page.waitForFunction(() => !document.querySelector('.fg-block.work')); }
  check(await page.locator('.fg-block.bad').count() === 0 && /Carol keeps/.test(await text('#fgMsg')), 'blockchain: a full forgery should still lose');
  await skipTo(page, 'lightning'); await page.click('#lnOpen'); await page.waitForSelector('#lnPay1', { state: 'visible' });
  await page.click('#lnPay10'); await page.waitForTimeout(400); await page.click('#lnRefund'); await page.click('#lnClose');
  await page.waitForFunction(() => /Settled/.test(document.getElementById('lnMsg').textContent));
  check(/82,000/.test(await text('#lnYou')) && await text('#lnCount') === '11' && await text('#lnChain') === '2', 'lightning: wrong balances ' + await text('#lnYou') + ' ' + await text('#lnCount') + ' ' + await text('#lnChain'));
  await skipTo(page, 'attackvectors'); await page.click('#avGo'); await page.waitForSelector('#avGo:not([disabled])', { timeout: 60000 });
  check(/got away|ran out/.test(await text('#avMsg')), 'attack: no ending');
  const odds = await page.evaluate(function(){ let w = 0; for(let i = 0; i < 40000; i++) if(attackRun(0.3, 2)) w++; return [w / 40000, attackerSuccess(0.3, 2), attackRun(0.55, 6)]; });
  check(Math.abs(odds[0] - odds[1]) < 0.04 && odds[2], 'attack: simulation is far from the whitepaper: ' + odds);
  check(await page.evaluate(() => labStops.length) > 0, 'labs do not register their timers');
  await page.evaluate(() => showSection('welcome')); await page.waitForTimeout(100);
  check(await page.evaluate(() => labStops.length) === 0, 'lab timers keep running after leaving');
  await page.context().close();
}

async function content(browser, base){
  const page = await open(browser, base, {});
  const bad = await page.evaluate(function(){
    const have = new Set(Array.from(document.querySelectorAll('[id^="ref-"]')).map(e => e.id));
    const links = Array.from(document.querySelectorAll('a[href^="#ref-"]')).map(a => a.getAttribute('href').slice(1));
    const teach = Array.from(document.querySelectorAll('.section-content')).filter(s => !/welcome|finalexam|bibliography/.test(s.id) && !s.querySelector('a[href^="#ref-"]')).map(s => s.id);
    return { missing: links.filter(l => !have.has(l)), uncited: teach, dashes: /[\u2013\u2014]/.test(document.body.innerText) };
  });
  check(!bad.missing.length, 'citations without a source: ' + bad.missing);
  check(!bad.uncited.length, 'lessons with no source: ' + bad.uncited);
  check(!bad.dashes, 'long dash in visible text');
  await page.context().close();
}

(async function(){
  await new Promise(r => server.listen(0, r));
  const base = 'http://localhost:' + server.address().port;
  const browser = await chromium.launch();
  await Promise.all([lessons(browser, base, true), lessons(browser, base, false), labs(browser, base), opening(browser, base), payment(browser, base), drill(browser, base), play(browser, base), (async () => { await navigation(browser, base); await figures(browser, base); await teacher(browser, base); await content(browser, base); })()]);
  await browser.close(); server.close();
  failures.forEach(f => console.log('FAIL: ' + f));
  console.log(failures.length ? `${failures.length} of ${checks} checks failed` : `OK: ${checks} browser checks passed`);
  process.exit(failures.length ? 1 : 0);
})().catch(function(e){ console.error(e); process.exit(1); });
