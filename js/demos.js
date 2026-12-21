// ═══════════════════════════════════════════════════════════════
//   PRACTICE: the sending rehearsal, plus shared maths and exam questions
//   Loads after app.js (uses quickChecks, sha256Hex) and before live.js.
// ═══════════════════════════════════════════════════════════════
'use strict';

// ── More questions for the final exam pool ──
Object.assign(quickChecks, {
  lightning: {q:'Why can you not send more through a channel than your side of it holds?', ok:'A channel only slides the coins locked inside it back and forth - your side is your spendable balance', wrong:['Lightning nodes charge a penalty above a set limit','Miners cap the size of Lightning payments'], why:'Opening a channel locks a fixed amount of bitcoin on-chain. Every payment just moves the dividing line between the two sides. Nothing is created, so nothing can be overspent.'},
  powvpos: {q:'A brand-new proof-of-stake node is offered two histories, both correctly signed. What does it need to choose?', ok:'A recent checkpoint from a source it already trusts', wrong:['Nothing - the longer list of signatures wins','More electricity than the attacker'], why:'Old signing keys cost nothing to reuse, so signatures alone cannot rank two histories. Proof-of-stake designs handle this with trusted checkpoints. Proof of work needs none: the work itself is the evidence.'},
  attackvectors: {q:'Why do exchanges wait for more confirmations on a large deposit than a shop does for a coffee?', ok:'Each confirmation makes a reversal exponentially less likely, and a bigger payment justifies a bigger attack', wrong:['Large transactions take longer to download','Miners process small payments first'], why:'An attacker only tries a reversal worth more than it costs. Six confirmations push the odds for a 10% attacker to about 1 in 4,000, which is why six became the convention for large sums.'},
  exchanges: {q:'An exchange shows you a balance of 1 BTC. What do you actually own?', ok:'A promise from the exchange to hand over 1 BTC if you ask and it is able to', wrong:['One specific bitcoin recorded in your name on the blockchain','A share of the exchange itself'], why:'The number on the screen is an entry in the company\'s own database. The coins sit in wallets the exchange controls. It becomes your bitcoin only when you withdraw it to keys you hold.'},
  goldvsbtc: {q:'On which property does gold still clearly beat bitcoin?', ok:'Track record: five thousand years against under twenty', wrong:['Portability','Ease of verifying it is genuine'], why:'Bitcoin wins on scarcity, divisibility, portability and verifiability. Gold wins on history and on price stability today. An honest comparison says both.'},
  blocks: {q:'A miner swaps one transaction in a block that is already mined. What breaks first?', ok:'The merkle root changes, so the header hash changes and the proof of work is void', wrong:['Nothing, until another miner complains','Only the timestamp needs updating'], why:'The header does not list transactions. It holds one fingerprint of all of them. Touch any transaction and that fingerprint, the header hash and the proof of work all fall together.'}
});

quickChecks.fiatgraveyard = {q:'Why do governments under pressure so often choose to print?', ok:'Taxes and cuts hurt voters today, while the cost of printing arrives later and nobody signs for it', wrong:['Printing is the cheapest option in the long run','International law requires it in an emergency'], why:'Printing pays the bill now and spreads the cost across everyone holding the currency. That makes the next bill bigger, which is how one emergency turns into a habit.'};

// Probability an attacker with share q ever catches up from z blocks behind (Bitcoin whitepaper, section 11)
function attackerSuccess(q, z){
  if(q >= 0.5) return 1;
  const p = 1 - q, lambda = z * (q / p);
  let sum = 1;
  for(let k = 0; k <= z; k++){
    let poisson = Math.exp(-lambda);
    for(let i = 1; i <= k; i++) poisson *= lambda / i;
    sum -= poisson * (1 - Math.pow(q / p, z - k));
  }
  return Math.max(0, Math.min(1, sum));
}

// ═══════════════ SENDING BITCOIN (in-page demo, Sending lesson) ═══════════════
// Real bech32 checksum validation, a wallet balance, fees that change cost and
// waiting time, a review step, and a confirmation timeline.
(function(){
  const root = document.getElementById('sendLab');
  if(!root) return;
  const CH = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
  function polymod(v){ const G=[0x3b6a57b2,0x26508e6d,0x1ea119fa,0x3d4233dd,0x2a1462b3]; let c=1; for(const x of v){ const b=c>>>25; c=((c&0x1ffffff)<<5)^x; for(let i=0;i<5;i++) if((b>>i)&1) c^=G[i]; } return c>>>0; }
  function hrpExp(h){ const o=[]; for(const c of h) o.push(c.charCodeAt(0)>>5); o.push(0); for(const c of h) o.push(c.charCodeAt(0)&31); return o; }
  function encode(hrp, data){ const pm = polymod(hrpExp(hrp).concat(data,[0,0,0,0,0,0])) ^ 1; const cs=[]; for(let i=0;i<6;i++) cs.push((pm>>>(5*(5-i)))&31); return hrp+'1'+data.concat(cs).map(function(d){ return CH[d]; }).join(''); }
  // Returns null when valid, otherwise a plain-language reason
  function addressProblem(a){
    if(!a) return 'Enter a recipient address.';
    if(a !== a.toLowerCase() && a !== a.toUpperCase()) return 'Addresses are all lower case. Mixed case means it was typed or altered by hand.';
    a = a.toLowerCase();
    if(a.indexOf('bc1') !== 0) return 'This demo sends to modern addresses, which start with bc1. That text does not.';
    const body = a.slice(3);
    if(a.length !== 42 && a.length !== 62) return 'A bc1 address is 42 or 62 characters long. This one is ' + a.length + '.';
    const data = [];
    for(const c of body){ const i = CH.indexOf(c); if(i < 0) return 'The character "' + c + '" never appears in a Bitcoin address. Look-alikes such as 1, b, i and o are left out on purpose.'; data.push(i); }
    if(polymod(hrpExp('bc').concat(data)) !== 1) return 'The checksum does not match. One or more characters are wrong, so your wallet refuses to send. This built-in check is what catches typos.';
    return null;
  }
  function randomAddress(){ const d=[0]; for(let i=0;i<32;i++) d.push(Math.floor(Math.random()*32)); return encode('bc', d); }
  window.demoBech32Address = randomAddress;
  // Deterministic address from a hex hash (used by the wallet generator)
  window.demoBech32From = function(hex){ const d=[0]; for(let i=0;i<32;i++) d.push(parseInt(hex.substr(i*2,2),16)&31); return encode('bc', d); };

  const $ = function(i){ return document.getElementById(i); };
  const VSIZE = 141; // one input, two outputs, native SegWit
  let balance = 5000000; // sats
  let rates = {slow: 1, normal: 2, fast: 4}, liveFees = false;
  let timer = null;
  const price = function(){ return (typeof btcPrice !== 'undefined' && btcPrice > 0) ? btcPrice : 0; };
  const usd = function(sats){ const p = price(); return p ? ' (about $' + (sats / 1e8 * p).toLocaleString('en-US', {maximumFractionDigits: sats / 1e8 * p < 10 ? 2 : 0}) + ')' : ''; };
  const btc = function(sats){ return (sats / 1e8).toFixed(8).replace(/0{1,4}$/, '') + ' BTC'; };

  root.innerHTML =
      '<div class="send-bal"><span>Your wallet</span><strong id="sdBal"></strong></div>'
    + '<label class="demo-desc" for="sdAddr" style="display:block;margin:14px 0 6px;">Recipient address</label>'
    + '<input id="sdAddr" type="text" class="demo-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="bc1q..."/>'
    + '<div class="xd-btns"><button type="button" class="demo-btn demo-btn-ghost" id="sdPaste">Paste Alice\'s address</button><button type="button" class="demo-btn demo-btn-ghost" id="sdTypo">Paste it with one typo</button></div>'
    + '<div id="sdAddrMsg" class="demo-desc" aria-live="polite" style="min-height:20px;"></div>'
    + '<label class="demo-desc" for="sdAmt" style="display:block;margin:10px 0 6px;">Amount in BTC <span id="sdAmtUsd"></span></label>'
    + '<input id="sdAmt" type="number" class="demo-input" min="0" step="0.0001" value="0.001" inputmode="decimal"/>'
    + '<div class="demo-desc" style="margin:14px 0 6px;">Fee: you choose how much to bid for space in the next blocks <span id="sdFeeSrc"></span></div>'
    + '<div class="send-fees" role="radiogroup" aria-label="Fee level" id="sdFees"></div>'
    + '<div id="sdReview" class="send-review hidden" aria-live="polite"></div>'
    + '<div class="xd-btns"><button type="button" class="demo-btn demo-btn-orange" id="sdReviewBtn">Review payment</button><button type="button" class="demo-btn demo-btn-green hidden" id="sdSend">Sign and broadcast</button><button type="button" class="demo-btn demo-btn-ghost hidden" id="sdAgain">Send another</button></div>'
    + '<div id="sdTimeline" class="hidden" aria-live="polite"></div>';

  let level = 'normal';
  const LV = {slow: ['Economy', 'about an hour', 6], normal: ['Standard', 'about 30 minutes', 3], fast: ['Priority', 'next block, about 10 minutes', 1]};
  function drawFees(){
    $('sdFees').innerHTML = ['slow','normal','fast'].map(function(k){
      const f = rates[k] * VSIZE;
      return '<button type="button" role="radio" aria-checked="' + (k === level) + '" class="send-fee' + (k === level ? ' on' : '') + '" data-k="' + k + '"><strong>' + LV[k][0] + '</strong><span>' + rates[k] + ' sat/vB</span><span>' + Math.round(f).toLocaleString() + ' sats' + usd(f) + '</span><em>' + LV[k][1] + '</em></button>';
    }).join('');
    $('sdFeeSrc').textContent = liveFees ? '(live network rates)' : '(typical rates)';
  }
  function draw(){
    $('sdBal').textContent = btc(balance) + usd(balance);
    const a = parseFloat($('sdAmt').value);
    $('sdAmtUsd').textContent = a > 0 ? usd(a * 1e8).trim() : '';
    drawFees();
  }
  function hideReview(){ $('sdReview').classList.add('hidden'); $('sdSend').classList.add('hidden'); $('sdReviewBtn').classList.remove('hidden'); }
  function fail(msg){ const r = $('sdReview'); r.classList.remove('hidden'); r.className = 'send-review bad'; r.innerHTML = '<strong>Cannot send.</strong> ' + msg; $('sdSend').classList.add('hidden'); }

  $('sdFees').addEventListener('click', function(e){ const b = e.target.closest('.send-fee'); if(!b) return; level = b.dataset.k; hideReview(); draw(); });
  $('sdAmt').addEventListener('input', function(){ hideReview(); draw(); });
  $('sdAddr').addEventListener('input', function(){
    hideReview();
    const v = this.value.trim(), m = $('sdAddrMsg');
    if(!v){ m.textContent = ''; return; }
    const p = addressProblem(v);
    m.innerHTML = p ? '<span style="color:#f87171;">&#10007; ' + p + '</span>' : '<span style="color:#4ade80;">&#10003; Valid address. The checksum matches.</span>';
  });
  let alice = randomAddress();
  $('sdPaste').addEventListener('click', function(){ $('sdAddr').value = alice; $('sdAddr').dispatchEvent(new Event('input')); });
  $('sdTypo').addEventListener('click', function(){
    const i = 10 + Math.floor(Math.random() * 20), c = alice[i];
    let r = c; while(r === c) r = CH[Math.floor(Math.random() * 32)];
    $('sdAddr').value = alice.slice(0, i) + r + alice.slice(i + 1); $('sdAddr').dispatchEvent(new Event('input'));
  });

  let pending = null;
  $('sdReviewBtn').addEventListener('click', function(){
    const addr = $('sdAddr').value.trim().toLowerCase();
    const p = addressProblem($('sdAddr').value.trim());
    if(p) return fail(p);
    const amt = Math.round(parseFloat($('sdAmt').value) * 1e8);
    if(!(amt > 0)) return fail('Enter an amount greater than zero.');
    if(amt < 546) return fail('That is below the dust limit of 546 sats. The network will not relay an output that costs more to spend than it is worth.');
    const fee = Math.round(rates[level] * VSIZE);
    if(amt + fee > balance) return fail('You have ' + btc(balance) + '. The payment plus the ' + fee.toLocaleString() + ' sat fee comes to ' + btc(amt + fee) + '. The fee always comes out of your coins on top of the amount.');
    pending = {addr: addr, amt: amt, fee: fee, level: level};
    const r = $('sdReview'); r.classList.remove('hidden'); r.className = 'send-review';
    r.innerHTML = '<div class="send-row"><span>To</span><code>' + addr.slice(0, 12) + '...' + addr.slice(-8) + '</code></div>'
      + '<div class="send-row"><span>Amount</span><b>' + btc(amt) + usd(amt) + '</b></div>'
      + '<div class="send-row"><span>Network fee (' + LV[level][0].toLowerCase() + ')</span><b>' + fee.toLocaleString() + ' sats' + usd(fee) + '</b></div>'
      + '<div class="send-row total"><span>Leaves your wallet</span><b>' + btc(amt + fee) + '</b></div>'
      + '<div class="send-row"><span>Change back to you</span><b>' + btc(balance - amt - fee) + '</b></div>'
      + '<p><strong style="color:#fbbf24;">Check the first and last six characters of the address.</strong> There is no bank to call and no undo. Once this is confirmed it is final. Notice the fee depends on the size of the transaction in bytes, not on how much you send.</p>';
    $('sdReviewBtn').classList.add('hidden'); $('sdSend').classList.remove('hidden');
  });

  $('sdSend').addEventListener('click', function(){
    if(!pending) return;
    const tx = pending; pending = null;
    balance -= tx.amt + tx.fee;
    const txid = sha256Hex(sha256Hex(tx.addr + '|' + tx.amt + '|' + tx.fee + '|' + Date.now()));
    $('sdSend').classList.add('hidden'); $('sdReview').classList.add('hidden');
    ['sdAddr','sdAmt','sdPaste','sdTypo'].forEach(function(i){ $(i).disabled = true; });
    const tl = $('sdTimeline'); tl.classList.remove('hidden');
    const waitBlocks = LV[tx.level][2];
    const steps = [];
    steps.push(['&#9997;&#65039;', 'Signed with your private key', 'Your wallet proved the coins are yours without revealing the key.']);
    steps.push(['&#128225;', 'Broadcast to the network', 'TXID ' + txid.slice(0, 16) + '... is spreading from node to node.']);
    steps.push(['&#9203;', 'Waiting in the mempool', waitBlocks > 1 ? 'Miners fill blocks with the highest bids first. At ' + rates[tx.level] + ' sat/vB you are outbid for ' + (waitBlocks - 1) + ' block' + (waitBlocks > 2 ? 's' : '') + '.' : 'Your bid is high enough for the very next block.']);
    steps.push(['&#9935;&#65039;', '1 confirmation', 'A miner included it in a block after roughly ' + waitBlocks * 10 + ' minutes. Fine for a small payment.']);
    steps.push(['&#128274;', '3 confirmations', 'Two more blocks are stacked on top. Reversing it would mean redoing all of that work.']);
    steps.push(['&#9989;', '6 confirmations: final', 'About an hour after the first. Alice now holds ' + btc(tx.amt) + ' and nobody can take it back, including you.']);
    tl.innerHTML = '<div class="demo-desc" style="margin-bottom:8px;">Time is sped up: each step would take about ten minutes on the real network.</div><ol class="send-tl">' + steps.map(function(s){ return '<li><span class="send-ico" aria-hidden="true">' + s[0] + '</span><div><strong>' + s[1] + '</strong><span>' + s[2] + '</span></div></li>'; }).join('') + '</ol>';
    const items = tl.querySelectorAll('li');
    const quick = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0;
    (function next(){
      if(i >= items.length){ $('sdAgain').classList.remove('hidden'); draw(); return; }
      items[i].classList.add('on');
      const delay = quick ? 0 : (i === 2 ? 700 * waitBlocks : 800);
      i++; timer = setTimeout(next, delay);
    })();
    draw();
  });

  $('sdAgain').addEventListener('click', function(){
    clearTimeout(timer);
    ['sdAddr','sdAmt','sdPaste','sdTypo'].forEach(function(i){ $(i).disabled = false; });
    $('sdAddr').value = ''; $('sdAddrMsg').textContent = ''; $('sdTimeline').classList.add('hidden');
    $('sdAgain').classList.add('hidden'); alice = randomAddress(); hideReview(); draw();
  });

  // Use live fee estimates when the network is reachable
  fetch('https://mempool.space/api/v1/fees/recommended').then(function(r){ return r.json(); }).then(function(f){
    if(f && f.fastestFee){ rates = {slow: Math.max(1, f.hourFee), normal: Math.max(1, f.halfHourFee), fast: Math.max(1, f.fastestFee)}; liveFees = true; hideReview(); draw(); }
  }).catch(function(){});
  setInterval(draw, 30000); // keep dollar figures in step with the live price
  draw();
  window._sendLabAddressProblem = addressProblem; // exposed for tests
})();

// ═══════════════ AI DIVIDEND EXPOSÉ (Deflation lesson) ═══════════════
// Rates as published through Dec 12, 2026 - see reference [47].
(function(){
  const rateBox = document.getElementById('aiRateChart');
  const ppBox = document.getElementById('aiPPChart');
  if(!rateBox || !ppBox) return;
  const M2 = 5.9, CPI = 3.7, TARGET = 2.0, REAL_GROWTH = 2.0;
  let ai = 1.5;
  const $ = function(i){ return document.getElementById(i); };
  const esc = function(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
  const money = function(n){ return '$' + Math.round(n).toLocaleString('en-US'); };

  function drawRates(){
    const honestNow = -REAL_GROWTH, honestAI = -(REAL_GROWTH + ai);
    const rows = [
      {k:'Money supply growth (M2)', v:M2, c:'#f87171', note:'printed'},
      {k:'Consumer prices (CPI)', v:CPI, c:'#f59e0b', note:'what you paid'},
      {k:'The Fed\'s official goal', v:TARGET, c:'#fbbf24', note:'"stable" means rising'},
      {k:'Honest money, today\'s productivity', v:honestNow, c:'#4ade80', note:'prices should fall'},
      {k:'Honest money + AI (' + (ai === 0.2 ? 'measured' : ai === 1.5 ? 'forecast' : 'bold') + ')', v:honestAI, c:'#22c55e', note:'your AI dividend'}
    ];
    const narrow = rateBox.clientWidth < 520;
    const W = narrow ? 360 : 680, rowH = narrow ? 58 : 46, top = 26, H = top + rows.length * rowH + 10;
    const labelW = narrow ? 0 : 250, min = -6, max = 7, x0 = narrow ? 44 : labelW + 20, x1 = W - (narrow ? 50 : 70);
    const sx = function(v){ return x0 + (v - min) / (max - min) * (x1 - x0); };
    let g = '';
    (narrow ? [-4,0,4] : [-4,-2,0,2,4,6]).forEach(function(t){
      const x = sx(t);
      g += '<line x1="' + x + '" y1="' + (top - 6) + '" x2="' + x + '" y2="' + (H - 6) + '" stroke="' + (t === 0 ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.08)') + '" stroke-width="' + (t === 0 ? 1.5 : 1) + '"/>'
        + '<text x="' + x + '" y="14" text-anchor="middle" font-size="12" fill="#8888b8" font-family="Space Mono, monospace">' + (t > 0 ? '+' : '') + t + '%</text>';
    });
    g += '<text x="' + (sx(0) - 6) + '" y="' + (H - 2) + '" text-anchor="end" font-size="12" fill="#4ade80">&#8592; prices fall</text>'
       + '<text x="' + (sx(0) + 6) + '" y="' + (H - 2) + '" font-size="12" fill="#f87171">prices rise &#8594;</text>';
    rows.forEach(function(r, i){
      const y = top + i * rowH + (narrow ? 26 : 8), h = narrow ? 20 : 24;
      const xa = sx(Math.min(0, r.v)), xb = sx(Math.max(0, r.v));
      g += (narrow ? '<text x="4" y="' + (y - 7) + '" font-size="13" fill="#e2e2f0">' + esc(r.k) + '</text>' : '<text x="' + labelW + '" y="' + (y + 16) + '" text-anchor="end" font-size="13" fill="#e2e2f0">' + esc(r.k) + '</text>')
        + '<rect x="' + xa + '" y="' + y + '" width="' + Math.max(2, xb - xa) + '" height="' + h + '" rx="5" fill="' + r.c + '" opacity="0.9"/>'
        + '<text x="' + (r.v >= 0 ? xb + 6 : xa - 6) + '" y="' + (y + 17) + '" text-anchor="' + (r.v >= 0 ? 'start' : 'end') + '" font-size="13" font-weight="700" fill="' + r.c + '" font-family="Space Mono, monospace">' + (r.v > 0 ? '+' : '') + r.v.toFixed(1) + '%</text>';
    });
    rateBox.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + g + '</svg>';
  }

  function drawPP(){
    const amt = Math.max(100, parseFloat($('aiAmt').value) || 10000);
    const years = parseInt($('aiYears').value, 10);
    $('aiYearsV').textContent = years;
    const g = (REAL_GROWTH + ai) / 100;
    const series = [
      {k:'Honest money + AI', c:'#4ade80', f:function(n){ return amt / Math.pow(1 - g, n); }},
      {k:'Fed target (2%)', c:'#fbbf24', f:function(n){ return amt / Math.pow(1 + TARGET / 100, n); }},
      {k:'Today\'s inflation (3.7%)', c:'#f87171', f:function(n){ return amt / Math.pow(1 + CPI / 100, n); }}
    ];
    const narrow = ppBox.clientWidth < 520;
    const W = narrow ? 360 : 680, H = narrow ? 260 : 300, L = narrow ? 50 : 64, R = narrow ? 14 : 150, T = 16, B = 34;
    const vals = []; series.forEach(function(s){ for(let n = 0; n <= years; n++) vals.push(s.f(n)); });
    let lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    const pad = (hi - lo) * 0.08 || amt * 0.05; lo -= pad; hi += pad;
    const sx = function(n){ return L + n / years * (W - L - R); };
    const sy = function(v){ return T + (hi - v) / (hi - lo) * (H - T - B); };
    let out = '';
    for(let i = 0; i <= 4; i++){
      const v = lo + (hi - lo) * i / 4, y = sy(v);
      out += '<line x1="' + L + '" y1="' + y + '" x2="' + (W - R) + '" y2="' + y + '" stroke="rgba(255,255,255,0.07)"/>'
        + '<text x="' + (L - 8) + '" y="' + (y + 4) + '" text-anchor="end" font-size="12" fill="#8888b8" font-family="Space Mono, monospace">' + (v >= 1e6 ? '$' + (v / 1e6).toFixed(1) + 'M' : '$' + Math.round(v / 1000) + 'k') + '</text>';
    }
    const ticks = narrow ? Math.min(years, 4) : (years <= 10 ? years : 6);
    for(let i = 0; i <= ticks; i++){ const n = Math.round(i * years / ticks), x = sx(n); out += '<text x="' + x + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" fill="#8888b8">' + (n === 0 ? 'now' : 'yr ' + n) + '</text>'; }
    out += '<line x1="' + L + '" y1="' + sy(amt) + '" x2="' + (W - R) + '" y2="' + sy(amt) + '" stroke="rgba(255,255,255,0.35)" stroke-dasharray="4 4"/>';
    // shaded gap between honest money and today's inflation
    let area = '';
    for(let n = 0; n <= years; n++) area += (n ? 'L' : 'M') + sx(n) + ' ' + sy(series[0].f(n));
    for(let n = years; n >= 0; n--) area += 'L' + sx(n) + ' ' + sy(series[2].f(n));
    out += '<path d="' + area + 'Z" fill="rgba(248,113,113,0.12)"/>';
    const ends = [];
    series.forEach(function(s){
      let d = ''; for(let n = 0; n <= years; n++) d += (n ? 'L' : 'M') + sx(n) + ' ' + sy(s.f(n));
      out += '<path d="' + d + '" fill="none" stroke="' + s.c + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      ends.push({s: s, y: sy(s.f(years))});
    });
    ends.sort(function(a, b){ return a.y - b.y; });
    for(let i = 1; i < ends.length; i++) if(ends[i].y - ends[i - 1].y < 34) ends[i].y = ends[i - 1].y + 34;
    if(narrow){
      ends.forEach(function(e){ out += '<circle cx="' + sx(years) + '" cy="' + sy(e.s.f(years)) + '" r="4" fill="' + e.s.c + '"/>'; });
    } else ends.forEach(function(e){
      out += '<circle cx="' + sx(years) + '" cy="' + sy(e.s.f(years)) + '" r="4" fill="' + e.s.c + '"/>'
        + '<text x="' + (sx(years) + 10) + '" y="' + (e.y - 2) + '" font-size="12" fill="' + e.s.c + '" font-weight="700">' + esc(e.s.k) + '</text>'
        + '<text x="' + (sx(years) + 10) + '" y="' + (e.y + 13) + '" font-size="13" fill="#e2e2f0" font-family="Space Mono, monospace">' + money(e.s.f(years)) + '</text>';
    });
    ppBox.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + out + '</svg>';
    const honest = series[0].f(years), target = series[1].f(years), today = series[2].f(years);
    $('aiPPStats').innerHTML =
        '<div><strong style="color:#4ade80;">' + money(honest) + '</strong><span>what ' + money(amt) + ' would buy in ' + years + ' years if prices fell with productivity</span></div>'
      + '<div><strong style="color:#fbbf24;">' + money(target) + '</strong><span>if the Fed hits its 2% goal every year</span></div>'
      + '<div><strong style="color:#f87171;">' + money(today) + '</strong><span>at today\'s 3.7% inflation</span></div>'
      + '<div class="gap">The shaded gap is your <strong style="color:#f87171;">stolen dividend: ' + money(honest - today) + '</strong> of purchasing power on ' + money(amt) + ' over ' + years + ' years. You did nothing wrong. You saved. The productivity gains happened. They were diluted away before they reached you.</div>';
    $('aiPPChart').setAttribute('aria-label', 'After ' + years + ' years, ' + money(amt) + ' buys ' + money(honest) + ' with honest money and AI productivity, ' + money(target) + ' at the Fed target, and ' + money(today) + ' at today\'s inflation.');
  }

  document.querySelectorAll('.ai-scen button').forEach(function(b){
    b.addEventListener('click', function(){
      ai = parseFloat(b.dataset.ai);
      document.querySelectorAll('.ai-scen button').forEach(function(x){ x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
      drawRates(); drawPP();
    });
  });
  $('aiYears').addEventListener('input', drawPP);
  $('aiAmt').addEventListener('input', drawPP);
  let rz; window.addEventListener('resize', function(){ clearTimeout(rz); rz = setTimeout(function(){ drawRates(); drawPP(); }, 150); });
  // Draw once the lesson is visible, since hidden elements report zero width
  const sec = document.getElementById('sec-deflation');
  if(sec) new MutationObserver(function(){ if(sec.classList.contains('active')){ drawRates(); drawPP(); } }).observe(sec, {attributes: true, attributeFilter: ['class']});
  drawRates(); drawPP();
})();
