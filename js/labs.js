// ═══════════════════════════════════════════════════════════════
//   PLAYABLE LABS: five labs you play rather than read
//   Run a central bank, race for a block, forge the chain,
//   win a 51% attack, slide coins across a Lightning channel.
//   Loads after demos.js (uses xdHead, xdStep, xdFmt, xdUsd,
//   attackerSuccess, sha256Hex) and before engage.js.
// ═══════════════════════════════════════════════════════════════
'use strict';

const calm = function(){ return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
const byId = function(i){ return document.getElementById(i); };

// Everything a lab starts (timers, frames) is registered here so leaving the lesson stops it
let labStops = [];
function labStopAll(){ labStops.forEach(function(f){ f(); }); labStops = []; }
function labEvery(ms, fn){
  const t = setInterval(fn, ms);
  const stop = function(){ clearInterval(t); };
  labStops.push(stop); return stop;
}
function labLater(ms, fn){
  const t = setTimeout(fn, ms);
  labStops.push(function(){ clearTimeout(t); });
}
function labFrames(fn){
  let id = 0, on = true;
  const loop = function(now){ if(!on) return; if(fn(now) === false){ on = false; return; } id = requestAnimationFrame(loop); };
  id = requestAnimationFrame(loop);
  const stop = function(){ on = false; cancelAnimationFrame(id); };
  labStops.push(stop); return stop;
}
// A canvas that stays sharp and follows its container's width
function labCanvas(cv, height){
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const w = Math.max(240, cv.clientWidth || cv.parentElement.clientWidth);
  cv.width = Math.round(w * dpr); cv.height = Math.round(height * dpr); cv.style.height = height + 'px';
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  return {c: c, w: w, h: height};
}
function labResize(fn){
  window.addEventListener('resize', fn);
  labStops.push(function(){ window.removeEventListener('resize', fn); });
}

const PLAY_LABS = {};

// ═══════════════ 1. RUN THE CENTRAL BANK ═══════════════
// Printing is always the popular answer today and always makes next year's bill bigger.
const CB_YEARS = [
  {t:'Recession', d:'Factories are closing and tax receipts have collapsed.', bill:22},
  {t:'A bank is about to fail', d:'Its depositors are queueing around the block.', bill:20},
  {t:'Election year', d:'You promised bigger pensions. Everyone remembers.', bill:18},
  {t:'War on the border', d:'The army needs fuel, steel and wages by Friday.', bill:28},
  {t:'The debt is due', d:'Interest on what you borrowed has to be paid.', bill:22},
  {t:'The harvest failed', d:'Food has to be bought from abroad.', bill:20},
  {t:'Public workers strike', d:'They want pay that keeps up with prices.', bill:20},
  {t:'Another election', d:'Your rival is promising everything.', bill:18},
  {t:'Lenders want out', d:'Foreign holders of your debt are selling.', bill:24},
  {t:'The last bill', d:'Pay this one and you retire.', bill:20}
];
function cbNew(){ return {year:0, price:1, trust:100, votes:62, extra:0, path:[1], over:null, printed:0}; }
function cbBill(s){ return Math.round(CB_YEARS[s.year].bill + s.extra); }
function cbStep(s, choice){
  const bill = cbBill(s);
  let infl = 0.02;
  if(choice === 'print'){
    s.printed++;
    infl += bill / 100 * (0.55 + Math.pow((100 - s.trust) / 38, 2));
    s.votes += 5; s.extra += bill * 0.22; s.trust -= 7 + bill * 0.25;
  } else {
    s.votes -= bill * (choice === 'tax' ? 0.72 : 0.62);
    s.extra = Math.max(0, s.extra - (choice === 'tax' ? 7 : 5)); s.trust += choice === 'tax' ? 5 : 7;
  }
  s.votes -= Math.min(14, infl * 22) - 2;
  s.price *= 1 + infl; s.path.push(s.price);
  s.trust = Math.max(0, Math.min(100, s.trust)); s.votes = Math.max(0, Math.min(100, s.votes));
  s.infl = infl; s.year++;
  if(s.trust <= 0) s.over = 'dead';
  else if(s.votes <= 0) s.over = 'out';
  else if(s.year >= CB_YEARS.length) s.over = 'made';
  return s;
}
PLAY_LABS.fiatgraveyard = {
  html: '<p class="demo-desc play-intro">You run the central bank and the treasury for ten years. Every year brings a bill you cannot pay. Keep your job, and keep the currency alive.</p>'
    + '<div class="cb-note" id="cbNote" aria-hidden="true"></div>'
    + '<div class="cb-meters"><div><span>Voters</span><b id="cbVotesN"></b><div class="cb-m"><i id="cbVotes"></i></div></div><div><span>Trust in the money</span><b id="cbTrustN"></b><div class="cb-m"><i id="cbTrust"></i></div></div></div>'
    + '<div class="cb-chart"><svg id="cbSvg" viewBox="0 0 320 110" preserveAspectRatio="none" aria-hidden="true"></svg><div class="cb-bread">A loaf of bread <strong id="cbBread">$2.00</strong></div></div>'
    + '<div class="cb-event" id="cbEvent" aria-live="polite"></div>'
    + '<div class="cb-choices" id="cbChoices"><button type="button" class="demo-btn demo-btn-orange" data-c="print">Print the money</button><button type="button" class="demo-btn demo-btn-ghost" data-c="tax">Raise taxes</button><button type="button" class="demo-btn demo-btn-ghost" data-c="cut">Cut spending</button></div>',
  init: function(){
    let s = cbNew();
    function note(){
      const face = Math.pow(10, Math.max(1, Math.floor(Math.log10(s.price * 20))));
      byId('cbNote').innerHTML = '<svg viewBox="0 0 300 104" style="--wear:' + (1 - s.trust / 140).toFixed(2) + '"><rect x="2" y="2" width="296" height="100" rx="8" class="cb-paper"/><rect x="10" y="10" width="280" height="84" rx="4" class="cb-line"/><circle cx="150" cy="52" r="30" class="cb-line"/><path d="M135 62h30M138 62V48m8 14V48m8 14V48m8 14V48M133 46h34l-17-11z" class="cb-line"/><text x="20" y="34" class="cb-face">' + face.toLocaleString('en-US') + '</text><text x="280" y="86" text-anchor="end" class="cb-face">' + face.toLocaleString('en-US') + '</text></svg>';
    }
    function chart(){
      const top = Math.max(2, Math.max.apply(null, s.path)), n = CB_YEARS.length;
      const pts = s.path.map(function(p, i){ return [i / n * 320, 104 - (p - 1) / (top - 1 || 1) * 92]; });
      const line = pts.map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      const last = pts[pts.length - 1];
      byId('cbSvg').innerHTML = '<polygon points="0,110 ' + line + ' ' + last[0].toFixed(1) + ',110" class="cb-area"/><polyline points="' + line + '" class="cb-path"/>';
    }
    function meter(id, v){ const e = byId(id); e.style.width = v + '%'; e.className = v < 25 ? 'low' : v < 50 ? 'mid' : ''; byId(id + 'N').textContent = Math.round(v); }
    function draw(said){
      note(); chart(); meter('cbVotes', s.votes); meter('cbTrust', s.trust);
      byId('cbBread').textContent = '$' + (s.price * 2).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
      const e = byId('cbEvent'), btns = byId('cbChoices');
      if(s.over){
        btns.classList.add('hidden');
        const x = s.price.toFixed(s.price < 10 ? 1 : 0);
        const end = {
          dead: ['The currency is dead', 'In year ' + s.year + ' shops stopped taking your money. Prices are ' + x + ' times where you started. Printing paid ' + s.printed + ' of your bills, and each time the next bill came back bigger.'],
          out: ['Voted out in year ' + s.year, 'You kept trust in the money at ' + Math.round(s.trust) + ', and voters hated paying for it. Your replacement won by promising to print. This is why the printer usually wins.'],
          made: [s.price > 3 ? 'You survived. The savers did not.' : 'You held the line', 'Ten years, and prices are ' + x + ' times higher. You printed ' + s.printed + ' time' + (s.printed === 1 ? '' : 's') + '. ' + (s.price > 3 ? 'Anyone who saved in your currency lost most of it.' : 'It took unpopular choices, over and over, with your job on the line each time. Few governments manage it for long.')]
        }[s.over];
        e.className = 'cb-event end ' + s.over;
        e.innerHTML = '<strong>' + end[0] + '</strong><p>' + end[1] + '</p><button type="button" class="demo-btn demo-btn-ghost" id="cbAgain">Try to do better</button>';
        byId('cbAgain').addEventListener('click', function(){ s = cbNew(); draw(); });
        return;
      }
      const y = CB_YEARS[s.year];
      btns.classList.remove('hidden');
      e.className = 'cb-event';
      e.innerHTML = (said ? '<div class="cb-said">' + said + '</div>' : '') + '<span class="cb-year">Year ' + (s.year + 1) + ' of 10</span><strong>' + y.t + '</strong><p>' + y.d + ' The bill is <b>' + cbBill(s) + '% of your budget</b>' + (s.extra > 6 ? ', and part of that is your own inflation coming back.' : '.') + '</p>';
    }
    byId('cbChoices').addEventListener('click', function(ev){
      const b = ev.target.closest('[data-c]'); if(!b || s.over) return;
      const c = b.dataset.c; cbStep(s, c);
      const p = Math.round(s.infl * 100);
      draw((c === 'print' ? 'Paid in full, and nobody had to vote on it.' : c === 'tax' ? 'Paid honestly. The phones have not stopped ringing.' : 'Paid honestly. There are protests outside.') + ' Prices rose ' + p + '%.');
      if(c === 'print' && !calm()){ const n = byId('cbNote'); n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); }
    });
    draw();
  }
};

// ═══════════════ 2. RACE FOR THE BLOCK ═══════════════
// Every dot is a real SHA-256 guess. Height = how rare the hash is, on a log scale.
const RACE_BITS = 16;
function hashRarity(h){ return -Math.log2((parseInt(h.slice(0, 12), 16) + 1) / Math.pow(16, 12)); }
PLAY_LABS.mining = {
  html: xdStep(1, 'Feel why nobody can steer a hash',
      '<input type="text" id="avaInput" value="Hello, Bitcoin!" class="demo-input" aria-label="Text to hash"/>'
      + '<div class="demo-hash" id="avaHash" style="margin-top:10px;"></div><div id="avaDiff" class="demo-desc" style="min-height:22px;margin-top:8px;" aria-live="polite">Change one letter and watch.</div>')
    + xdStep(2, 'Race three rivals for the block',
      '<p class="demo-desc" style="margin:0 0 12px;">Each dot is one real guess. The rarer the hash, the higher it flies. First dot over the line wins the block.</p>'
      + '<label class="xd-k" for="mineData" style="display:block;margin:0 0 6px;">Payment going into this block</label><input type="text" id="mineData" value="Alice pays Bob 0.5 BTC" class="demo-input" style="margin-bottom:12px;"/>'
      + '<div class="race-rigs" role="group" aria-label="Your mining rig"><button type="button" data-s="3">Laptop <span>3% of power</span></button><button type="button" data-s="25" class="active" aria-pressed="true">Garage <span>25%</span></button><button type="button" data-s="60">Warehouse <span>60%</span></button></div>'
      + '<canvas id="raceCv" class="play-cv" role="img" aria-label="Each dot is a guess. Dots rise higher the rarer the hash. The first to cross the target line wins."></canvas>'
      + '<div class="race-key" id="raceKey"></div>'
      + '<button type="button" class="demo-btn demo-btn-orange" id="mineBtn" style="margin-top:12px;">Start the race</button>'
      + '<div id="mineResult" class="race-win hidden" aria-live="polite"><strong id="raceWho"></strong><p id="raceWhy"></p><div class="demo-hash" id="mineHash"></div></div>'
      + '<button type="button" class="demo-btn demo-btn-ghost hidden" id="raceMany" style="margin-top:10px;">Now run 50 quick races</button><div id="raceTally" class="demo-desc" aria-live="polite"></div>'),
  init: function(){
    // Step 1
    let prev = '';
    const ava = byId('avaInput');
    const showAva = function(){
      const h = sha256Hex(ava.value), el = byId('avaHash');
      if(prev && h !== prev){
        let n = 0;
        el.innerHTML = h.split('').map(function(c, i){ if(c === prev[i]) return '<span style="color:var(--muted)">' + c + '</span>'; n++; return '<b>' + c + '</b>'; }).join('');
        byId('avaDiff').textContent = n + ' of 64 characters changed.';
      } else el.textContent = h;
      prev = h;
    };
    ava.addEventListener('input', showAva); showAva();

    // Step 2
    const M = [{n:'You', c:'#f59e0b'}, {n:'Big farm', c:'#60a5fa'}, {n:'Mid farm', c:'#a78bfa'}, {n:'Small farm', c:'#2dd4bf'}];
    let warm = 0, share = 25, G, dots = [], racing = false, guesses = 0, best = [0, 0, 0, 0], win = null;
    const rest = [0.5, 0.3, 0.2];
    function setShares(){ M[0].s = share / 100; rest.forEach(function(r, i){ M[i + 1].s = (1 - share / 100) * r; }); key(); }
    function key(){ byId('raceKey').innerHTML = M.map(function(m, i){ return '<span><i style="background:' + m.c + '"></i>' + m.n + ' <b>' + Math.round(m.s * 100) + '%</b></span>'; }).join(''); }
    function pick(){ let r = Math.random(); for(let i = 0; i < 4; i++){ r -= M[i].s; if(r < 0) return i; } return 3; }
    const top = 34;
    const yOf = function(v){ return G.h - 14 - Math.min(v, RACE_BITS + 1.6) / RACE_BITS * (G.h - 14 - top); };
    function size(){ G = labCanvas(byId('raceCv'), 230); paint(); }
    function paint(){
      const c = G.c; c.clearRect(0, 0, G.w, G.h);
      const lane = G.w / 4;
      M.forEach(function(m, i){
        if(i){ c.strokeStyle = 'rgba(255,255,255,0.06)'; c.beginPath(); c.moveTo(i * lane, 0); c.lineTo(i * lane, G.h); c.stroke(); }
        if(best[i]){ c.strokeStyle = m.c; c.globalAlpha = 0.55; c.lineWidth = 2; c.beginPath(); c.moveTo(i * lane + 6, yOf(best[i])); c.lineTo((i + 1) * lane - 6, yOf(best[i])); c.stroke(); c.globalAlpha = 1; }
      });
      c.setLineDash([6, 5]); c.lineWidth = 2; c.strokeStyle = '#4ade80'; c.beginPath(); c.moveTo(0, top); c.lineTo(G.w, top); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#4ade80'; c.font = '12px "Space Mono",monospace'; c.fillText('TARGET: hash starts with 0000', 6, 20);
      dots.forEach(function(d){ c.globalAlpha = d.win ? 1 : Math.max(0, d.a); c.fillStyle = M[d.m].c; c.beginPath(); c.arc(d.x, d.y, d.win ? 7 : 1.7, 0, 7); c.fill(); });
      c.globalAlpha = 1;
      if(win){ const r = 12 + win.r; c.strokeStyle = M[win.m].c; c.globalAlpha = Math.max(0, 1 - win.r / 90); c.lineWidth = 3; c.beginPath(); c.arc(win.x, win.y, r, 0, 7); c.stroke(); c.globalAlpha = 1; }
      if(racing || guesses){ c.fillStyle = 'rgba(255,255,255,0.75)'; c.textAlign = 'right'; c.fillText(xdFmt(guesses) + ' guesses', G.w - 6, 20 + (G.w < 380 ? 32 : 0)); c.textAlign = 'left'; }
    }
    function finish(m, h, nonce, v){
      racing = false;
      const lane = G.w / 4, d = {m: m, x: lane * (m + 0.5), y: yOf(v), win: true};
      dots.push(d); win = {m: m, x: d.x, y: d.y, r: 0};
      if(!calm()) labFrames(function(){ win.r += 3; dots.forEach(function(q){ if(!q.win) q.a -= 0.015; }); paint(); return win.r < 90; });
      paint();
      byId('raceWho').textContent = m === 0 ? 'You found the block.' : M[m].n + ' found it first.';
      byId('raceWho').style.color = M[m].c;
      byId('raceWhy').innerHTML = (m === 0 ? 'You collect 3.125 BTC plus fees. ' : 'They collect the reward, and everyone starts the next block from zero. ') + 'It took ' + xdFmt(guesses) + ' guesses between you, and one to check. The payment is confirmed whoever wins, because every miner was carrying it.';
      byId('mineHash').innerHTML = '<b>' + h.slice(0, 4) + '</b>' + h.slice(4);
      byId('mineResult').dataset.nonce = nonce;
      byId('mineResult').classList.remove('hidden'); byId('raceMany').classList.remove('hidden');
      byId('mineBtn').textContent = 'Race again'; byId('mineBtn').disabled = false; byId('raceMany').disabled = false;
    }
    byId('mineBtn').addEventListener('click', function(){
      if(racing) return;
      racing = true; guesses = 0; warm = 0; dots = []; best = [0, 0, 0, 0]; win = null;
      this.disabled = true; this.textContent = 'Racing...'; byId('raceMany').disabled = true;
      byId('mineResult').classList.add('hidden');
      const data = byId('mineData').value, seed = Math.floor(Math.random() * 1e9), lane = G.w / 4;
      labFrames(function(){
        const until = performance.now() + 9;
        // The rigs spin up over the first seconds, so a lucky early win is rare
        const rate = calm() ? 260 : Math.min(260, 6 + warm++ * 2);
        for(let k = 0; k < rate && performance.now() < until; k++){
          const m = pick(), nonce = seed + guesses; guesses++;
          const h = sha256Hex(data + '|' + M[m].n + '|' + nonce), v = hashRarity(h);
          if(v > best[m]) best[m] = v;
          if(v >= RACE_BITS){ finish(m, h, nonce, v); return false; }
          if(v > 4 || k % 4 === 0) dots.push({m: m, x: lane * m + 8 + Math.random() * (lane - 16), y: yOf(v), a: 0.35 + v / RACE_BITS});
        }
        dots.forEach(function(d){ d.a -= 0.02; });
        dots = dots.filter(function(d){ return d.a > 0; });
        paint();
      });
    });
    byId('raceMany').addEventListener('click', function(){
      if(racing) return;
      racing = true; const btn = this; btn.disabled = true; byId('mineBtn').disabled = true;
      let done = 0, mine = 0, n = 0;
      labFrames(function(){
        const until = performance.now() + 11;
        while(performance.now() < until && done < 50){
          const m = pick(); n++;
          // An easier target (12 bits) keeps this quick. The odds between miners are the same.
          if(sha256Hex('quick|' + m + '|' + Math.random() + n).startsWith('000')){ done++; if(m === 0) mine++; }
        }
        byId('raceTally').innerHTML = 'You won <strong>' + mine + ' of ' + done + '</strong>. With ' + share + '% of the power, expect about ' + Math.round(done * share / 100) + '.' + (done === 50 ? ' Mining is a lottery where electricity buys the tickets.' : '');
        if(done >= 50){ racing = false; btn.disabled = false; byId('mineBtn').disabled = false; return false; }
      });
    });
    document.querySelector('.race-rigs').addEventListener('click', function(e){
      const b = e.target.closest('button'); if(!b || racing) return;
      this.querySelectorAll('button').forEach(function(x){ x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      share = parseInt(b.dataset.s, 10); setShares(); byId('raceTally').textContent = '';
    });
    setShares(); size(); labResize(size);
  }
};

// ═══════════════ 3. STEAL IT BACK ═══════════════
// Five real proof-of-work blocks. Rewriting one snaps every link after it.
const FORGE_START = ['The miner earns 3.125 BTC', 'You pay Carol 0.3 BTC', 'Dan pays Erin 1.2 BTC', 'Erin pays Frank 0.4 BTC', 'Frank pays Gina 0.1 BTC'];
function forgeHash(b){ return sha256Hex(b.n + '|' + b.prev + '|' + b.data + '|' + b.nonce); }
function forgeMine(b){ b.nonce = 0; while(!forgeHash(b).startsWith('000')) b.nonce++; }
function forgeChain(){
  let prev = '0'.repeat(64);
  return FORGE_START.map(function(d, i){ const b = {n: i + 1, prev: prev, data: d, nonce: 0}; forgeMine(b); prev = forgeHash(b); return b; });
}
PLAY_LABS.blockchain = {
  html: '<p class="demo-desc play-intro">In block 2 you paid Carol. Change your copy of history so the coins never left you. Every hash here is real SHA-256.</p>'
    + '<button type="button" class="demo-btn demo-btn-red" id="fgSteal">Rewrite block 2: pay myself instead</button>'
    + '<div class="fg-wrap"><div><div class="fg-h">Your copy</div><div id="fgMine"></div></div><div class="fg-net"><div class="fg-h">Everyone else</div><div id="fgNet" aria-hidden="true"></div></div></div>'
    + '<div id="fgMsg" class="fg-msg" aria-live="polite">Five blocks, five valid links. Your copy matches everyone else\'s.</div>'
    + '<button type="button" class="demo-btn demo-btn-ghost" id="fgReset" style="margin-top:10px;">Start over</button>',
  init: function(){
    let chain, shown, net, busy, tries, stopNet, waves = 0;
    function mk(){
      byId('fgMine').innerHTML = chain.map(function(b, i){
        return (i ? '<div class="fg-link" id="fgL' + i + '"><svg viewBox="0 0 40 26" aria-hidden="true"><rect x="13" y="-7" width="14" height="19" rx="7"/><rect x="13" y="13" width="14" height="19" rx="7"/></svg></div>' : '')
          + '<div class="fg-block" id="fgB' + i + '"><div class="fg-top"><b>Block ' + b.n + '</b><span class="fg-st"></span></div><input aria-label="Block ' + b.n + ' contents" value="' + b.data + '"/><code></code><button type="button" class="demo-btn demo-btn-orange hidden">Redo this block\'s work</button></div>';
      }).join('');
      chain.forEach(function(b, i){
        const el = byId('fgB' + i);
        el.querySelector('input').addEventListener('input', function(){ if(busy){ this.value = b.data; return; } b.data = this.value; broke(i); });
        el.querySelector('button').addEventListener('click', function(){ redo(i); });
      });
      paint();
    }
    // Which blocks fail right now, worked out from the hashes themselves
    function truth(){
      let prev = '0'.repeat(64), ok = true;
      return chain.map(function(b){ const h = forgeHash(b); ok = ok && b.prev === prev && h.startsWith('000'); prev = h; return ok; });
    }
    function paint(){
      const first = shown.indexOf(false);
      chain.forEach(function(b, i){
        const el = byId('fgB' + i), h = forgeHash(b), ok = shown[i];
        el.classList.toggle('bad', !ok);
        el.querySelector('.fg-st').textContent = ok ? 'valid' : 'rejected';
        el.querySelector('code').innerHTML = '<b>' + h.slice(0, 3) + '</b>' + h.slice(3, 18) + '...';
        el.querySelector('button').classList.toggle('hidden', busy || i !== first);
        if(i) byId('fgL' + i).classList.toggle('snap', !ok);
      });
    }
    function drawNet(){
      byId('fgNet').innerHTML = Array.from({length: net}, function(_, i){ return '<i class="' + (i >= 5 ? 'new' : '') + '">' + (i + 1) + '</i>'; }).join('');
    }
    function startNet(){
      if(stopNet) return;
      stopNet = labEvery(5000, function(){ if(net < 14){ net++; drawNet(); } });
    }
    // The damage travels down the chain one block at a time
    function broke(i){
      const real = truth(), id = ++waves;
      startNet();
      const from = real.indexOf(false);
      if(from < 0){ shown = real; paint(); byId('fgMsg').textContent = 'That is the original text, so every hash matches again.'; return; }
      busy = !calm();
      const step = function(k){
        if(id !== waves) return;
        shown[k] = false; if(k === chain.length - 1) busy = false;
        paint();
        if(!calm()){ const el = byId('fgB' + k); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); }
        if(k < chain.length - 1){ if(calm()) step(k + 1); else labLater(420, function(){ step(k + 1); }); }
        else byId('fgMsg').innerHTML = '<strong>' + (chain.length - from) + ' blocks broken by one edit.</strong> Each block carries the hash of the one before, so the damage runs to the end. Redo the work, one block at a time. The others are not waiting for you.';
      };
      step(from);
    }
    function redo(i){
      if(busy) return;
      busy = true;
      const b = chain[i], el = byId('fgB' + i), code = el.querySelector('code');
      b.prev = i ? forgeHash(chain[i - 1]) : '0'.repeat(64); b.nonce = 0;
      paint(); el.classList.add('work'); el.querySelector('.fg-st').textContent = 'mining';
      labFrames(function(){
        for(let k = 0; k < (calm() ? 2000 : 110); k++){
          const h = forgeHash(b); tries++;
          if(h.startsWith('000')){
            busy = false; el.classList.remove('work'); shown = truth(); paint();
            const left = shown.filter(function(x){ return !x; }).length;
            if(left) byId('fgMsg').innerHTML = 'Block ' + b.n + ' fixed after ' + xdFmt(b.nonce + 1) + ' guesses. <strong>' + left + ' to go.</strong> The real chain is at block ' + net + '.';
            else {
              if(stopNet){ stopNet(); stopNet = null; }
              if(net <= 5){ net = 6; drawNet(); }
              byId('fgMsg').innerHTML = '<strong>Your forgery is flawless, and nobody wants it.</strong> It took ' + xdFmt(tries) + ' guesses and has 5 blocks. Everyone else has ' + net + '. Nodes follow the chain with the most work, so Carol keeps her coins. To win you would have to out-mine the rest of the world.';
            }
            return false;
          }
          b.nonce++;
        }
        code.textContent = forgeHash(b).slice(0, 18) + '...';
      });
    }
    function reset(){
      if(stopNet){ stopNet(); stopNet = null; }
      waves++; chain = forgeChain(); shown = [true, true, true, true, true]; net = 5; busy = false; tries = 0;
      mk(); drawNet(); byId('fgSteal').disabled = false;
      byId('fgMsg').textContent = 'Five blocks, five valid links. Your copy matches everyone else\'s.';
    }
    byId('fgSteal').addEventListener('click', function(){
      if(busy) return;
      this.disabled = true;
      chain[1].data = 'You pay yourself 0.3 BTC'; byId('fgB1').querySelector('input').value = chain[1].data;
      broke(1);
    });
    byId('fgReset').addEventListener('click', function(){ if(!busy) reset(); });
    reset();
  }
};

// ═══════════════ 4. 51% ATTACK ═══════════════
// The attacker starts one secret block ahead and wins by publishing a longer
// chain once the shop has seen z confirmations: the race in the whitepaper.
function attackRun(q, z){
  let honest = 0, secret = 1;
  for(let i = 0; i < 40000; i++){
    if(honest >= z && secret > honest) return true;
    if(honest - secret > (q >= 0.5 ? 2000 : 80)) return false;
    if(Math.random() < q) secret++; else honest++;
  }
  return q >= 0.5;
}
PLAY_LABS.attackvectors = {
  html: '<p class="demo-desc play-intro">You pay a shop, wait for it to hand over the goods, then publish a longer chain in which you never paid. You have mined one block in secret already. Can you get away with it?</p>'
    + '<label class="demo-desc" for="avShare" style="display:block;margin:0 0 4px;">Your share of the world\'s mining power: <strong id="avShareV" style="color:#f87171;"></strong></label>'
    + '<input type="range" id="avShare" min="1" max="60" value="30" style="width:100%;accent-color:#f87171;"/>'
    + '<label class="demo-desc" for="avConf" style="display:block;margin:12px 0 4px;">Confirmations the shop waits for: <strong id="avConfV" style="color:#4ade80;"></strong></label>'
    + '<input type="range" id="avConf" min="1" max="12" value="2" style="width:100%;accent-color:#4ade80;"/>'
    + '<canvas id="avCv" class="play-cv" role="img" aria-label="Two chains racing: the public chain above and your secret chain below"></canvas>'
    + '<div id="avMsg" class="fg-msg" aria-live="polite"></div>'
    + '<div class="xd-btns"><button type="button" class="demo-btn demo-btn-red" id="avGo">Launch the attack</button><button type="button" class="demo-btn demo-btn-ghost" id="avMany">Try it 1,000 times</button></div>'
    + '<div class="xd-stats av-stats"><div class="demo-stat"><div class="demo-stat-val" id="avTally">-</div><div class="demo-stat-label">Your last 1,000 attacks</div></div><div class="demo-stat"><div class="demo-stat-val" id="avProb"></div><div class="demo-stat-label">Whitepaper odds</div></div><div class="demo-stat"><div class="demo-stat-val" id="avCost"></div><div class="demo-stat-label">Rough cost per hour</div></div></div>'
    + '<p class="demo-desc" style="font-size:13px;">The whitepaper formula is an approximation, so your results will sit close to it, not exactly on it.</p>',
  init: function(){
    const B = 26;
    let G, honest = 0, secret = 1, running = false, state = '', cam = 0;
    const share = byId('avShare'), conf = byId('avConf');
    const q = function(){ return parseInt(share.value, 10) / 100; }, z = function(){ return parseInt(conf.value, 10); };
    const pct = function(p){ return p >= 0.9995 ? '100%' : p >= 0.01 ? (p * 100).toFixed(1) + '%' : p > 0 ? (p * 100).toPrecision(2) + '%' : '0%'; };
    function size(){ G = labCanvas(byId('avCv'), 176); paint(); }
    function box(x, y, col, label, fill){
      const c = G.c; c.lineWidth = 2; c.strokeStyle = col; c.fillStyle = fill || 'rgba(0,0,0,0.5)';
      c.beginPath(); if(c.roundRect) c.roundRect(x, y, B, B, 6); else c.rect(x, y, B, B); c.fill(); c.stroke();
      c.fillStyle = col; c.font = '12px "Space Mono",monospace'; c.textAlign = 'center'; c.fillText(label, x + B / 2, y + B / 2 + 4); c.textAlign = 'left';
    }
    function paint(){
      const c = G.c, STEP = G.w < 420 ? 31 : 40, X0 = 56; c.clearRect(0, 0, G.w, G.h);
      // Follow the longer chain, but never lose sight of the tip of the shorter one
      const want = Math.max(0, Math.min(X0 + Math.max(honest, secret, z()) * STEP + 12 - G.w, X0 + (Math.min(honest || 1, secret) - 1) * STEP - 4));
      cam = calm() || !running ? want : cam + (want - cam) * 0.15;
      const X = function(n){ return X0 + (n - 1) * STEP - cam; };
      const yH = 46, yS = 116, on = state === 'won';
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(36 - cam, 95); c.lineTo(X(1), yH + 13); c.moveTo(36 - cam, 95); c.lineTo(X(1), yS + 13); c.stroke();
      box(10 - cam, 82, '#e2e2f0', '');
      const gx = X(z()) + (B + STEP) / 2; c.setLineDash([4, 4]); c.strokeStyle = 'rgba(251,191,36,0.8)'; c.beginPath(); c.moveTo(gx, 30); c.lineTo(gx, G.h - 24); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#fbbf24'; c.font = '12px "Space Mono",monospace';
      c.textAlign = gx > G.w - 110 ? 'right' : 'left'; if(gx > 14) c.fillText(honest >= z() ? 'goods handed over' : 'shop waits to here', gx + (gx > G.w - 110 ? 14 : -10), G.h - 8); c.textAlign = 'left';
      const chain = function(n, y, col, fill){
        for(let i = 1; i <= n; i++){ const x = X(i); if(i > 1){ c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x - STEP + B, y + 13); c.lineTo(x, y + 13); c.stroke(); } if(x > -40 && x < G.w + 10) box(x, y, col, String(i), fill); }
      };
      c.globalAlpha = on ? 0.35 : 1; chain(honest, yH, '#4ade80', 'rgba(20,60,40,0.95)');
      c.globalAlpha = state === 'lost' ? 0.35 : 1; chain(secret, yS, '#f87171', 'rgba(70,20,28,0.95)'); c.globalAlpha = 1;
      c.fillStyle = 'rgba(11,11,24,0.8)'; c.fillRect(0, 0, G.w, 24);
      c.fillStyle = '#4ade80'; c.fillText('Public: ' + honest, 8, 16); c.fillStyle = '#f87171'; c.textAlign = 'right'; c.fillText('Your secret chain: ' + secret, G.w - 8, 16); c.textAlign = 'left';
    }
    function odds(){
      byId('avShareV').textContent = share.value + '%'; byId('avConfV').textContent = conf.value;
      byId('avProb').textContent = pct(attackerSuccess(q(), z()));
      const price = (typeof btcPrice !== 'undefined' && btcPrice > 0) ? btcPrice : 74000;
      // Your hash power against the honest remainder, priced at what honest miners earn
      byId('avCost').textContent = xdUsd(q() / (1 - q()) * 3.125 * price * 6);
      byId('avTally').textContent = '-';
      if(!running){ honest = 0; secret = 1; state = ''; paint(); byId('avMsg').textContent = q() >= 0.5 ? 'You hold the majority. Now see why people worry about it.' : 'The shop is waiting for its confirmations. Launch when ready.'; }
    }
    function end(won){
      running = false; state = won ? 'won' : 'lost'; paint();
      [share, conf, byId('avGo'), byId('avMany')].forEach(function(e){ e.disabled = false; });
      byId('avGo').textContent = 'Attack again';
      byId('avMsg').innerHTML = won
        ? '<strong style="color:#f87171;">You got away with it.</strong> Your chain is longer, so every node switches to it and your payment disappears. The goods are yours. You still could not touch anyone else\'s coins or mint new ones.'
        : '<strong style="color:#4ade80;">You ran out of road.</strong> You are ' + (honest - secret) + ' blocks behind and falling further back. Every block you mined in secret is worthless, and you paid the electricity for all of them.';
    }
    byId('avGo').addEventListener('click', function(){
      if(running) return;
      running = true; honest = 0; secret = 1; state = ''; cam = 0;
      [share, conf, this, byId('avMany')].forEach(function(e){ e.disabled = true; });
      byId('avMsg').textContent = 'Both sides are mining...';
      let next = 0, n = 0;
      labFrames(function(now){
        if(now >= next){
          if(honest >= z() && secret > honest){ end(true); return false; }
          if(honest - secret >= 8 && q() < 0.5){ end(false); return false; }
          if(n++ > 160){ // a majority always gets there; stop drawing and say so
            if(q() >= 0.5){ secret = honest + 1; end(true); } else end(false);
            return false;
          }
          if(Math.random() < q()) secret++; else honest++;
          next = now + (calm() ? 60 : n < 12 ? 430 : 170);
          byId('avMsg').textContent = secret > honest ? (honest >= z() ? 'You are ahead. Publish!' : 'You are ahead, but the shop has not handed over the goods yet.') : 'You are ' + (honest - secret) + ' behind.';
        }
        paint();
      });
    });
    byId('avMany').addEventListener('click', function(){
      if(running) return;
      let w = 0; for(let i = 0; i < 1000; i++) if(attackRun(q(), z())) w++;
      byId('avTally').textContent = xdFmt(w) + ' won';
      byId('avMsg').innerHTML = 'Out of 1,000 attacks with ' + share.value + '% of the power, <strong>' + xdFmt(w) + '</strong> succeeded.' + (q() < 0.5 ? ' Make the shop wait for more confirmations and run it again.' : ' With a majority, waiting does not save the shop.');
    });
    share.addEventListener('input', odds); conf.addEventListener('input', odds);
    size(); odds(); labResize(size);
  }
};

// ═══════════════ 5. LIGHTNING CHANNEL ═══════════════
// 50 coins of 2,000 sats. They slide; the blockchain below keeps ticking without them.
PLAY_LABS.lightning = {
  html: '<p class="demo-desc play-intro">Lock 100,000 sats into a channel with your local caf&eacute;, then drink coffee. Watch the coins, and watch the blockchain underneath.</p>'
    + '<div class="ln-stage" id="lnStage"><div class="ln-side you"><b>You</b><span id="lnYou">0</span></div><div class="ln-side cafe"><b>Caf&eacute;</b><span id="lnThem">0</span></div><div class="ln-beam"></div><div id="lnCoins" aria-hidden="true"></div></div>'
    + '<div id="lnMsg" class="fg-msg" aria-live="polite">Your coins are in your own wallet, on the blockchain.</div>'
    + '<div class="xd-btns"><button type="button" class="demo-btn demo-btn-orange" id="lnOpen">Open the channel</button><button type="button" class="demo-btn demo-btn-orange hidden" id="lnPay1">Buy a coffee</button><button type="button" class="demo-btn demo-btn-ghost hidden" id="lnPay10">Buy 10 coffees</button><button type="button" class="demo-btn demo-btn-ghost hidden" id="lnRefund">Caf&eacute; refunds one</button><button type="button" class="demo-btn demo-btn-green hidden" id="lnClose">Close and settle</button></div>'
    + '<div class="ln-chain"><div class="fg-h">Meanwhile, on the blockchain <span>(10 minutes per block, sped up)</span></div><div class="ln-blocks" id="lnBlocks" aria-hidden="true"></div></div>'
    + '<div class="xd-stats ln-stats"><div class="demo-stat"><div class="demo-stat-val" id="lnCount">0</div><div class="demo-stat-label">Lightning payments</div></div><div class="demo-stat"><div class="demo-stat-val" id="lnChain">0</div><div class="demo-stat-label">On-chain transactions</div></div></div>',
  init: function(){
    const N = 50, SATS = 2000;
    let you = N, count = 0, onchain = 0, open = false, closed = false, blocks = [0, 0, 0, 0, 0], pending = null, coins = [];
    const box = byId('lnCoins');
    for(let i = 0; i < N; i++){ const c = document.createElement('i'); box.appendChild(c); coins.push(c); }
    // Coin i sits with you while i < you. Each side is a 5-row pile hugging its edge.
    function place(){
      const w = byId('lnStage').clientWidth, gap = Math.min(19, (w / 2 - 20) / 10);
      coins.forEach(function(c, i){
        const mine = i < you, k = mine ? i : N - 1 - i, col = Math.floor(k / 5), row = k % 5;
        const x = mine ? 12 + col * gap : w - 12 - gap + 2 - col * gap;
        c.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (60 + row * 19) + 'px)';
        c.className = mine ? '' : 'theirs';
      });
      byId('lnYou').textContent = xdFmt(you * SATS) + ' sats'; byId('lnThem').textContent = xdFmt((N - you) * SATS) + ' sats';
      byId('lnCount').textContent = count; byId('lnChain').textContent = onchain;
    }
    function drawBlocks(){ byId('lnBlocks').innerHTML = blocks.slice(-7).map(function(b){ return '<i class="' + (b ? 'yours' : '') + '">' + (b === 1 ? 'open' : b === 2 ? 'close' : '') + '</i>'; }).join(''); }
    function say(h){ byId('lnMsg').innerHTML = h; }
    function show(ids, on){ ids.forEach(function(i){ byId(i).classList.toggle('hidden', !on); }); }
    function pay(n, toCafe){
      if(!open) return;
      if(toCafe && you < 1){ say('<strong>Your side is empty.</strong> A channel only slides the coins already inside it. Nothing can be overspent.'); return; }
      if(!toCafe && you >= N){ say('The caf&eacute; has nothing to send back yet.'); return; }
      let left = toCafe ? Math.min(n, you) : n; const total = left;
      const one = function(){
        you += toCafe ? -1 : 1; count++; left--; place();
        if(left > 0) labLater(calm() ? 0 : 90, one);
        else say((total > 1 ? total + ' payments' : 'Payment ' + count) + ' settled in under a second. You both signed the new balance. <strong>The blockchain heard nothing.</strong>');
      };
      one();
    }
    byId('lnOpen').addEventListener('click', function(){
      if(open || pending) return;
      if(closed){ you = N; count = 0; onchain = 0; closed = false; blocks = [0, 0, 0, 0, 0]; place(); drawBlocks(); }
      pending = 1; this.disabled = true; say('Waiting for the next block to confirm the channel...');
      byId('lnStage').classList.add('opening');
    });
    byId('lnPay1').addEventListener('click', function(){ pay(1, true); });
    byId('lnPay10').addEventListener('click', function(){ pay(10, true); });
    byId('lnRefund').addEventListener('click', function(){ pay(1, false); });
    byId('lnClose').addEventListener('click', function(){
      if(!open) return;
      open = false; pending = 2; show(['lnPay1', 'lnPay10', 'lnRefund', 'lnClose'], false); say('Sending the final balance to the blockchain...');
    });
    labEvery(calm() ? 700 : 2200, function(){
      if(closed) return;
      blocks.push(pending || 0);
      if(pending === 1){
        open = true; onchain++; byId('lnStage').className = 'ln-stage live';
        byId('lnOpen').classList.add('hidden'); show(['lnPay1', 'lnPay10', 'lnRefund', 'lnClose'], true);
        say('<strong>Channel open.</strong> That took one ordinary Bitcoin transaction. A coffee costs 2,000 sats, one coin.');
      } else if(pending === 2){
        onchain++; closed = true; byId('lnStage').className = 'ln-stage';
        const b = byId('lnOpen'); b.textContent = 'Open another channel'; b.disabled = false; b.classList.remove('hidden');
        say('<strong>Settled.</strong> ' + count + ' payment' + (count === 1 ? '' : 's') + ', and the blockchain recorded 2 transactions: the open and the close. You leave with ' + xdFmt(you * SATS) + ' sats and the caf&eacute; with ' + xdFmt((N - you) * SATS) + '.');
      }
      pending = null; drawBlocks(); place();
    });
    place(); drawBlocks(); labResize(place);
  }
};

quickChecks.fiatgraveyard = {q:'Why do governments under pressure so often choose to print?', ok:'Taxes and cuts hurt voters today, while the cost of printing arrives later and nobody signs for it', wrong:['Printing is the cheapest option in the long run','International law requires it in an emergency'], why:'Printing pays the bill now and spreads the cost across everyone holding the currency. That makes the next bill bigger, which is how one emergency turns into a habit.'};

// Merge into the demo system set up by app.js and demos.js
Object.keys(PLAY_LABS).forEach(function(k){
  EXTRA_DEMOS[k] = PLAY_LABS[k];
  modalInitFns[k] = PLAY_LABS[k].init;
});
