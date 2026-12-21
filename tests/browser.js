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

// Every hands-on lab mounts when its prediction is skipped
async function labs(browser, base){
  const page = await open(browser, base, {});
  const ids = await page.evaluate(() => Array.from(document.querySelectorAll('.inline-demo')).map(e => e.closest('.section-content').id.slice(4)));
  for(const id of ids){
    await page.evaluate(i => { showSection(i); document.querySelector('#sec-' + i + ' .inline-demo').scrollIntoView(); }, id);
    const ok = await page.waitForFunction(function(i){
      const host = document.querySelector('#sec-' + i + ' .inline-demo'), body = host.querySelector('.lab-body');
      return body && body.textContent.trim().length > 40;
    }, id, { timeout: 5000 }).then(() => true, () => false);
    check(ok, 'lab did not load: ' + id);
  }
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
  await Promise.all([lessons(browser, base, true), lessons(browser, base, false), labs(browser, base), (async () => { await navigation(browser, base); await figures(browser, base); await teacher(browser, base); await content(browser, base); })()]);
  await browser.close(); server.close();
  failures.forEach(f => console.log('FAIL: ' + f));
  console.log(failures.length ? `${failures.length} of ${checks} checks failed` : `OK: ${checks} browser checks passed`);
  process.exit(failures.length ? 1 : 0);
})().catch(function(e){ console.error(e); process.exit(1); });
