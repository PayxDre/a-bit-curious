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
  await page.evaluate(() => showSection('money')); await page.keyboard.press('Escape'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(700);
  check((await state(page)).active === 'sec-inflation', 'keyboard: arrow after Escape did not turn the page');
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

// Every live picture draws itself, fits on one phone screen, and asks no questions
async function pictures(browser, base, phone){
  const page = await open(browser, base, { phone });
  const name = phone ? 'phone' : 'desktop';
  const ids = await page.evaluate(() => Array.from(document.querySelectorAll('[data-picture]')).map(e => e.closest('.section-content').id.slice(4)));
  check(ids.length === 14, name + ': ' + ids.length + ' live pictures');
  for(const id of ids){
    await lesson(page, id);
    const r = await page.evaluate(function(i){
      const lv = document.querySelector('#sec-' + i + ' .lv'), shown = e => e.getClientRects().length;
      const box = lv.getBoundingClientRect();
      return { h: lv.offsetHeight, text: lv.textContent.trim().length, picture: document.querySelector('#sec-' + i + ' [data-picture]').dataset.picture === i,
        spill: Array.from(lv.querySelectorAll('*')).filter(e => shown(e) && (e.getBoundingClientRect().right > box.right + 1 || e.getBoundingClientRect().left < box.left - 1)).map(e => e.id || e.className).slice(0, 3).join(),
        small: Array.from(lv.querySelectorAll('button, input')).filter(e => shown(e) && (e.closest('label') || e).offsetHeight < 44).length };
    }, id);
    check(r.text > 40 && r.picture, `${name} ${id}: picture did not draw`);
    check(r.h < 600, `${name} ${id}: picture is ${r.h}px tall`);
    check(!r.spill, `${name} ${id}: spills out: ${r.spill}`);
    check(!r.small, `${name} ${id}: ${r.small} controls too small to tap`);
  }
  check(!(await page.locator('.inline-demo, .lab-predict, #quickCheck, .qc-opt').count()), name + ': quiz left in a lesson');
  await page.context().close();
}

const lesson = async function(page, id){
  await page.evaluate(i => showSection(i), id);
  await page.waitForSelector('#sec-' + id + ' .lv', { state: 'attached' });
};
const slide = (page, id, v) => page.evaluate(function(a){ const e = document.getElementById(a[0]); e.value = a[1]; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, [id, v]);
const said = page => page.textContent('.section-content.active .lv-say');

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

// One payment, key to block, in lesson order, then the finish and the certificate
async function payment(browser, base){
  const page = await open(browser, base, {});
  const steps = () => page.evaluate(() => JOURNEY.filter(s => engage.journey[s.k]).map(s => s.k).join());
  await lesson(page, 'network'); await page.click('#lvSend');
  await page.waitForFunction(() => /Everyone has it/.test(document.querySelector('#sec-network .lv-say').textContent));
  check(await steps() === '', 'payment: sent before it existed');
  // From here, walk it the way a learner would: do the step, then follow the link under it
  await page.click('.lv-next button'); await page.waitForSelector('#lvMake', { state: 'visible' }); await page.click('#lvMake');
  const addr = await page.textContent('#lvAddr code');
  await page.click('#lvWords button:nth-child(4)');
  check(await page.textContent('#lvAddr code') !== addr && /somebody else/.test(await said(page)), 'wallet: a changed word kept the address');
  await page.click('#lvMake'); check(await page.textContent('#lvAddr code') === addr, 'wallet: the words did not bring the address back');
  await page.click('.lv-next button'); await page.waitForSelector('#lvBuild'); await slide(page, 'lvFee', 50); await page.click('#lvBuild');
  check((await said(page)).includes('0.1950'), 'payment: wrong change: ' + await said(page));
  await page.click('.lv-next button'); await page.waitForSelector('#lvSign'); await page.click('#lvSign'); await page.waitForSelector('.lv-slip.ok');
  await page.click('#lvSign'); await page.waitForSelector('.lv-slip.no'); await page.click('#lvSign'); await page.waitForSelector('.lv-slip.ok');
  await page.click('.lv-next button'); await page.waitForSelector('#lvSend'); await page.click('#lvSend'); await page.waitForFunction(() => engage.journey.sent);
  await page.click('.lv-next button'); await page.waitForSelector('#lvRun'); await page.click('#lvOne'); await page.click('#lvRun');
  await page.waitForSelector('.lv-hash.won', { timeout: 60000 });
  check(await steps() === 'key,addr,tx,sig,sent,block', 'payment: finished with ' + await steps());
  check(/^0000/.test(await page.evaluate(() => engage.journey.blockHash || '')), 'payment: block hash was not kept');
  check(await page.locator('#sec-mining .lv-pay li.got').count() === 5, 'payment: the five steps are not all marked');
  check(!(await page.evaluate(() => courseState().complete)), 'course counted as finished without the exam');
  await page.evaluate(function(){
    sectionOrder.forEach(s => abcVisited.add(s)); checkCompletion();
  });
  check(!(await page.locator('#abcCloseCardBtn').count()), 'opening every page still counts as finishing');
  await page.evaluate(function(){
    localStorage.setItem('abc_exam_v1', JSON.stringify({ passed: true, score: 24, date: '2026-12-21' })); checkCompletion();
  });
  check(await page.locator('#abcCloseCardBtn').count() === 1, 'finishing everything did not count');
  await page.click('#abcCloseCardBtn');
  await page.evaluate(() => { showSection('finalexam'); document.getElementById('certArea').classList.remove('hidden'); });
  check(await page.locator('#finishCard li.ok').count() === 2, 'finish card is not all ticked');
  await page.click('#certMintBtn'); await page.waitForSelector('#certOutput:not(.hidden)');
  check((await page.textContent('#certHash')).length === 64, 'certificate has no ID');
  await page.context().close();
}

// The pictures reach their endings and say true things
async function play(browser, base){
  const page = await open(browser, base, { phone: true });
  const says = async function(re, what){ const s = await said(page); check(re.test(s), what + ': ' + s); };
  await lesson(page, 'money'); await slide(page, 'lvYears', 24); await says(/\$4,919/, 'money after 24 years');
  await lesson(page, 'deflation'); await slide(page, 'lvPrint', 5); await says(/costs \$100/, 'deflation at 5%');
  await lesson(page, 'pizza'); for(let i = 0; i < 8; i++) await page.click('#lvCut'); await says(/1 satoshi/, 'pizza after 8 cuts');
  await lesson(page, 'exchanges'); for(let i = 1; i <= 6; i++) await page.click('#lvPeople button:nth-child(' + i + ')');
  check(await page.locator('.lv-people .lost').count() === 4, 'exchange: four customers should be frozen');
  await lesson(page, 'blockchain'); await page.click('#lvTake');
  check(await page.locator('#lvMine .bad').count() === 4 && await page.locator('#lvThem .bad').count() === 0, 'blockchain: one edit should break blocks 2 to 5, only on your copy');
  await page.click('#lvTake'); await page.waitForSelector('#lvTake:not([disabled])');
  check(await page.locator('#lvMine .ok').count() === 5 && await page.locator('#lvThem .ok').count() === 7, 'blockchain: a full forgery should still be two blocks behind');
  check(await page.evaluate(() => document.getElementById('lvThem').scrollWidth <= document.getElementById('lvThem').clientWidth), 'blockchain: seven blocks do not fit');
  await page.context().close();
}
async function playMore(browser, base){
  const page = await open(browser, base, { phone: true });
  const says = async function(re, what){ const s = await said(page); check(re.test(s), what + ': ' + s); };
  await lesson(page, 'difficulty'); await slide(page, 'lvMiners', 200); await says(/5 minutes/, 'difficulty before adjusting');
  await page.waitForFunction(() => /harder/.test(document.querySelector('#sec-difficulty .lv-say').textContent));
  check(await page.locator('#lvHour i').count() === 6, 'difficulty: not back to six blocks an hour');
  await lesson(page, 'locks'); await page.click('#lvKeys button:nth-child(1)'); await says(/can still spend/, 'one key lost');
  await page.click('#lvKeys button:nth-child(2)'); await says(/locked out/, 'two keys lost');
  await lesson(page, 'attackvectors'); await slide(page, 'lvShare', 10); check(/1 in 4,1\d\d/.test(await page.textContent('#lvOdds')), 'attack: 10% should match the whitepaper: ' + await page.textContent('#lvOdds'));
  await slide(page, 'lvShare', 50); check(await page.textContent('#lvOdds') === 'Always', 'attack: half should always win');
  await lesson(page, 'lightning'); for(let i = 0; i < 4; i++) await page.click('#lvPay'); await page.click('#lvClose');
  await says(/3 coffees.*2 transactions/, 'lightning'); check(await page.textContent('#lvYou') === '85,000 sats', 'lightning: wrong balance');
  await lesson(page, 'mining'); await page.click('#lvRun'); await page.evaluate(() => showSection('welcome')); await page.waitForTimeout(100);
  check(await page.evaluate(() => liveStops.length) === 0 && !(await page.locator('.lv #lvRun').count()), 'pictures keep running after leaving');
  // Read-only blocks and the scam messages
  await page.evaluate(() => showSection('inflation')); await page.waitForSelector('#sec-inflation [data-static] input', { state: 'attached' });
  await page.evaluate(() => showSection('consensus')); await page.waitForFunction(() => document.querySelector('#sec-consensus [data-static]').textContent.length > 100);
  await page.evaluate(() => showSection('scamdrill'));
  let seen = ''; for(let i = 0; i < 8; i++){ await page.click('#scamGame .lv-btn'); seen += /Scam\./.test(await page.textContent('#scamGame .lv-say')) ? 's' : 'g'; await page.click('#scamGame .lv-btn'); }
  check(seen === 'ssgssgss', 'scam messages: ' + seen);
  await page.context().close();
}

// The rabbit hole: every thought opens, reads well on a phone, and leads somewhere
async function rabbitAll(browser, base){
  const page = await open(browser, base, { phone: true });
  const course = await page.evaluate(() => ({ names: sectionNames, doors: HOLE_DOORS, recaps: Object.keys(HOLE_DOORS).filter(i => !document.querySelector('#sec-' + i + ' .lesson-recap')) }));
  check(!course.recaps.length, 'rabbit hole: lessons with no place for the link: ' + course.recaps);
  await page.evaluate(() => showSection('difficulty')); await page.click('#sec-difficulty .hole-door'); await page.waitForSelector('.window');
  check(/^Is Bitcoin a clock/.test(await page.textContent('h1')), 'rabbit hole: the lesson link opened the wrong thought');
  const bad = await page.evaluate(async function(c){
    const out = [];
    for(const id of Object.keys(c.doors)) if(!HOLES[c.doors[id][0]] || HOLES[c.doors[id][0]].q !== c.doors[id][1]) out.push('door on ' + id);
    for(const id of Object.keys(HOLES)){
      const h = HOLES[id];
      if(h.lesson && c.names[h.lesson] !== LESSONS[h.lesson]) out.push(id + ': lesson ' + h.lesson);
      if(/[\u2013\u2014]/.test(h.q + h.text)) out.push(id + ': long dash');
      history.replaceState(null, '', '#/' + id); render();
      const more = document.getElementById('more'); if(more) more.click();
      if(document.querySelector('h1').textContent !== h.q) out.push(id + ': wrong title');
      if(document.querySelectorAll('.hole').length !== h.next.length || !h.next.length) out.push(id + ': holes missing');
      if(document.documentElement.scrollWidth > innerWidth) out.push(id + ': scrolls sideways');
      if(/undefined/.test(document.body.innerText)) out.push(id + ': undefined');
      document.querySelectorAll('.hole').forEach(function(e){
        // The text block must sit inside the circle: check its corners against the radius
        const r = e.offsetWidth / 2, q = e.querySelector('span'), w = e.querySelector('.ways'), top = r - q.offsetTop, low = w.offsetTop + w.offsetHeight - r;
        if(Math.hypot(top, 0) > r || low > r || w.offsetHeight > 24) out.push(id + ' > ' + e.dataset.id + ': label does not fit');
        const range = document.createRange(); range.selectNodeContents(q); const c0 = e.getBoundingClientRect(), cx = c0.left + r, cy = c0.top + r;
        if(Array.from(range.getClientRects()).some(b => [[b.left, b.top + 3], [b.right, b.top + 3], [b.left, b.bottom - 3], [b.right, b.bottom - 3]].some(p => Math.hypot(p[0] - cx, p[1] - cy) > r))) out.push(id + ' > ' + e.dataset.id + ': words cross the edge');
      });
    }
    return out;
  }, course);
  check(!bad.length, 'rabbit hole: ' + bad.length + ' problems: ' + Array.from(new Set(bad)).slice(0, 8).join('; '));
  await page.context().close();
}
async function rabbitWalk(browser, base){
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' });
  const page = await ctx.newPage(); page.on('pageerror', e => check(false, 'rabbit hole error: ' + e.message));
  await page.goto(base + '/rabbit-hole/');
  check(await page.locator('.hole').count() === 1, 'rabbit hole: the surface should have one hole');
  check(await page.evaluate(() => Object.keys(HOLES).length) >= 500 && await page.locator('.starts a').count() === 8, 'rabbit hole: thoughts or starting questions are missing');
  await page.keyboard.press('Escape'); check(await page.evaluate(() => location.hash) === '', 'rabbit hole: Escape did something on the surface');
  const fall = async id => { await page.click('.hole[data-id="' + id + '"]', { force: true }); await page.waitForFunction(i => location.hash.endsWith('/' + i) && !document.querySelector('.fallen'), id); };
  await fall('what-is-money');
  const w = await page.evaluate(() => Array.from(document.querySelectorAll('.hole')).map(e => e.offsetWidth));
  check(w.length === 6 && w.slice(0, 5).every((x, i) => !i || x <= w[i - 1]), 'rabbit hole: not widest first: ' + w);
  for(const id of ['bitcoin-money', 'how-bitcoin', 'mining', 'difficulty', 'is-clock']) await fall(id);
  check(/6 thoughts down/.test(await page.textContent('.depth')) && await page.locator('a[href*="unchained.com"]').count() === 1, 'rabbit hole: the clock window is not right');
  for(const id of ['dead-reckoning', 'crowd-time', 'miners-lie']) check(await page.evaluate(i => HOLES['is-clock'].next.includes(i), id), 'rabbit hole: the clock does not open onto ' + id);
  await page.keyboard.press('Escape'); await page.waitForFunction(() => location.hash.endsWith('/difficulty'));
  await page.goBack(); await page.waitForFunction(() => location.hash.endsWith('/is-clock'));
  await page.goto(base + '/rabbit-hole/#/inflation/saving/borrower/saving'); check(await page.textContent('.depth') === '2 thoughts down', 'rabbit hole: a loop made the path longer');
  await page.goto(base + '/rabbit-hole/#/inflation/nonsense/saving'); check(await page.textContent('.depth') === 'One thought down', 'rabbit hole: an unknown thought did not stop the path');
  await page.goto(base + '/rabbit-hole/#'); await page.fill('#find', 'lost coins');
  check(/lost coins/.test(await page.textContent('#found a')), 'rabbit hole: search did not find lost coins');
  await page.click('#drop'); await page.waitForSelector('.window');
  await page.goto(base + '/rabbit-hole/#/retarget'); await page.click('.btn.solid'); await page.waitForSelector('#sec-difficulty.active');
  check(await page.locator('#nav-rabbit-hole').count() === 1 && await page.locator('.hole-card').count() === 1, 'rabbit hole: no way in from the course');
  await ctx.close();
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
  // Each group has its own browser context, so they run side by side
  const groups = { lessonsPhone: () => lessons(browser, base, true), lessonsDesktop: () => lessons(browser, base, false), picturesPhone: () => pictures(browser, base, true), picturesDesktop: () => pictures(browser, base, false), opening: () => opening(browser, base), payment: () => payment(browser, base), play: () => play(browser, base), playMore: () => playMore(browser, base), navigation: () => navigation(browser, base), figures: () => figures(browser, base), teacher: () => teacher(browser, base), content: () => content(browser, base), rabbitAll: () => rabbitAll(browser, base), rabbitWalk: () => rabbitWalk(browser, base) };
  // node tests/browser.js payment play   runs only those groups
  const only = process.argv.slice(2);
  await Promise.all(Object.keys(groups).filter(n => !only.length || only.includes(n)).map(async function(n){
    const t = Date.now(); await groups[n]();
    if(process.env.TIMES) console.log(n + ' ' + ((Date.now() - t) / 1000).toFixed(1) + 's');
  }));
  await browser.close(); server.close();
  failures.forEach(f => console.log('FAIL: ' + f));
  console.log(failures.length ? `${failures.length} of ${checks} checks failed` : `OK: ${checks} browser checks passed`);
  process.exit(failures.length ? 1 : 0);
})().catch(function(e){ console.error(e); process.exit(1); });
