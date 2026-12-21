// ═══════════════════════════════════════════════════════════════
//   OPENING: the course in about sixty seconds, played on the homepage
//   Money gets printed, a basket empties, 21 million holds, a payment
//   crosses a network and real SHA-256 locks it into a block.
//   Loads last (uses sha256Hex, showSection, calm).
// ═══════════════════════════════════════════════════════════════
'use strict';
(function(){
  const start = document.getElementById('openingPlay');
  if(!start) return;

  const ICONS = [
    '<path d="M5 12c-2-1-2-6 3-6h16c5 0 5 5 3 6v13H5z"/><path d="M12 12v6M19 12v6"/>',                          // bread
    '<path d="M11 4h10v5l3 5v14H8V14l3-5z"/><path d="M8 18h16"/>',                                              // milk
    '<path d="M16 5c5 0 8 8 8 13a8 8 0 0 1-16 0c0-5 3-13 8-13z"/>',                                             // egg
    '<path d="M16 11c-3-3-9-2-9 5s5 12 9 10c4 2 9-3 9-10s-6-8-9-5z"/><path d="M16 11c0-3 1-5 4-6"/>',           // apple
    '<path d="M7 11h15v9a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6z"/><path d="M22 13h3a3 3 0 0 1 0 7h-3M11 7V4M17 7V4"/>'  // coffee
  ];
  const basket = function(){ return Array.from({length: 20}, function(_, i){ return '<svg viewBox="0 0 32 32" aria-hidden="true">' + ICONS[i % 5] + '</svg>'; }).join(''); };
  document.getElementById('openingPeek').innerHTML = basket();

  start.addEventListener('click', play);

  function play(){
    const still = calm(), back = document.activeElement;
    const el = document.createElement('div');
    el.id = 'opening'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Bitcoin in sixty seconds');
    el.innerHTML = '<canvas aria-hidden="true"></canvas><div class="op-top"><div class="op-dots" aria-hidden="true">' + '<i></i>'.repeat(6) + '</div><button type="button" class="op-close" aria-label="Close">&times;</button></div>'
      + '<div class="op-stage"></div><div class="op-foot"><div class="op-text" aria-live="polite"></div><div class="op-btns"></div></div>';
    document.body.appendChild(el);
    document.documentElement.classList.add('op-open');
    const q = function(s){ return el.querySelector(s); };
    const stage = q('.op-stage'), text = q('.op-text'), btns = q('.op-btns'), cv = q('canvas'), c = cv.getContext('2d');
    let W = 0, H = 0, raf = 0, dead = false, timers = [], bills = [], nodes = [], links = [], draw = null, t0 = performance.now();

    function later(ms, fn){ timers.push(setTimeout(function(){ if(!dead) fn(); }, still ? Math.min(ms, 60) : ms)); }
    function close(){
      dead = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); window.removeEventListener('resize', size);
      el.remove(); document.documentElement.classList.remove('op-open'); if(back && back.focus) back.focus({preventScroll: true});
    }
    q('.op-close').addEventListener('click', close);
    el.addEventListener('keydown', function(e){
      e.stopPropagation(); // the page behind uses arrow keys to change lesson
      if(e.key === 'Escape') return close();
      if(e.key !== 'Tab') return;
      const f = Array.from(el.querySelectorAll('button:not([disabled])')), i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    });

    function size(){
      const d = Math.min(2, window.devicePixelRatio || 1);
      W = el.clientWidth; H = el.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
      web();
    }
    // A loose web of computers filling the middle of the screen
    function web(){
      const cx = W / 2, cy = H * 0.36, rx = Math.min(W * 0.44, 420), ry = Math.min(H * 0.24, 230), n = W < 600 ? 34 : 56;
      nodes = []; links = [];
      for(let i = 0; i < n; i++){
        const a = i * 2.39996, r = Math.sqrt((i + 0.6) / n);
        nodes.push({x: cx + Math.cos(a) * r * rx, y: cy + Math.sin(a) * r * ry, lit: 0, no: 0});
      }
      nodes.forEach(function(p, i){
        nodes.map(function(o, k){ return [Math.hypot(o.x - p.x, o.y - p.y), k]; }).sort(function(a, b){ return a[0] - b[0]; }).slice(1, 4).forEach(function(d){ if(d[1] > i || !links.some(function(l){ return l[0] === d[1] && l[1] === i; })) links.push([i, d[1]]); });
      });
    }
    function drawWeb(alpha){
      c.lineWidth = 1;
      links.forEach(function(l){
        const a = nodes[l[0]], b = nodes[l[1]], on = Math.min(a.lit, b.lit), no = Math.min(a.no, b.no);
        c.strokeStyle = no > 0.05 ? 'rgba(248,113,113,' + (0.2 + no * 0.5) * alpha + ')' : 'rgba(245,158,11,' + (0.14 + on * 0.55) * alpha + ')';
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
      });
      nodes.forEach(function(p){
        p.no = Math.max(0, p.no - 0.012);
        c.globalAlpha = alpha; c.fillStyle = p.no > 0.05 ? '#f87171' : p.lit > 0.5 ? '#fcd34d' : '#8a6a2c';
        c.beginPath(); c.arc(p.x, p.y, 3 + p.lit * 2.5 + p.no * 3, 0, 7); c.fill(); c.globalAlpha = 1;
      });
    }
    function spread(from, key){
      nodes.forEach(function(p){ later(Math.hypot(p.x - nodes[from].x, p.y - nodes[from].y) * 3.4, function(){ p[key] = 1; }); });
    }
    function frame(now){
      if(dead) return;
      c.clearRect(0, 0, W, H);
      if(draw) draw(now);
      bills = bills.filter(function(b){ b.x += b.vx; b.y += b.vy; b.vy += 0.16; b.r += b.vr; return b.y < H + 40; });
      bills.forEach(function(b){
        c.save(); c.translate(b.x, b.y); c.rotate(b.r); c.scale(1, Math.cos(b.r * 2.3) * 0.5 + 0.6);
        c.fillStyle = '#1d5c3c'; c.strokeStyle = '#4ade80'; c.lineWidth = 1.5; c.fillRect(-19, -9, 38, 18); c.strokeRect(-19, -9, 38, 18); c.beginPath(); c.arc(0, 0, 5, 0, 7); c.stroke(); c.restore();
      });
      raf = requestAnimationFrame(frame);
    }
    function scene(i, html, say, buttons){
      el.querySelectorAll('.op-dots i').forEach(function(d, k){ d.className = k < i ? 'past' : k === i ? 'now' : ''; });
      stage.innerHTML = html; stage.dataset.scene = i;
      tell(say); act(buttons);
    }
    function tell(h){ text.innerHTML = h; }
    function act(list){
      btns.innerHTML = '';
      (list || []).forEach(function(b, i){
        const x = document.createElement('button'); x.type = 'button'; x.className = i ? 'op-2' : 'op-1'; x.innerHTML = b[0]; x.addEventListener('click', b[1]); btns.appendChild(x);
      });
      (btns.querySelector('button') || q('.op-close')).focus({preventScroll: true});
    }

    // 1. A full basket, then the printer
    function money(){
      draw = null;
      scene(0, '<div class="op-big">$100</div><div class="op-basket">' + basket() + '</div>', '<h2>This is your $100.</h2><p>Today it fills a basket.</p>', [['Now let someone print more', printer]]);
    }
    function printer(){
      let supply = 100, left = 20, n = 0;
      scene(1, '<div class="op-big">$100</div><div class="op-basket">' + basket() + '</div><div class="op-supply">Dollars in the world <b>100%</b></div>', '<h2>You run the printer.</h2><p>Press it. Watch the basket.</p>', [['Print money', press]]);
      function press(){
        n++; supply *= 1.15;
        q('.op-supply b').textContent = Math.round(supply) + '%';
        const want = Math.round(2000 / supply), items = Array.from(stage.querySelectorAll('.op-basket svg'));
        while(left > want && left > 0) items[--left].classList.add('gone');
        if(!still) for(let i = 0; i < 14; i++) bills.push({x: W / 2 + (Math.random() - 0.5) * 60, y: H * 0.8, vx: (Math.random() - 0.5) * 11, vy: -7 - Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.25});
        if(n === 1) tell('<h2>New money went to someone else.</h2><p>Yours buys less already. Keep going.</p>');
        if(n === 6){
          tell('<h2>Still $100. Half the basket.</h2><p>Nobody took a dollar from you. In real life prices follow the printer more slowly and unevenly, which is why few people notice.</p>');
          act([['What if nobody could print?', capped], ['Print more', press]]);
        } else if(n > 6 && left < 3) act([['What if nobody could print?', capped]]);
      }
    }
    // 2. The same button, a different kind of money
    function capped(){
      bills = []; nodes.forEach(function(p){ p.lit = 0.6; p.no = 0; });
      draw = function(){ drawWeb(1); };
      scene(2, '<div class="op-cap">21,000,000<span>bitcoin, ever</span></div>', '<h2>This is Bitcoin.</h2><p>Thousands of computers keep the same rules. Try to print some.</p>', [['Print bitcoin', nope]]);
      function nope(){
        nodes.forEach(function(p){ p.no = 0; }); spread(0, 'no');
        const cap = q('.op-cap'); cap.classList.remove('hold'); void cap.offsetWidth; cap.classList.add('hold');
        tell('<h2>Every one of them said no.</h2><p>There is no printer to press. No president, bank or company can add a coin.</p>');
        act([['Then send some to a friend', send]]);
      }
    }
    // 3. A payment crosses the network
    function send(){
      nodes.forEach(function(p){ p.lit = 0; p.no = 0; });
      scene(3, '<div class="op-ends"><b>You</b><b>Carol</b></div>', '<h2>Carol is on the other side of the world.</h2><p>It is Sunday and her bank is shut.</p>', [['Send her $20 in bitcoin', go]]);
      function go(){
        act([]); tell('<h2>One computer tells the next.</h2><p>In seconds they have all heard.</p>');
        let from = 0; nodes.forEach(function(p, i){ if(p.x < nodes[from].x) from = i; });
        t0 = performance.now(); spread(from, 'lit');
        later(3300, mine);
      }
    }
    // 4. Real proof of work, on this device
    function mine(){
      scene(4, '<div class="op-chain"><i></i><i></i><i></i><i class="next"><span>?</span></i></div><div class="op-hash">...</div><div class="op-count"></div>', '<h2>Now it has to be locked in.</h2><p>Your device is guessing for real. It needs a hash that starts with four zeros.</p>', []);
      const seed = 'opening|' + Date.now() + '|'; let n = 0, warm = 0;
      draw = function(){
        drawWeb(0.35);
        // Spin up gradually so the search is usually seen before luck strikes
        const rate = still ? 420 : Math.min(420, 6 + warm++ * 3);
        const until = performance.now() + 9; let h = '';
        for(let k = 0; k < rate && performance.now() < until; k++){
          h = sha256Hex(seed + n); n++;
          if(h.startsWith('0000')){ found(h, n); return; }
        }
        q('.op-hash').textContent = h; q('.op-count').textContent = n.toLocaleString('en-US') + ' guesses';
      };
    }
    function found(h, n){
      draw = function(){ drawWeb(0.35); };
      q('.op-hash').innerHTML = '<b>0000</b>' + h.slice(4); q('.op-count').textContent = 'Found after ' + n.toLocaleString('en-US') + ' guesses';
      const b = q('.op-chain .next'); b.className = 'won'; b.innerHTML = '<span>&#10003;</span>';
      if(!still && navigator.vibrate) navigator.vibrate(40);
      nodes.forEach(function(p){ p.lit = 1; });
      tell('<h2>Locked. Carol has her money.</h2><p>To undo it, someone would have to out-guess every miner on Earth.</p>');
      later(900, function(){ act([['So what did I just see?', end]]); });
    }
    function end(){
      draw = function(){ drawWeb(0.5); };
      scene(5, '<div class="op-sum"><p>No bank approved it.</p><p>No printer can water it down.</p><p>Nobody asked who you were.</p></div>', '<h2>Curious how that works?</h2><p>That was the short version. The course lets you do every step yourself.</p>', [
        ['Start from the beginning', function(){ close(); showSection('money'); }],
        ['Jump to the payment', function(){ close(); showSection('keys'); }],
        ['Watch again', money]
      ]);
    }

    window.addEventListener('resize', size);
    size(); raf = requestAnimationFrame(frame); money();
  }
})();
