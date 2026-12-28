// Down the Rabbit Hole: draws one thought at a time.
// The address is the path: #/what-is-money/inflation/deflation. Empty means the surface.
'use strict';
const ROOT = 'what-is-money';
// Other ways in, offered on the surface: the questions people arrive with
const STARTS = ['should-i-buy', 'house', 'backed', 'ban', 'go-to-zero', 'scam-spot', 'altcoins', 'early-days'];
const FALL_MS = 460;
const SEEN_KEY = 'rabbit-hole-seen';
const LESSONS = { firstbitcoin: 'Your First $10, Safely', lore: 'Bitcoin Lore', altcoins: 'Bitcoin vs Other Cryptos', signetlab: 'The Lab: Use Real Bitcoin', money: 'Nature of Money', inflation: 'Monetary Inflation', faithcredit: 'Full Faith & Credit', year1971: '1971: The Year Money Broke', deflation: 'Deflation vs Fiat', fiatgraveyard: 'The Fiat Graveyard', pizza: 'The Pizza Dilemma', digimoney: 'Digital Money Before Bitcoin', satoshi: 'Who Is Satoshi?', whitepaper: 'The Whitepaper', powvpos: 'Proof of Work vs Proof of Stake', myths: '6 Myths Debunked', tulips: 'Bitcoin vs Tulip Mania', quantum: 'The Quantum Question', caseagainst: 'The Case Against Bitcoin', goldvsbtc: 'Bitcoin vs Gold', adoption: 'Bitcoin Adoption', wallets: 'Wallets', exchanges: 'Exchanges', sending: 'Sending', security: 'Security', scamdrill: 'The Scam Drill', network: 'Bitcoin Network', node: 'Node', mining: 'Mining', blockchain: 'Blockchain', blocks: 'Blocks', difficulty: 'Difficulty', attackvectors: 'Attack Vectors', transactions: 'Transactions', outputs: 'Outputs', locks: 'Locks', keys: 'Keys & Addresses', privatekeys: 'Private Keys', publickeys: 'Public Keys', signatures: 'Digital Signatures', consensus: 'Consensus & Upgrades', lightning: 'Lightning Network', toolate: 'Am I Too Late?', perspective: 'A \u20BFit New Perspective' };

const page = document.getElementById('hole-page');
const total = Object.keys(HOLES).length;
let falling = false;
let seen = new Set();
try { seen = new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]').filter(function(id){ return HOLES[id]; })); } catch(e){}

function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return '&#' + c.charCodeAt(0) + ';'; }); }
function prose(s){ return esc(s).replace(/\^(\d+)/g, '<sup>$1</sup>'); }
function readPath(){
  const path = [];
  const ids = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  for(const id of ids){
    if(!Object.prototype.hasOwnProperty.call(HOLES, id)) break;
    const at = path.indexOf(id);
    if(at >= 0) path.length = at; // a loop climbs back to where you were
    path.push(id);
  }
  return path;
}
function address(path){ return '#/' + path.join('/'); }
// Falling into a thought already on the path climbs back to it
function goTo(path, id){ const at = path.indexOf(id); return address(at >= 0 ? path.slice(0, at + 1) : path.concat(id)); }

function holeHTML(id, path, size, label, extra){
  const h = HOLES[id], n = h.next.length;
  const ways = label || (path.indexOf(id) >= 0 ? 'back up' : n === 1 ? '1 way down' : n + ' ways down');
  return '<a class="hole' + (seen.has(id) ? ' seen' : '') + (extra || '') + '" href="' + goTo(path, id) + '" data-id="' + id + '" style="--size:' + size + ';--wait:-' + (h.q.length % 7) + 's">'
    + '<span>' + esc(h.q) + '</span><span class="ways">' + ways + '</span></a>';
}
function width(pull){ return Math.round(124 + Math.pow(Math.min(100, Math.max(0, pull)) / 100, 1.05) * 206); }

function surface(){
  document.title = 'Down the Rabbit Hole | A \u20BFit Curious';
  document.documentElement.style.setProperty('--deep', 0);
  page.innerHTML = '<div class="surface"><p class="kicker">Down the rabbit hole</p>'
    + '<h1 tabindex="-1">One question. Then whatever it opens.</h1>'
    + '<p class="dek">The course walks in a line. This wanders. Start at the widest question and follow whatever that thought opens.</p>'
    + holeHTML(ROOT, [], 340, 'Fall in', ' entrance')
    + '<p class="legend">' + (seen.size ? 'You have looked into ' + seen.size + ' of ' + total + ' thoughts. They have a green ring.' : 'There are ' + total + ' thoughts down there. A wider hole is one we think more people wonder about.') + '</p>'
    + '<div class="starts"><h2>Or start from one of these</h2>' + STARTS.map(function(id){ return '<a href="' + address([id]) + '"' + (seen.has(id) ? ' class="seen"' : '') + '>' + esc(HOLES[id].q) + '</a>'; }).join('') + '</div>'
    + '<div class="row"><button type="button" class="btn" id="drop">Drop me somewhere</button></div>'
    + '<div class="find"><label for="find">Or look for your own question</label><input id="find" type="search" autocomplete="off" placeholder="energy, gold, lost coins"><ul id="found" aria-live="polite"></ul></div></div>';
  document.getElementById('drop').addEventListener('click', function(){
    const all = Object.keys(HOLES), fresh = all.filter(function(id){ return !seen.has(id); }), from = fresh.length ? fresh : all;
    location.hash = address([from[Math.floor(Math.random() * from.length)]]);
  });
  document.getElementById('find').addEventListener('input', function(){
    const words = this.value.toLowerCase().split(/[^a-z0-9]+/).filter(function(w){ return w.length > 1; });
    const list = !words.length ? [] : Object.values(HOLES).map(function(h){
      const q = h.q.toLowerCase(), t = h.text.toLowerCase();
      let score = 0;
      for(const w of words){ if(q.indexOf(w) >= 0) score += 10; else if(t.indexOf(w) >= 0) score += 1; else return null; }
      return { h: h, score: score * 100 + h.pull };
    }).filter(Boolean).sort(function(a, b){ return b.score - a.score; }).slice(0, 7);
    document.getElementById('found').innerHTML = list.map(function(r){ return '<li><a href="' + address([r.h.id]) + '">' + esc(r.h.q) + '</a></li>'; }).join('')
      || (words.length ? '<li>Nothing down there uses those words. Try a simpler one.</li>' : '');
  });
}

function crumbs(path, all){
  const items = ['<li><a href="#">Surface</a></li>'];
  path.forEach(function(id, i){
    const hidden = !all && path.length > 5 && i > 0 && i < path.length - 3;
    if(hidden){ if(i === 1) items.push('<li><button type="button" id="allCrumbs" aria-label="Show the whole path">' + (path.length - 4) + ' more</button></li>'); return; }
    items.push(i === path.length - 1 ? '<li aria-current="page">' + esc(HOLES[id].q) + '</li>' : '<li><a href="' + address(path.slice(0, i + 1)) + '">' + esc(HOLES[id].q) + '</a></li>');
  });
  return '<ol>' + items.join('') + '</ol>';
}

function windowFor(path){
  const id = path[path.length - 1], h = HOLES[id], n = path.length;
  seen.add(id);
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(Array.from(seen))); } catch(e){}
  document.title = h.q + ' | Down the Rabbit Hole';
  document.documentElement.style.setProperty('--deep', Math.min(1, (n - 1) / 8));
  const body = h.text.split(/\n\s*\n/).map(function(p){ p = p.trim(); return p.indexOf('## ') === 0 ? '<h2>' + prose(p.slice(3)) + '</h2>' : '<p>' + prose(p) + '</p>'; }).join('');
  const out = (h.lesson ? '<a class="btn solid" href="/#' + h.lesson + '">Open the lesson<small>' + esc(LESSONS[h.lesson]) + '</small></a>' : '')
    + (h.further ? '<a href="' + esc(h.further[0]) + '" target="_blank" rel="noopener">' + esc(h.further[1]) + '</a>' : '');
  // Widest first. Past six, keep the five widest and the narrower question, and fold the rest.
  const next = h.next.map(function(x, i){ return { id: x, i: i }; }).sort(function(a, b){ return HOLES[b.id].pull - HOLES[a.id].pull || a.i - b.i; }).map(function(x){ return x.id; });
  const narrow = next.filter(function(x){ return LATER.some(function(p){ return p[0] === x && p[1] === id; }); });
  const first = next.length <= 6 ? next : next.filter(function(x){ return narrow.indexOf(x) < 0; }).slice(0, 6 - narrow.length).concat(narrow);
  const rest = next.filter(function(x){ return first.indexOf(x) < 0; });
  const draw = function(x){ return holeHTML(x, path, width(HOLES[x].pull)); };
  page.innerHTML = '<nav class="crumbs" aria-label="The path you took">' + crumbs(path) + '</nav>'
    + '<article class="window"><p class="depth">' + (n === 1 ? 'One thought down' : n + ' thoughts down') + '</p><h1 tabindex="-1">' + esc(h.q) + '</h1>' + body + (out ? '<div class="out">' + out + '</div>' : '') + '</article>'
    + (next.length ? '<div class="ledge"><h2>Where this thought opens</h2><p>Wider holes are the ones we think more people wonder about.</p></div><div class="holes">' + first.map(draw).join('') + '</div>'
      : '<div class="ledge"><h2>The tunnel stops here</h2><p>Climb back up and try another way.</p></div>')
    + '<div class="row">' + (rest.length ? '<button type="button" class="btn" id="more">' + rest.length + ' more ' + (rest.length === 1 ? 'way' : 'ways') + ' down</button>' : '')
    + '<a class="btn" href="' + (n > 1 ? address(path.slice(0, -1)) : '#') + '">Climb back up</a><button type="button" class="btn" id="share">Copy this path</button></div>'
    + '<p class="legend">This page\u2019s address is the path you took. Send it to someone standing where you are.</p>';
  const more = document.getElementById('more'), all = document.getElementById('allCrumbs'), share = document.getElementById('share');
  if(more) more.addEventListener('click', function(){
    const box = page.querySelector('.holes'), at = box.children.length;
    box.insertAdjacentHTML('beforeend', rest.map(draw).join('')); more.remove(); box.children[at].focus();
  });
  if(all) all.addEventListener('click', function(){ page.querySelector('.crumbs').innerHTML = crumbs(path, true); page.querySelector('.crumbs li:nth-child(3) a').focus(); });
  share.addEventListener('click', function(){
    const done = function(t){ share.textContent = t; setTimeout(function(){ share.textContent = 'Copy this path'; }, 2200); };
    if(!navigator.clipboard){ done('Copy it from the address bar'); return; }
    navigator.clipboard.writeText(location.href).then(function(){ done('Copied'); }, function(){ done('Copy it from the address bar'); });
  });
}

function render(first){
  falling = false;
  page.classList.remove('fallen');
  const path = readPath();
  if(path.length) windowFor(path); else surface();
  fit();
  if(first === true) return; // leave focus and scroll alone on arrival
  window.scrollTo(0, 0);
  page.querySelector('h1').focus({ preventScroll: true });
}
// On a phone the range narrows: the widest shrink most, and the smallest stay readable
function fit(){
  const small = window.innerWidth <= 720;
  page.querySelectorAll('.hole').forEach(function(el){
    const s = parseFloat(el.style.getPropertyValue('--size'));
    el.style.setProperty('--scale', !small ? 1 : el.classList.contains('entrance') ? 0.8 : (136 + (s - 150) * 0.42) / s);
  });
}

page.addEventListener('click', function(e){
  const el = e.target.closest('.hole');
  if(!el || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
  e.preventDefault();
  if(falling) return;
  falling = true;
  const to = el.getAttribute('href');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!still){ el.classList.add('falling'); page.classList.add('fallen'); }
  setTimeout(function(){ if(!falling) return; if(location.hash === to) render(); else location.hash = to; }, still ? 0 : FALL_MS);
});
document.addEventListener('keydown', function(e){
  if(e.key !== 'Escape') return;
  const path = readPath();
  if(path.length) location.hash = path.length > 1 ? address(path.slice(0, -1)) : '';
});
window.addEventListener('hashchange', render);
window.addEventListener('resize', fit);
render(true);
