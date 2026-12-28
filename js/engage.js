// ═══════════════════════════════════════════════════════════════
//   ENGAGE: live pictures, your payment, reading depth, progress
//   Loads after app.js and uses its globals (sectionOrder, showSection,
//   currentSection, LIVE).
// ═══════════════════════════════════════════════════════════════
'use strict';

// ── Persistent state ──
const ENGAGE_KEY = 'abc_engage_v1';
const engage = (function(){
  let s = {};
  try { s = JSON.parse(localStorage.getItem(ENGAGE_KEY) || '{}') || {}; } catch(e){ s = {}; }
  s.journey = s.journey || {};  // artifacts carried through the payment lessons
  s.depth = s.depth || 'core';  // 'core' hides go-deeper blocks, 'deep' shows everything
  return s;
})();
function engageSave(){
  try { localStorage.setItem(ENGAGE_KEY, JSON.stringify(engage)); } catch(e){}
}

// ── Live pictures (js/live.js), mounted when their lesson is shown ──
let mountedLive = null;
function unmountLive(){
  if(!mountedLive) return;
  liveStopAll(); mountedLive.innerHTML = ''; delete mountedLive.dataset.mounted; mountedLive = null;
}
function mountLive(sectionId){
  const sec = document.getElementById('sec-' + sectionId);
  const read = sec && sec.querySelector('[data-static]');
  if(read && !read.dataset.mounted){
    read.dataset.mounted = '1';
    if(read.dataset.static === 'inflation'){
      read.innerHTML = INFLATION_CALC; runInflSim();
      read.addEventListener('input', runInflSim);
    } else { read.innerHTML = UPGRADE_COMPARE; initUpgradeCompare(); }
  }
  const host = sec && sec.querySelector('[data-picture]');
  if(mountedLive && mountedLive !== host) unmountLive();
  if(!host || host.dataset.mounted) return;
  const id = host.dataset.picture, L = LIVE[id];
  host.dataset.mounted = '1'; mountedLive = host;
  host.innerHTML = '<div class="lv">' + (L.pay ? '<div class="lv-pay"></div>' : '') + '<p class="lv-go">' + L.go + '</p>' + L.html
    + '<p class="lv-say" aria-live="polite"></p>' + (L.pay ? '<div class="lv-next"></div>' : '') + '</div>';
  const line = host.querySelector('.lv-say');
  L.init(function(i){ return document.getElementById(i); },
    function(html, tone){ line.innerHTML = html; line.className = 'lv-say ' + (tone || ''); },
    function(html){ host.querySelector('.lv-go').innerHTML = html; });
  if(L.pay) renderPay();
}

// ── Mount whenever its lesson becomes the visible one ──
function mountWhenVisible(id){
  let tries = 0;
  (function wait(){
    const sec = document.getElementById('sec-' + id);
    if(currentSection === id && sec && sec.classList.contains('active')){
      mountLive(id);
      if(typeof onSectionShown === 'function') onSectionShown(id);
      return;
    }
    if(++tries < 120) setTimeout(wait, 50);
  })();
}

// ═══════════════════════════════════════════════════════════════
//   YOUR PAYMENT: one payment carried through five lessons
//   Make a key, build a payment, sign it, send it, mine it.
//   Each picture works on its own too, and links to the next step.
// ═══════════════════════════════════════════════════════════════
const JOURNEY = [
  {k:'key',   label:'Key',   lab:'keys',         go:'make a wallet'},
  {k:'addr',  label:'',      lab:'keys',         go:'make a wallet'},
  {k:'tx',    label:'Built', lab:'transactions', go:'build your payment'},
  {k:'sig',   label:'Signed',lab:'signatures',   go:'sign your payment'},
  {k:'sent',  label:'Sent',  lab:'network',      go:'send your payment'},
  {k:'block', label:'Mined', lab:'mining',       go:'mine your payment'}
];
function journeyNext(){ return JOURNEY.filter(function(s){ return !engage.journey[s.k]; })[0]; }
function journeySet(k, value){
  const first = !engage.journey[k];
  // The steps only make sense in order: an unsigned payment cannot be sent
  if(first && journeyNext().k !== k) return;
  engage.journey[k] = value || true;
  engageSave();
  renderPay();
  if(first){ renderHome(); checkCompletion(); }
}

// A small picture drawn from an address, so every learner's payment looks like their own
function payArt(size, from){
  const h = sha256Hex(from), cell = 100 / 7;
  let out = '';
  for(let y = 0; y < 7; y++) for(let x = 0; x < 4; x++){
    const v = parseInt(h[y * 4 + x], 16); if(v < 8) continue;
    const fill = v > 12 ? '#fcd34d' : v > 10 ? '#d97706' : '#f59e0b';
    [x, 6 - x].forEach(function(px, i){ if(i && px === x) return; out += '<rect x="' + (px * cell).toFixed(2) + '" y="' + (y * cell).toFixed(2) + '" width="' + (cell + 0.3).toFixed(2) + '" height="' + (cell + 0.3).toFixed(2) + '" fill="' + fill + '"/>'; });
  }
  return '<svg class="pay-art" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true">' + out + '</svg>';
}
function short(h, n){ n = n || 6; return h.length > n * 2 + 3 ? h.slice(0, n) + '...' + h.slice(-n) : h; }

// The line above the picture (where the payment is) and the link below it (where it goes next)
function renderPay(){
  if(!mountedLive) return;
  const id = mountedLive.dataset.picture, L = LIVE[id], top = mountedLive.querySelector('.lv-pay'), foot = mountedLive.querySelector('.lv-next');
  if(!L.pay || !top) return;
  const j = engage.journey, next = journeyNext();
  top.innerHTML = (j.address ? payArt(26, j.address) : '') + '<b>Your payment</b><ol>' + JOURNEY.filter(function(s){ return s.label; }).map(function(s){
    return '<li class="' + (j[s.k] ? 'got' : '') + '"' + (s.lab === id ? ' aria-current="step"' : '') + '>' + s.label + '</li>';
  }).join('') + '</ol>';
  const done = L.pay.every(function(k){ return j[k]; });
  foot.innerHTML = !next ? '<button type="button" data-section="blockchain">Your payment is in a block. Now try to take it back &rarr;</button>'
    : done ? '<button type="button" data-section="' + next.lab + '">Next: ' + next.go + ' &rarr;</button>'
    : next.lab !== id ? '<button type="button" data-section="' + next.lab + '">To use your own payment here, first ' + next.go + ' &rarr;</button>' : '';
}

// ═══════════════════════════════════════════════════════════════
//   GO DEEPER: supporting detail is collapsed until asked for
// ═══════════════════════════════════════════════════════════════
const DEEP_HEADINGS = [
  'Case Study: The Coldcard', 'Case Study: Zcash', 'How the Federal Reserve Actually Creates Money',
  'U.S. Government Income Statement', 'Interest on Debt vs Defense', 'Red Ink Is Bipartisan',
  'The Scoreboard Since 1971', 'Is All of This Really Because of 1971', 'Why the Fiat System Cannot Let Deflation Win',
  'The Usual Suspects', 'Censorship in practice', 'The "nothing at stake" problem', 'Why Proof of Work distributes',
  'Expert Timeline Estimates', 'Satoshi on SHA-256 Breaking', 'Satoshi Already Addressed This',
  'The problem with pricing Bitcoin in USD', 'Why Bitcoin Makes a Strong Treasury Asset',
  'The BIP Process', 'Current & Proposed Changes', 'Lightning Network Growth', 'Why Value Migrates to Bitcoin'
];
function setupDeepBlocks(){
  document.querySelectorAll('.section-content > .glass').forEach(function(card){
    const h = card.querySelector(':scope > .text-sm.font-bold');
    if(!h) return;
    const title = h.textContent.replace(/\[\d+\]/g, '').trim();
    if(!DEEP_HEADINGS.some(function(d){ return title.indexOf(d) >= 0; })) return;
    card.dataset.depth = 'deep';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'deep-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span class="deep-plus" aria-hidden="true">+</span><span class="deep-label">Go deeper</span><span class="deep-title">' + title.replace(/^[^A-Za-z0-9"]+/, '') + '</span>';
    card.insertAdjacentElement('beforebegin', btn);
    btn.addEventListener('click', function(){
      const open = card.classList.toggle('deep-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('.deep-plus').textContent = open ? '−' : '+';
    });
  });
  applyDepth();
}
function applyDepth(){
  document.documentElement.classList.toggle('depth-deep', engage.depth === 'deep');
  document.querySelectorAll('.depth-switch button').forEach(function(b){
    b.setAttribute('aria-pressed', b.dataset.depth === engage.depth ? 'true' : 'false');
  });
}
function renderDepthSwitch(sectionId){
  const sec = document.getElementById('sec-' + sectionId);
  if(!sec || sec.querySelector('.depth-switch') || !sec.querySelector('[data-depth="deep"]')) return;
  const n = sec.querySelectorAll('[data-depth="deep"]').length;
  const sw = document.createElement('div');
  sw.className = 'depth-switch'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Reading depth');
  sw.innerHTML = '<span>Reading depth</span><button type="button" data-depth="core">Essentials</button><button type="button" data-depth="deep">Everything (+' + n + ')</button>';
  (sec.querySelector('.lesson-goal') || sec.querySelector('.section-subtitle')).insertAdjacentElement('afterend', sw);
  sw.addEventListener('click', function(e){
    const b = e.target.closest('button'); if(!b) return;
    engage.depth = b.dataset.depth; engageSave(); applyDepth();
  });
  applyDepth();
}

// ═══════════════════════════════════════════════════════════════
//   PROGRESS: chapter rings, welcome card
// ═══════════════════════════════════════════════════════════════
function chapters(){
  const out = [];
  document.querySelectorAll('#left-sidebar .nav-group-label, .nav-group-label').forEach(function(g){
    if(!g.id || out.some(function(c){ return c.id === g.id; })) return;
    const lessons = Array.prototype.map.call(document.querySelectorAll('.nav-item[aria-describedby="' + g.id + '"]'), function(n){ return n.dataset.section; });
    if(lessons.length) out.push({id: g.id, el: g, name: g.textContent.replace(/\s*\d+\/\d+\s*$/, '').trim(), lessons: lessons});
  });
  return out;
}
function chapterStats(c){
  const seen = c.lessons.filter(function(l){ return abcVisited.has(l); }).length;
  return {seen: seen, total: c.lessons.length, complete: seen === c.lessons.length};
}
function ringSVG(frac, complete){
  const r = 7, c = 2 * Math.PI * r;
  return '<svg class="ch-ring" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="' + r + '" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3"/>'
    + '<circle cx="10" cy="10" r="' + r + '" fill="none" stroke="' + (complete ? '#4ade80' : '#f59e0b') + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + (c * frac).toFixed(2) + ' ' + c.toFixed(2) + '" transform="rotate(-90 10 10)"/></svg>';
}
function renderProgress(){
  chapters().forEach(function(c){
    const s = chapterStats(c);
    const frac = s.seen / s.total;
    let badge = c.el.querySelector('.ch-prog');
    if(!badge){ badge = document.createElement('span'); badge.className = 'ch-prog'; c.el.appendChild(badge); }
    badge.innerHTML = ringSVG(frac, s.complete);
    badge.title = s.seen + ' of ' + s.total + ' lessons read';
    c.el.classList.toggle('ch-complete', s.complete);
  });
}

function renderHome(){
  const sec = document.getElementById('sec-welcome');
  if(!sec) return;
  const total = sectionOrder.length - 1; // the welcome page is not a lesson
  const seen = sectionOrder.filter(function(x){ return x !== 'welcome' && abcVisited.has(x); }).length;
  const started = seen > 0;
  let card = document.getElementById('homeProgress');
  if(!started){ if(card) card.remove(); return; }
  if(!card){
    card = document.createElement('div'); card.id = 'homeProgress';
    const hero = sec.querySelector('.welcome-hero') || sec;
    const h1 = hero.querySelector('h1');
    (h1 || hero.firstElementChild).insertAdjacentElement('beforebegin', card);
  }
  const last = (abcLastSection && abcLastSection !== 'welcome') ? abcLastSection : null;
  // Resume at the first unread lesson after the furthest one read
  let resume = null;
  for(let i = 1; i < sectionOrder.length; i++){ if(!abcVisited.has(sectionOrder[i])){ resume = sectionOrder[i]; break; } }
  const ch = chapters();
  const jDone = courseState().steps;
  card.innerHTML = '<div class="home-prog-head">Welcome back</div>'
    + '<div class="home-prog-stats"><div><strong>' + seen + '</strong><span>of ' + total + ' lessons read</span></div>'
    + '<div><strong>' + jDone + '</strong><span>of 5 payment steps</span></div></div>'
    + '<div class="home-prog-ch">' + ch.map(function(c){
        const s = chapterStats(c), frac = s.seen / s.total;
        return '<button type="button" class="home-ch' + (s.complete ? ' complete' : '') + '" data-section="' + (c.lessons.filter(function(l){ return !abcVisited.has(l); })[0] || c.lessons[0]) + '" title="' + c.name + '">'
          + ringSVG(frac, s.complete) + '<span>' + c.name.replace(/^([IVX]+)\..*$/, '$1') + '</span></button>';
      }).join('') + '</div>'
    + '<div class="home-prog-btns">'
    + (resume ? '<button type="button" class="btn-orange" data-section="' + resume + '">Continue: ' + (sectionNames[resume] || resume) + ' &rarr;</button>' : '<button type="button" class="btn-orange" data-section="finalexam">Take the final exam &rarr;</button>')
    + (last && last !== resume ? '<button type="button" class="home-last" data-section="' + last + '">Back to ' + (sectionNames[last] || last) + '</button>' : '')
    + '</div>';
}

// Finishing means doing the work: the payment and the exam. Opening pages does not count.
function courseState(){
  const steps = JOURNEY.filter(function(s){ return s.label && engage.journey[s.k]; }).length;
  let exam = null; try { exam = JSON.parse(localStorage.getItem('abc_exam_v1') || 'null'); } catch(e){}
  const passed = !!(exam && exam.passed);
  return {steps: steps, passed: passed, complete: !journeyNext() && passed};
}
function renderFinish(){
  const at = document.getElementById('examIntro'); if(!at) return;
  let el = document.getElementById('finishCard');
  if(!el){ el = document.createElement('div'); el.id = 'finishCard'; at.insertAdjacentElement('beforebegin', el); }
  const s = courseState(), next = journeyNext();
  const row = function(ok, name, detail, btn){ return '<li class="' + (ok ? 'ok' : '') + '"><i aria-hidden="true">' + (ok ? '&#10003;' : '') + '</i><div><b>' + name + '</b><span>' + detail + '</span></div>' + (ok ? '' : btn) + '</li>'; };
  el.innerHTML = '<h3>' + (s.complete ? 'You finished the course' : 'What finishing looks like') + '</h3><ul>'
    + row(!next, 'Your payment, from key to block', s.steps + ' of 5 steps', next ? '<button type="button" data-section="' + next.lab + '">Next step &rarr;</button>' : '')
    + row(s.passed, 'The final exam', s.passed ? 'Passed' : '20 of 25 to pass', '') + '</ul>'
    + '<p>' + (s.complete ? 'Your certificate carries your own key, payment and block.' : 'You can take the exam at any time. Do the rest and your certificate shows your own key, payment and block.') + '</p>';
}
// A way into the rabbit hole (rabbit-hole/) from the end of a lesson, at the thought it raises
const HOLE_DOORS = {
  money: ['salability', 'What is salability?'], inflation: ['cantillon', 'Who receives new money first?'], faithcredit: ['promise', 'What carries the promise?'],
  year1971: ['house', 'Why are houses so expensive?'], deflation: ['booth', 'Why does Jeff Booth say deflation is good?'], fiatgraveyard: ['weimar', 'What was it like to live through the German hyperinflation?'],
  pizza: ['market-price', 'Was that a market price?'], digimoney: ['bitgold', 'What problem was bit gold actually stuck on?'], satoshi: ['living-founder', 'What would a living founder be asked to do?'],
  whitepaper: ['timestamp-server', 'What does the timestamp server actually do?'], powvpos: ['nothing-stake', 'What is nothing at stake?'], myths: ['intrinsic', 'What is intrinsic value supposed to mean?'],
  tulips: ['ponzi', 'What would make it a Ponzi, structurally?'], quantum: ['break-curve', 'What would it mean to break the curve?'], goldvsbtc: ['audit-supply', 'What does it cost to audit the whole supply?'],
  wallets: ['descriptor', 'What is an output descriptor?'], exchanges: ['reserve-proof', 'What does a reserve proof fail to show?'], sending: ['fee-low', 'What if the fee was too small?'], security: ['two-keys', 'How much safer are two keys than one?'],
  network: ['spread', 'How does a transaction spread?'], node: ['audit-supply', 'What does it cost to audit the whole supply?'], mining: ['what-bought', 'What did the miner actually buy?'], blockchain: ['rai-ledger', 'Can a story be a ledger?'],
  blocks: ['nonce-out', 'What happens when the nonce runs out?'], difficulty: ['is-clock', 'Is Bitcoin a clock?'], attackvectors: ['time-warp', 'What is a time-warp?'], transactions: ['what-moves', 'What moves when the coins move?'],
  outputs: ['set-and-chain', 'Why do nodes keep a set and a chain?'], locks: ['time-locks', 'How does a coin know what day it is?'], keys: ['checksum-word', 'How does the checksum catch a bad word?'], privatekeys: ['bad-random', 'What happens when the random number is not random?'],
  publickeys: ['key-hashed', 'Why not put the public key in the address?'], signatures: ['which-bytes', 'Which bytes does the signature cover?'], consensus: ['who-can-stop', 'Who can stop a change, and who cannot start one?'], lightning: ['hashed-timelock', 'What is a hashed timelock?'],
  perspective: ['sats-ruler', 'What if the ruler is sats?'], adoption: ['wall-street', 'Is Wall Street taking over Bitcoin?'], altcoins: ['premine', 'What is a premine?'], caseagainst: ['what-kills', 'What would actually kill Bitcoin?'],
  toolate: ['adoption-curve', 'Does new technology always follow an S-curve?'], firstbitcoin: ['fees-buying', 'Why did I get less bitcoin than I paid for?'], scamdrill: ['not-your-fault', 'Why do smart people fall for it?'], lore: ['hal', 'Who was Hal Finney?'],
  signetlab: ['run-node', 'Is it hard to run my own node?']
};
function renderHoleDoor(id){
  const d = HOLE_DOORS[id], recap = document.querySelector('#sec-' + id + ' .lesson-recap');
  if(!d || !recap || recap.querySelector('.hole-door')) return;
  recap.insertAdjacentHTML('beforeend', '<a class="hole-door" href="/rabbit-hole/#/' + d[0] + '">Fall further: ' + d[1] + '</a>');
}
function onSectionShown(id){
  renderHoleDoor(id);
  if(id === 'finalexam') renderFinish();
  renderDepthSwitch(id);
  renderProgress();
  if(id === 'welcome') renderHome();
}

setupDeepBlocks();
renderProgress();
renderHome();

// Wire into navigation last, once everything above is defined
(function(){
  const original = showSection;
  window.showSection = showSection = function(id){
    const before = currentSection;
    original(id);
    if(id !== before) unmountLive();
    mountWhenVisible(id);
  };
  mountWhenVisible(currentSection);
})();

// ═══════════════════════════════════════════════════════════════
//   LIVE FIGURES: anything that depends on price, supply or the
//   gold ratio is computed, with dated fallbacks when offline.
// ═══════════════════════════════════════════════════════════════
const LIVE_FALLBACK = {price: 74000, gold: 4000, height: 976000}; // mid-November 2026
function supplyAtHeight(h){
  let supply = 0, reward = 50, left = h + 1;
  while(left > 0 && reward > 0){ const n = Math.min(left, 210000); supply += n * reward; left -= n; reward /= 2; }
  return supply;
}
let liveHeight = 0;
window.liveBtc = function(){
  const price = (typeof btcPrice !== 'undefined' && btcPrice > 0) ? btcPrice : LIVE_FALLBACK.price;
  const gold = (typeof goldPrice !== 'undefined' && goldPrice > 0) ? goldPrice : LIVE_FALLBACK.gold;
  const height = liveHeight || LIVE_FALLBACK.height;
  return {price: price, gold: gold, height: height, supply: supplyAtHeight(height)};
};
function usdWords(n){
  if(n >= 1e12) return '$' + (n / 1e12).toFixed(2).replace(/\.?0+$/, '') + ' trillion';
  if(n >= 1e9) return '$' + (n / 1e9).toFixed(n >= 1e10 ? 0 : 1) + ' billion';
  if(n >= 1e6) return '$' + Math.round(n / 1e6) + ' million';
  return '$' + (n >= 10000 ? Math.round(n / 1000) * 1000 : Math.round(n)).toLocaleString('en-US');
}
function renderLiveFigures(){
  const v = window.liveBtc(), mcap = v.price * v.supply;
  const GLOBAL_STORE_OF_VALUE = 9e14; // ~$900T, see reference [38]
  document.querySelectorAll('[data-btc]').forEach(function(el){ el.textContent = 'about ' + usdWords(parseFloat(el.dataset.btc) * v.price); });
  const set = function(key, text){ document.querySelectorAll('[data-live="' + key + '"]').forEach(function(el){ el.textContent = text; }); };
  set('mcap', '~$' + (mcap / 1e12).toFixed(1) + 'T');
  set('mcapWords', usdWords(mcap));
  set('mcapShare', '(' + (mcap / GLOBAL_STORE_OF_VALUE * 100).toFixed(2) + '%)');
  set('supplyM', (v.supply / 1e6).toFixed(2) + 'M');
  set('goldOz', 'about ' + Math.round(v.price / v.gold));
  set('goldOzShort', '~' + Math.round(v.price / v.gold) + ' oz');
  const ms = document.getElementById('minedSupply'); if(ms) ms.textContent = liveHeight ? Math.floor(v.supply).toLocaleString('en-US') : '~' + (v.supply / 1e6).toFixed(1) + 'M';
  if(typeof window.updateCaptureCalc === 'function') window.updateCaptureCalc();
}
(function(){
  const bh = document.getElementById('blockHeight');
  const read = function(){ const n = bh ? parseInt(bh.textContent.replace(/[^\d]/g, ''), 10) || 0 : 0; if(n > 900000) liveHeight = n; renderLiveFigures(); };
  if(bh) new MutationObserver(read).observe(bh, {childList: true, characterData: true, subtree: true});
  const bp = document.getElementById('btcPrice');
  if(bp) new MutationObserver(renderLiveFigures).observe(bp, {childList: true, characterData: true, subtree: true});
  renderLiveFigures();
})();
