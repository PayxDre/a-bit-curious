// ═══════════════════════════════════════════════════════════════
//   LIVE PICTURES: one thing to touch, one sentence that changes
//   Each sits after the text it illustrates and fits on a phone screen.
//   No questions, no steps, no scores. Five of them carry one payment
//   from a key to a block (see YOUR PAYMENT in engage.js).
//   Loads after demos.js and before engage.js.
// ═══════════════════════════════════════════════════════════════
'use strict';

const calm = function(){ return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

// Anything a picture starts is registered here so leaving the lesson stops it
let liveStops = [];
function liveStopAll(){ liveStops.forEach(function(f){ f(); }); liveStops = []; }
function liveLater(ms, fn){
  const t = setTimeout(fn, calm() ? Math.min(ms, 40) : ms);
  liveStops.push(function(){ clearTimeout(t); });
}
const lvNum = function(n){ return Math.round(n).toLocaleString('en-US'); };
const lvBtc = function(n){ return String(+n.toFixed(4)); };
const lvRange = function(id, label, min, max, value, step){
  return '<label class="lv-range"><span>' + label + '</span><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" value="' + value + '" step="' + (step || 1) + '"></label>';
};
const lvBtn = function(id, text, quiet){ return '<button type="button" class="lv-btn' + (quiet ? ' quiet' : '') + '" id="' + id + '">' + text + '</button>'; };
const lvRepeat = function(n, html){ return Array(n + 1).join(html); };

// Each entry: go = what to do, html = the picture and its control, init($, say)
//   $(id) finds an element, say(html, tone) writes the sentence underneath
const LIVE = {};

LIVE.money = {
  go: '$10,000 under a mattress. Drag to let the years pass.',
  html: '<div class="lv-notes" id="lvNotes" aria-hidden="true">' + lvRepeat(50, '<i></i>') + '</div>' + lvRange('lvYears', 'Years', 0, 40, 0),
  init: function($, say){
    const notes = $('lvNotes').children;
    const draw = function(){
      const y = +$('lvYears').value, left = Math.pow(1.03, -y);
      for(let i = 0; i < 50; i++) notes[i].className = i < Math.round(left * 50) ? '' : 'off';
      say(y ? 'After <b>' + y + (y === 1 ? ' year' : ' years') + '</b> of 3% inflation, all the notes are still there. They buy what <b>$' + lvNum(10000 * left) + '</b> buys today.' : 'Today it buys $10,000 worth of things.', y > 5 ? 'bad' : '');
    };
    $('lvYears').addEventListener('input', draw); draw();
  }
};

LIVE.deflation = {
  go: 'Technology makes things about 5% cheaper to produce each year. Drag to print money against it.',
  html: '<div class="lv-tug" aria-hidden="true"><span>cheaper</span><div><i id="lvKnot"></i></div><span>pricier</span></div>' + lvRange('lvPrint', 'New money each year', 0, 12, 0),
  init: function($, say){
    const draw = function(){
      const p = +$('lvPrint').value, net = p - 5, cost = 100 * Math.pow(1 + net / 100, 10);
      $('lvKnot').style.left = (50 + net * 6.5) + '%'; $('lvKnot').className = net > 0 ? 'bad' : 'good';
      say('Print <b>' + p + '%</b> a year and $100 of groceries costs <b>$' + lvNum(cost) + '</b> ten years from now. ' + (net < 0 ? (p ? 'Prices still fall, but part of the gain is gone.' : 'You keep the whole gain.') : net === 0 ? 'Prices look stable. The whole gain has been taken.' : 'The gain is gone, and then some.'), net > 0 ? 'bad' : net < 0 ? 'good' : '');
    };
    $('lvPrint').addEventListener('input', draw); draw();
  }
};

LIVE.pizza = {
  go: 'One bitcoin. Keep cutting it into tenths.',
  html: '<svg class="lv-pie" id="lvPie" viewBox="-110 -110 220 220" aria-hidden="true"></svg><div class="lv-btns">' + lvBtn('lvCut', 'Cut it in ten') + '</div>',
  init: function($, say){
    let cuts = 0;
    const slice = function(i){
      const a = i * Math.PI / 5 - Math.PI / 2, b = a + Math.PI / 5, f = function(n){ return n.toFixed(1); };
      return '<path class="' + (i ? '' : 'pick') + '" d="M0 0L' + f(100 * Math.cos(a)) + ' ' + f(100 * Math.sin(a)) + 'A100 100 0 0 1 ' + f(100 * Math.cos(b)) + ' ' + f(100 * Math.sin(b)) + 'Z"/>';
    };
    const draw = function(){
      const sats = Math.pow(10, 8 - cuts);
      let h = ''; for(let i = 0; i < 10; i++) h += slice(i);
      $('lvPie').innerHTML = cuts ? h : '<circle r="100"/><text y="28">&#8383;</text>';
      $('lvPie').classList.remove('pop'); void $('lvPie').getBoundingClientRect(); $('lvPie').classList.add('pop');
      say(!cuts ? '1 bitcoin.' : cuts < 8 ? 'One slice is now <b>' + (1 / Math.pow(10, cuts)).toFixed(cuts) + ' BTC</b>, or ' + lvNum(sats) + ' satoshis.' : 'That is <b>1 satoshi</b>, the smallest piece. Each coin holds 100 million of them, and you never needed a second coin.', cuts === 8 ? 'good' : '');
      $('lvCut').textContent = cuts === 8 ? 'Start again' : cuts ? 'Cut a slice in ten' : 'Cut it in ten';
    };
    $('lvCut').addEventListener('click', function(){ cuts = cuts === 8 ? 0 : cuts + 1; draw(); }); draw();
  }
};

LIVE.exchanges = {
  go: 'Ten customers each see 1 BTC on their screen. Tap them to withdraw.',
  html: '<div class="lv-people" id="lvPeople">' + Array.from({length: 10}, function(_, i){ return '<button type="button" aria-label="Customer ' + (i + 1) + ' withdraws"><span>1 BTC</span></button>'; }).join('') + '</div><div class="lv-btns">' + lvBtn('lvAgain', 'Start again', true) + '</div>',
  init: function($, say){
    const all = Array.from($('lvPeople').children); let paid = 0;
    const reset = function(){ paid = 0; all.forEach(function(b){ b.className = ''; b.disabled = false; b.firstChild.textContent = '1 BTC'; }); say('Everyone looks fully paid up.'); };
    all.forEach(function(b){
      b.addEventListener('click', function(){
        paid++; b.className = 'paid'; b.disabled = true; b.firstChild.textContent = 'Paid';
        if(paid < 6){ say('<b>' + paid + '</b> paid. No sign of a problem.', 'good'); return; }
        all.forEach(function(x){ if(!x.disabled){ x.className = 'lost'; x.disabled = true; x.firstChild.textContent = 'Frozen'; } });
        say('The exchange only ever held <b>6 coins</b>. The other four customers owned a number on a screen.', 'bad');
      });
    });
    $('lvAgain').addEventListener('click', reset); reset();
  }
};

LIVE.keys = {
  pay: ['key', 'addr'],
  go: 'Make a wallet. You will use it to send one payment, step by step, over the next few lessons.',
  html: '<div class="lv-words" id="lvWords"></div><div class="lv-addr hidden" id="lvAddr"></div><div class="lv-btns">' + lvBtn('lvMake', 'Make my wallet') + '</div>',
  init: function($, say, goText){
    const j = engage.journey, pick = function(){ return bip39Words[Math.floor(Math.random() * bip39Words.length)]; };
    let mine = null, words = null;
    const draw = function(){
      const addr = deriveWallet(words.join(' ')).addr, same = words.join() === mine.join();
      $('lvWords').innerHTML = words.map(function(w, i){ return '<button type="button" data-i="' + i + '"' + (w === mine[i] ? '' : ' class="off"') + '>' + w + '</button>'; }).join('');
      $('lvAddr').className = 'lv-addr' + (same ? '' : ' off');
      $('lvAddr').innerHTML = payArt(44, addr) + '<code>' + addr + '</code>';
      goText('These 12 words are the wallet. Tap one to change it.');
      say(same ? 'The same words always give this same address, on any device. Lose the phone and the words bring it back.' : 'One word is different, so this is <b>somebody else\'s wallet</b>. Your coins are not here.', same ? 'good' : 'bad');
      $('lvMake').textContent = 'Put my words back'; $('lvMake').classList.toggle('hidden', same); $('lvMake').classList.add('quiet');
    };
    const start = function(w){ mine = w; words = w.slice(); draw(); };
    $('lvMake').addEventListener('click', function(){
      if(mine){ words = mine.slice(); draw(); return; }
      start(Array.from({length: 12}, pick));
      // Someone who already built a payment keeps the address it was built with
      if(!j.tx){ j.words = mine.join(' '); j.address = deriveWallet(j.words).addr; engageSave(); }
      journeySet('key'); if(j.address) journeySet('addr', short(j.address));
    });
    $('lvWords').addEventListener('click', function(e){
      const b = e.target.closest('button'); if(!b) return;
      const i = +b.dataset.i; let w = pick(); while(w === mine[i]) w = pick();
      words = mine.slice(); words[i] = w; draw();
      $('lvWords').children[i].focus({preventScroll: true});
    });
    if(j.words) start(j.words.split(' '));
  }
};

LIVE.transactions = {
  pay: ['tx'],
  go: 'You own one coin worth 0.5 BTC and owe Carol 0.3. Drag to set the miner\'s fee.',
  html: '<div class="lv-coin" aria-hidden="true">Your coin: 0.5 BTC</div><div class="lv-split" aria-hidden="true"><i class="a" style="width:60%">Carol 0.3</i><i class="b" id="lvBack"></i><i class="c" id="lvFeeBar"></i></div>' + lvRange('lvFee', 'Fee', 1, 200, 20) + '<div class="lv-btns">' + lvBtn('lvBuild', 'Build this payment') + '</div>',
  init: function($, say, goText){
    const j = engage.journey;
    const fee = function(){ return +$('lvFee').value / 10000; };
    const draw = function(){
      const f = fee(), back = 0.2 - f;
      $('lvBack').style.width = back / 0.5 * 100 + '%'; $('lvBack').textContent = 'You ' + lvBtc(back); $('lvFeeBar').style.width = f / 0.5 * 100 + '%';
      say('The whole coin is melted down. Carol gets a new one, <b>' + lvBtc(back) + '</b> comes back to you as change, and the miner keeps <b>' + lvBtc(f) + '</b>.');
    };
    const built = function(){
      goText('Your payment is built.');
      $('lvFee').disabled = true; $('lvBuild').classList.add('hidden');
      say('This is your payment: <code>' + j.txText + '</code> Nobody will accept it yet, because you have not signed it.', 'good');
    };
    $('lvFee').addEventListener('input', draw);
    $('lvBuild').addEventListener('click', function(){
      j.txText = 'Pay Carol 0.3000 BTC, change ' + (0.2 - fee()).toFixed(4) + ' BTC to ' + (j.address ? short(j.address, 8) : 'me');
      j.txid = sha256Hex(sha256Hex(j.txText)); engageSave(); built(); journeySet('tx', short(j.txid));
    });
    draw(); if(j.tx && j.txText) built();
  }
};

LIVE.signatures = {
  pay: ['sig'],
  go: 'Sign the payment, then try to change it.',
  html: '<div class="lv-slip" id="lvSlip"><span>Pay Carol</span><b id="lvAmt">0.3 BTC</b><code id="lvSig">not signed</code></div><div class="lv-btns">' + lvBtn('lvSign', 'Sign it') + '</div><p class="lv-note">A real signature, made and checked in your browser. Bitcoin uses the same method on a different curve.</p>',
  init: function($, say){
    let keys = null, sig = null, amt = '0.3';
    const alg = {name: 'ECDSA', hash: 'SHA-256'};
    const bytes = function(){ return new TextEncoder().encode((engage.journey.txid || '') + 'Pay Carol ' + amt + ' BTC'); };
    const check = async function(){
      const ok = await crypto.subtle.verify(alg, keys.publicKey, sig, bytes());
      $('lvAmt').textContent = amt + ' BTC'; $('lvSlip').className = 'lv-slip ' + (ok ? 'ok' : 'no');
      $('lvSign').textContent = ok ? 'Change 0.3 to 3' : 'Change it back'; $('lvSign').classList.add('quiet');
      say(ok ? '<b>Valid.</b> Anyone can check it came from you, and your key stayed secret.' : '<b>Rejected.</b> The signature was made for 0.3. It does not fit any other payment, so nobody can alter yours.', ok ? 'good' : 'bad');
    };
    $('lvSign').addEventListener('click', async function(){
      if(!sig){
        try {
          keys = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, false, ['sign', 'verify']);
          sig = await crypto.subtle.sign(alg, keys.privateKey, bytes());
        } catch(e){ say('This browser cannot make signatures on this page. Open the site over https and try again.', 'bad'); return; }
        if(!$('lvSig')) return; // left the lesson while signing
        const hex = Array.from(new Uint8Array(sig)).map(function(b){ return b.toString(16).padStart(2, '0'); }).join('');
        $('lvSig').textContent = 'signature ' + short(hex, 8);
        await check(); journeySet('sig', short(hex, 6)); return;
      }
      amt = amt === '0.3' ? '3' : '0.3'; await check();
    });
    say(engage.journey.sig ? 'You already signed yours. Sign again to see what a signature protects.' : 'Without a signature, this is only a wish.');
  }
};

// x, y, neighbours
const NET = [[24,90,[1,2]],[78,38,[3,4]],[80,142,[4,5]],[136,22,[6]],[134,90,[6,7]],[138,158,[7,8]],[196,48,[9]],[194,112,[9,10]],[200,164,[10]],[256,64,[11,12]],[256,136,[12]],[318,34,[]],[320,104,[]]];
LIVE.network = {
  pay: ['sent'],
  go: 'Send your payment to the network.',
  html: '<svg class="lv-net" id="lvNet" viewBox="0 0 344 184" aria-hidden="true">' + NET.map(function(n){ return n[2].map(function(k){ return '<line x1="' + n[0] + '" y1="' + n[1] + '" x2="' + NET[k][0] + '" y2="' + NET[k][1] + '"/>'; }).join(''); }).join('') + NET.map(function(n, i){ return '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="' + (i ? 12 : 17) + '"/>'; }).join('') + '<text x="24" y="95">You</text></svg><div class="lv-btns">' + lvBtn('lvSend', 'Send it') + '</div>',
  init: function($, say){
    const dots = $('lvNet').querySelectorAll('circle');
    $('lvSend').addEventListener('click', function(){
      liveStopAll(); $('lvSend').disabled = true;
      dots.forEach(function(d){ d.setAttribute('class', ''); });
      let got = 0, wave = [0];
      const seen = {0: 1};
      const step = function(){
        const next = [];
        wave.forEach(function(i){ dots[i].setAttribute('class', 'on'); got++; NET[i][2].forEach(function(k){ if(!seen[k]){ seen[k] = 1; next.push(k); } }); });
        say('<b>' + got + ' of ' + NET.length + '</b> computers have checked it and passed it on.');
        wave = next;
        if(next.length) liveLater(520, step);
        else { $('lvSend').disabled = false; $('lvSend').textContent = 'Watch it again'; $('lvSend').classList.add('quiet'); say('Everyone has it. No company sat in the middle, so there was nobody to ask and nobody who could say no.', 'good'); journeySet('sent'); }
      };
      step();
    });
    say('Your wallet knows a few computers. Each of those knows a few more.');
  }
};

LIVE.mining = {
  pay: ['block'],
  go: 'Miners guess a number and hash it with the payments. A hash that starts with <b>0000</b> wins the block.',
  html: '<div class="lv-hash" id="lvHash"><span>guess <b id="lvN">0</b></span><code id="lvH">' + lvRepeat(64, '.') + '</code></div><div class="lv-btns">' + lvBtn('lvOne', 'Guess once') + lvBtn('lvRun', 'Keep guessing', true) + '</div>',
  init: function($, say){
    const data = engage.journey.txText || 'Alice pays Bob 0.5 BTC';
    // A random starting point, so every learner finds a different block
    const salt = Math.random().toString(36).slice(2, 8);
    let n = 0, won = false, running = false;
    const guess = function(){ n++; return sha256Hex(data + '|' + salt + '|' + n); };
    const show = function(h){ const z = h.match(/^0*/)[0]; $('lvN').textContent = lvNum(n); $('lvH').innerHTML = '<b>' + z + '</b>' + h.slice(z.length); };
    const win = function(h){
      won = true; running = false; show(h); $('lvHash').classList.add('won');
      $('lvOne').classList.add('hidden'); $('lvRun').textContent = 'Mine another'; $('lvRun').disabled = false;
      say('<b>' + lvNum(n) + ' guesses</b> to find it. Anyone can check it with one. That is why nobody has to trust the miner.', 'good');
      if(journeyNext() && journeyNext().k === 'block'){ engage.journey.blockHash = h; engageSave(); }
      journeySet('block', short(h, 6));
    };
    $('lvOne').addEventListener('click', function(){
      const h = guess(); if(h.startsWith('0000')){ win(h); return; }
      show(h); say('No. Each guess gives a completely different hash, so there is no getting warmer. Real miners make trillions a second.');
    });
    $('lvRun').addEventListener('click', function(){
      if(running) return;
      if(won){ won = false; n = 0; $('lvHash').classList.remove('won'); }
      running = true; $('lvOne').classList.add('hidden'); $('lvRun').disabled = true; $('lvRun').textContent = 'Guessing...';
      const work = function(){
        const until = performance.now() + 12; let h;
        do { h = guess(); } while(!h.startsWith('0000') && performance.now() < until);
        if(h.startsWith('0000')){ win(h); return; }
        show(h); const t = setTimeout(work, 0); liveStops.push(function(){ clearTimeout(t); });
      };
      say('Every one of these is a real SHA-256 hash.'); work();
    });
    say(engage.journey.tx ? 'Your payment to Carol is waiting for a block.' : 'Payment waiting: ' + data + '.');
  }
};

LIVE.blockchain = {
  go: 'You paid Carol in block 2. Try to take it back.',
  html: '<div class="lv-chain"><span>Everyone else</span><div id="lvThem"></div><span>Your copy</span><div id="lvMine"></div></div><div class="lv-btns">' + lvBtn('lvTake', 'Erase my payment') + '</div>',
  init: function($, say){
    let stage, mine, them;
    const hash = function(b){ return sha256Hex(b.n + '|' + b.prev + '|' + b.data + '|' + b.nonce); };
    const mineB = function(b){ b.nonce = 0; while(!hash(b).startsWith('000')) b.nonce++; b.hash = hash(b); };
    const draw = function(){
      const row = function(list){ return list.map(function(b){ return '<i class="' + (b.hash.startsWith('000') ? 'ok' : 'bad') + '"><b>' + b.n + '</b>' + b.hash.slice(0, 5) + '</i>'; }).join(''); };
      $('lvThem').innerHTML = row(them); $('lvMine').innerHTML = row(mine);
    };
    const reset = function(){
      mine = []; let prev = '0';
      for(let n = 1; n <= 5; n++){ const b = {n: n, prev: prev, data: n === 2 ? 'You pay Carol 0.3' : 'payments ' + n}; mineB(b); prev = b.hash; mine.push(b); }
      them = mine.map(function(b){ return Object.assign({}, b); });
      stage = 0; draw(); $('lvTake').textContent = 'Erase my payment'; $('lvTake').classList.remove('quiet');
      say('Each block contains the hash of the one before it. Both copies match.');
    };
    $('lvTake').addEventListener('click', function(){
      if(stage === 0){
        stage = 1; mine[1].data = 'You pay nobody';
        for(let i = 1; i < 5; i++){ mine[i].prev = mine[i - 1].hash; mine[i].hash = hash(mine[i]); }
        draw(); $('lvTake').textContent = 'Redo the work';
        say('You changed one line. Block 2 has a new hash, so block 3 no longer fits it, and every block after breaks too.', 'bad');
      } else if(stage === 1){
        stage = 2; $('lvTake').disabled = true; let i = 1;
        const step = function(){
          mine[i].prev = mine[i - 1].hash; mineB(mine[i]);
          if(i === 2 || i === 4){ const l = them[them.length - 1], b = {n: l.n + 1, prev: l.hash, data: 'payments'}; mineB(b); them.push(b); }
          i++; for(let k = i; k < 5; k++){ mine[k].prev = mine[k - 1].hash; mine[k].hash = hash(mine[k]); }
          draw();
          if(i < 5){ say('Mining block ' + (i + 1) + ' again. Everyone else keeps going.'); liveLater(700, step); return; }
          $('lvTake').disabled = false; $('lvTake').textContent = 'Start again'; $('lvTake').classList.add('quiet');
          say('Your copy is valid again, but theirs is <b>two blocks longer</b>, so every computer ignores yours. Carol keeps the money.', 'bad');
        };
        say('Mining block 2 again.'); liveLater(500, step);
      } else reset();
    });
    reset();
  }
};

LIVE.difficulty = {
  go: 'Drag to make miners join or leave. Then let go.',
  html: '<div class="lv-hour" aria-hidden="true"><div id="lvHour"></div><span>one hour of blocks</span></div>' + lvRange('lvMiners', 'Mining power', 25, 300, 100, 25),
  init: function($, say){
    let diff = 1;
    const draw = function(){
      const x = +$('lvMiners').value / 100, gap = 10 * diff / x; let h = '';
      for(let t = gap; t <= 60.01; t += gap) h += '<i style="left:' + (t / 60 * 100).toFixed(2) + '%"></i>';
      $('lvHour').innerHTML = h; return {x: x, gap: gap};
    };
    const word = function(m){ return +m.toFixed(1) + ' minutes'; };
    const drag = function(){ liveStopAll(); const s = draw(); say('A block every <b>' + word(s.gap) + '</b>.', Math.abs(s.gap - 10) > 0.1 ? 'bad' : 'good'); };
    const settle = function(){
      drag();
      liveLater(1300, function(){
        const from = diff, to = +$('lvMiners').value / 100; if(from === to) return;
        diff = to; draw();
        say('Two weeks of blocks later, every computer worked out the same new setting: the puzzle is now <b>' + (to > from ? 'harder' : 'easier') + '</b>. Back to 10 minutes, and nobody held a meeting.', 'good');
      });
    };
    $('lvMiners').addEventListener('input', drag); $('lvMiners').addEventListener('change', settle);
    draw(); say('A block every <b>10 minutes</b>.', 'good');
  }
};

LIVE.locks = {
  go: 'This lock needs any 2 of your 3 keys. Tap a key to lose it.',
  html: '<div class="lv-vault" id="lvVault" aria-hidden="true"><svg viewBox="0 0 60 64"><path id="lvArc" d="M16 30V20a14 14 0 0 1 28 0v10"/><rect x="8" y="30" width="44" height="30" rx="7"/></svg></div><div class="lv-keys" id="lvKeys">' + ['Phone', 'Hardware wallet', 'Bank box'].map(function(k){ return '<button type="button" aria-pressed="true"><b>' + k + '</b><span>You have it</span></button>'; }).join('') + '</div>',
  init: function($, say){
    const keys = Array.from($('lvKeys').children);
    const draw = function(){
      const have = keys.filter(function(k){ return k.getAttribute('aria-pressed') === 'true'; }).length;
      $('lvVault').className = 'lv-vault ' + (have >= 2 ? 'open' : 'shut');
      say(['All three gone. The coins are locked for good.', 'Two keys gone. <b>You are locked out</b>, and whoever has both can spend.', 'One key gone, and <b>you can still spend</b>. A thief who has it cannot, because one key opens nothing.', 'You can spend with any two.'][have], have >= 2 ? 'good' : 'bad');
    };
    keys.forEach(function(k){ k.addEventListener('click', function(){ const on = k.getAttribute('aria-pressed') !== 'true'; k.setAttribute('aria-pressed', on); k.lastChild.textContent = on ? 'You have it' : 'Lost'; draw(); }); });
    draw();
  }
};

LIVE.attackvectors = {
  go: 'Drag to give the attacker more of the world\'s mining power.',
  html: '<div class="lv-split" aria-hidden="true"><i class="c" id="lvBad"></i><i class="b" id="lvGood">everyone else</i></div><div class="lv-big" id="lvOdds"></div>' + lvRange('lvShare', 'Attacker', 1, 60, 10),
  init: function($, say){
    const draw = function(){
      const s = +$('lvShare').value, p = attackerSuccess(s / 100, 6);
      $('lvBad').style.width = s + '%'; $('lvBad').textContent = s > 12 ? s + '%' : ''; $('lvGood').style.width = 100 - s + '%';
      $('lvOdds').textContent = p >= 1 ? 'Always' : p < 1e-9 ? 'Less than 1 in a billion' : p > 0.1 ? Math.round(p * 100) + '%' : '1 in ' + lvNum(1 / p);
      say(s >= 50 ? 'Past half, the attacker always catches up. They can undo <b>their own recent payments</b>, but still cannot take your coins or print new ones.' : 'With <b>' + s + '%</b>, those are the odds of undoing a payment that is six blocks deep, using the formula in the whitepaper.', s >= 50 ? 'bad' : '');
    };
    $('lvShare').addEventListener('input', draw); draw();
  }
};

LIVE.lightning = {
  go: 'Open a channel with your cafe, then drink a lot of coffee.',
  html: '<div class="lv-chan" aria-hidden="true"><span>You<b id="lvYou"></b></span><div class="lv-split"><i class="a" id="lvA"></i><i class="b" id="lvB"></i></div><span>Cafe<b id="lvCafe"></b></span></div><div class="lv-btns">' + lvBtn('lvPay', '') + lvBtn('lvClose', 'Close the channel', true) + '</div>',
  init: function($, say){
    let n, open, closed;
    const draw = function(){
      const you = 100000 - n * 5000;
      $('lvYou').textContent = lvNum(you) + ' sats'; $('lvCafe').textContent = lvNum(n * 5000) + ' sats';
      $('lvA').style.width = you / 1000 + '%'; $('lvB').style.width = n * 5 + '%';
      $('lvPay').textContent = closed ? 'Start again' : open ? 'Buy a coffee' : 'Open the channel';
      $('lvPay').disabled = open && !closed && n === 20; $('lvClose').classList.toggle('hidden', !open || closed || !n);
      say(closed ? '<b>' + n + (n === 1 ? ' coffee' : ' coffees') + '</b>, and the blockchain only ever saw <b>2 transactions</b>: open and close.' : !open ? 'Opening one is an ordinary bitcoin transaction.' : n ? '<b>' + n + (n === 1 ? ' coffee' : ' coffees') + '</b>, paid instantly. The blockchain has still recorded <b>1</b> transaction.' : 'Your coins are in the channel. That was the first transaction on the blockchain.', closed ? 'good' : '');
    };
    const reset = function(){ n = 0; open = closed = false; draw(); };
    $('lvPay').addEventListener('click', function(){ if(closed){ reset(); return; } if(!open) open = true; else n++; draw(); });
    $('lvClose').addEventListener('click', function(){ closed = true; draw(); }); reset();
  }
};
