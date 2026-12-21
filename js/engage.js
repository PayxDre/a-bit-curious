// ═══════════════════════════════════════════════════════════════
//   ENGAGE: inline labs, lesson layout, journey, progress
//   Loads after app.js and uses its globals (sectionOrder, showSection,
//   getModalContent, modalInitFns, _timers, currentSection).
// ═══════════════════════════════════════════════════════════════
'use strict';

// ── Persistent state ──
const ENGAGE_KEY = 'abc_engage_v1';
const engage = (function(){
  let s = {};
  try { s = JSON.parse(localStorage.getItem(ENGAGE_KEY) || '{}') || {}; } catch(e){ s = {}; }
  s.done = s.done || {};        // demo id -> true once the mission is complete
  s.journey = s.journey || {};  // artifacts carried between the chapter V/VI labs
  return s;
})();
function engageSave(){
  try { localStorage.setItem(ENGAGE_KEY, JSON.stringify(engage)); } catch(e){}
}

// ── Lab definitions: a title and one takeaway per demo ──
// `why` appears under the lab once the learner has used it.
const LABS = {
  money: {title:'See inflation eat a mattress', why:'Inflation compounds. Three percent a year sounds harmless, yet it removes more than half of your purchasing power over a working lifetime. Money that can be printed leaks value while you sleep.'},
  inflation: {title:'Find your real inflation rate', why:'Divide 72 by the inflation rate to get the halving time. At 3% your savings halve in 24 years. At 7% it takes about 10. A few points of hidden inflation changes your whole life plan.'},
  deflation: {title:'Play tug of war with prices', why:'Prices are a tug of war between falling costs and a growing money supply. The printing wins, so the gains technology should have handed you never reach the price tag.'},
  fiatgraveyard: {title:'Run a country\'s money', why:'Printing pays today\'s bill and sends the cost to everyone who holds the currency. It also makes next year\'s bill bigger, so the pressure to print again grows. Nobody has to be wicked for this to happen. They only have to want to keep their job.'},
  pizza: {title:'Slice a bitcoin', why:'You never need to buy a whole coin. A fixed supply can serve the whole world because each coin divides into 100 million satoshis, and you can hold as few as you like.'},
  whitepaper: {title:'Match the whitepaper', why:'Nine pages. Almost every idea in it already existed. The breakthrough was the arrangement: incentives that make honest behaviour the profitable choice.'},
  altcoins: {title:'Put the alternatives to the test', why:'Most other coins launched with a team, a treasury and coins reserved for insiders. Whoever holds those can change the rules. Bitcoin has no such party.'},
  tulips: {title:'Tulip or Bitcoin?', why:'A bubble pops once and stays popped. Bitcoin has fallen more than 75% four times and gone on to a new high each time. Whatever it is, it does not behave like tulips.'},
  caseagainst: {title:'Weigh the case against', why:'The strongest criticisms are real and you should be able to state them. Understanding the risks is what lets you size a position you can actually hold through a crash.'},
  network: {title:'Try to spend the same coin twice', why:'There is no referee. Nodes relay what they hear first, and the next block settles which version becomes history. That is why a merchant waits for a confirmation.'},
  node: {title:'Be the referee', why:'Miners propose blocks. Nodes decide whether they are valid. Hash power cannot buy an exception to the rules, because every node checks every block alone.'},
  mining: {title:'Race for the block', why:'Every guess is a fresh lottery ticket. Nobody makes progress towards a block, so a small miner can win the next one and a giant can lose it. Over time each gets the share they paid for in electricity. Finding the hash is expensive, and checking it takes one try.'},
  blockchain: {title:'Steal your payment back', why:'Each block contains the hash of the one before it. Change anything and every later block stops matching, so rewriting history means redoing all the work since, faster than everyone else combined.'},
  blocks: {title:'Edit a block header', why:'Six fields, eighty bytes. The merkle root stands in for every transaction, so a tiny header commits to the entire block and to all history before it.'},
  difficulty: {title:'Break the network, watch it heal', why:'No committee sets the pace. Every 2,016 blocks the protocol measures how long they took and retunes the puzzle, so Bitcoin keeps time no matter who joins or leaves.'},
  transactions: {title:'Build a transaction', why:'A transaction spends whole coins. Whatever the outputs do not claim becomes the fee. Wallets handle this for you, but now you know what they are doing.'},
  outputs: {title:'Pay with coins, not a balance', why:'There is no balance on the blockchain, only unspent coins. Your wallet adds them up for display, then melts whole coins down and mints new ones every time you pay.'},
  locks: {title:'Build a 2-of-3 vault', why:'A lock is a small program, not just one key. Multisig removes the single point of failure: one lost key is survivable and one stolen key is useless.'},
  keys: {title:'Run the seed phrase experiment', why:'The words are the wallet. Every key and address is computed from them, so the same words always rebuild the same wallet and any other words build a different one.'},
  privatekeys: {title:'Make a key from pure randomness', why:'A private key is just a very large random number. Nobody guards the key space. It is safe only because it is too vast to search, which is why real randomness matters so much.'},
  publickeys: {title:'Go one way only', why:'Multiplying on the curve is easy. Undoing it would take longer than the age of the universe. That one-way street is what lets you publish an address without risk.'},
  signatures: {title:'Sign it, then forge it', why:'A signature covers the exact message. It proves the key holder approved precisely this, without ever revealing the key. Change anything and it fails everywhere.'},
  perspective: {title:'Simulate a hard-money future', why:'If money cannot be diluted, productivity gains show up as lower prices. Saving is rewarded instead of punished. That is the change this whole course has been building toward.'},
  lightning: {title:'Open a payment channel', why:'Only the open and the close touch the blockchain. Everything between is two parties re-signing who owns what. The base layer stays small and secure while payments become instant.'},
  powvpos: {title:'Take the new-node test', why:'Work is the one kind of evidence that cannot be faked after the fact. A node can weigh two histories alone, with no trusted party, because forging the heavier one means actually spending the energy.'},
  attackvectors: {title:'Win a 51% attack', why:'A minority attacker is in a race they lose a little more with every block. Confirmations are not bureaucracy. Each one is another layer of work an attacker would have to redo.'},
  exchanges: {title:'Start a run on the exchange', why:'A balance on an exchange is a promise. It looks identical whether the coins are there or not, right up to the moment withdrawals stop. Coins you hold the keys to are not in that queue.'},
  goldvsbtc: {title:'Score gold against bitcoin', why:'Gold earned its place by being hard to make more of. Bitcoin takes the same idea to its limit, and adds the things gold cannot do. What gold still has is five thousand years of proof.'},
  lore: {title:'Test your Bitcoin history', why:'You now know the folklore as well as the mechanics.'}
};

// ── Lab rendering ──
let mountedLab = null;

function unmountLab(){
  if(!mountedLab) return;
  labStopAll();
  mountedLab.innerHTML = '';
  delete mountedLab.dataset.mounted;
  mountedLab = null;
}

// Comparisons that are worth seeing but are not something you do: shown as plain reading
function mountRead(sec){
  const el = sec && sec.querySelector('.inline-read');
  if(!el || el.dataset.mounted) return;
  el.dataset.mounted = '1';
  el.innerHTML = getModalContent(el.dataset.read);
  if(modalInitFns[el.dataset.read]) modalInitFns[el.dataset.read]();
}

function mountLab(sectionId){
  const sec = document.getElementById('sec-' + sectionId);
  mountRead(sec);
  const host = sec && sec.querySelector('.inline-demo');
  if(mountedLab && mountedLab !== host) unmountLab();
  if(!host || host.dataset.mounted) return;
  const id = host.dataset.demo;
  const lab = LABS[id] || {};

  host.dataset.mounted = '1';
  mountedLab = host;
  host.innerHTML =
    '<section class="lab" aria-label="Interactive: ' + (lab.title || id) + '">'
    + '<div class="lab-head"><span class="lab-title">' + (lab.title || '') + '</span>'
    + (engage.done[id] ? LAB_BADGE : '') + '</div>'
    + '<div class="lab-body"></div>'
    + '<div class="lab-why hidden" aria-live="polite"></div>'
    + '</section>';

  const body = host.querySelector('.lab-body');
  body.innerHTML = getModalContent(id);
  foldLab(body, id);
  const fn = modalInitFns[id];
  if(fn){ try { fn(); } catch(e){ console.warn('lab init failed:', id, e); } }
  if(typeof journeyApply === 'function') journeyApply(id, host);

  let used = false;
  function onFirstUse(e){
    if(used || e.target.closest('summary')) return;
    used = true;
    // Give the learner a moment with the result before explaining it
    setTimeout(function(){ revealWhy(host, id); }, 1200);
  }
  body.addEventListener('click', onFirstUse);
  body.addEventListener('input', onFirstUse);
  body.addEventListener('pointerdown', onFirstUse);
}

// One lab, one thing to do. Second and third activities fold into rows under the first.
const LAB_FOLDS = {
  money: ['Timeline of Failed Monies', 'The Cantillon Effect'],
  inflation: ['How They Hide It'],
  deflation: ['Who Wins? Who Loses?', 'Under a Bitcoin Standard'],
  perspective: ['Everyday Prices in Satoshis', 'The Jeff Booth Thesis']
};
function foldLab(body, id){
  const fold = function(el, title){ const r = makeRow(title); el.insertAdjacentElement('beforebegin', r); r.querySelector('.more-body').appendChild(el); };
  body.querySelectorAll('[data-fold]').forEach(function(el){ fold(el, el.dataset.fold); });
  (LAB_FOLDS[id] || []).forEach(function(t){
    // The innermost match is the heading; its block is the direct child of the lab's list
    const hit = Array.prototype.filter.call(body.querySelectorAll('div, strong'), function(e){ return e.textContent.indexOf(t) >= 0; }).pop();
    let el = hit; while(el && !el.parentElement.matches('.lab-body, .lab-body > .space-y-4, .lab-body > .space-y-5, .lab-body > .space-y-6')) el = el.parentElement;
    if(el) fold(el, t);
  });
}

const LAB_BADGE = '<span class="lab-badge">&#10003; Done</span>';

function revealWhy(host, id){
  if(!host.dataset.mounted) return;
  const why = host.querySelector('.lab-why');
  why.innerHTML = '<div class="lab-why-label">What this shows</div><p>' + ((LABS[id] || {}).why || '') + '</p>';
  why.classList.remove('hidden');
  const first = !engage.done[id];
  engage.done[id] = true;
  engageSave();
  if(!host.querySelector('.lab-badge')) host.querySelector('.lab-head').insertAdjacentHTML('beforeend', LAB_BADGE);
  if(first && typeof onLabComplete === 'function') onLabComplete(id);
}

// ── Mount the lab whenever its lesson becomes the visible one ──
function mountWhenVisible(id){
  let tries = 0;
  (function wait(){
    const sec = document.getElementById('sec-' + id);
    if(currentSection === id && sec && sec.classList.contains('active')){
      mountLab(id);
      if(typeof onSectionShown === 'function') onSectionShown(id);
      return;
    }
    if(++tries < 120) setTimeout(wait, 50);
  })();
}

// ═══════════════════════════════════════════════════════════════
//   JOURNEY: one story carried through the technical labs
//   Make a key -> get an address -> build a transaction -> sign it
//   -> broadcast it -> mine it. Each lab picks up what the last made.
// ═══════════════════════════════════════════════════════════════
const JOURNEY = [
  {k:'key',  label:'Key',       icon:'&#128273;', lab:'keys',         hint:'Create a seed phrase', go:'Make a key', done:'You made a key. This payment is yours now.'},
  {k:'addr', label:'Address',   icon:'&#128236;', lab:'keys',         hint:'Derive your address', go:'Get an address', done:'Your key has an address. Look for its picture.'},
  {k:'tx',   label:'Built',     icon:'&#129534;', lab:'transactions', hint:'Build a payment', go:'Build it', done:'Payment built. It still needs your signature.'},
  {k:'sig',  label:'Signed',    icon:'&#9997;&#65039;', lab:'signatures', hint:'Sign it', go:'Sign it', done:'Signed. Nobody can change it now.'},
  {k:'sent', label:'Sent',      icon:'&#128225;', lab:'network',      hint:'Send it to the network', go:'Send it', done:'Your payment is out on the network.'},
  {k:'block',label:'Block',     icon:'&#9935;&#65039;', lab:'mining', hint:'Get it mined into a block', go:'Mine it', done:'Your payment is in a block.'}
];
const JOURNEY_LESSONS = ['keys','privatekeys','publickeys','transactions','outputs','locks','signatures','network','node','mining','blockchain','blocks','difficulty','attackvectors'];

function journeySet(k, value){
  const first = !engage.journey[k];
  // The steps only make sense in order: an unsigned payment cannot be sent
  if(first && journeyNext().k !== k) return;
  engage.journey[k] = value || true;
  engageSave();
  renderJourney(currentSection);
  if(first){
    const step = JOURNEY.filter(function(j){ return j.k === k; })[0];
    const left = JOURNEY.filter(function(j){ return !engage.journey[j.k]; });
    toast(step.icon + ' ' + (left.length ? step.done : 'Your payment is in a block. You took it there from nothing.'));
    renderHome();
    checkCompletion();
  }
}

// A small picture drawn from the address, so every learner's payment looks like their own
function payArt(size){
  const h = sha256Hex(engage.journey.address || 'no key yet'), on = !!engage.journey.address, cell = 100 / 7;
  let out = '';
  for(let y = 0; y < 7; y++) for(let x = 0; x < 4; x++){
    const v = parseInt(h[y * 4 + x], 16); if(v < 8) continue;
    const fill = v > 12 ? '#fcd34d' : v > 10 ? '#d97706' : '#f59e0b';
    [x, 6 - x].forEach(function(px, i){ if(i && px === x) return; out += '<rect x="' + (px * cell).toFixed(2) + '" y="' + (y * cell).toFixed(2) + '" width="' + (cell + 0.3).toFixed(2) + '" height="' + (cell + 0.3).toFixed(2) + '" fill="' + fill + '"/>'; });
  }
  return '<svg class="pay-art' + (on ? '' : ' none') + '" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true">' + (on ? out : '<rect x="2" y="2" width="96" height="96" rx="14" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="8 7"/><path d="M50 34v32M34 50h32" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>') + '</svg>';
}
function payStatus(){
  const n = journeyNext();
  return !n ? 'Locked in a block' : {key: 'Not started', addr: 'You hold the key', tx: 'Ready to build', sig: 'Built, not signed yet', sent: 'Signed, not sent yet', block: 'Sent, waiting for a miner'}[n.k];
}
function journeyNext(){ return JOURNEY.filter(function(s){ return !engage.journey[s.k]; })[0]; }

function renderJourney(sectionId){
  const sec = document.getElementById('sec-' + sectionId);
  if(!sec) return;
  let strip = sec.querySelector('.journey');
  renderPayBar(sectionId);
  // Only lessons that move the payment forward carry the slip
  if(sectionId !== 'blockchain' && !JOURNEY.some(function(s){ return s.lab === sectionId; })){ if(strip) strip.remove(); document.body.classList.remove('slip-seen'); return; }
  if(!strip){
    strip = document.createElement('div');
    strip.className = 'journey';
    const anchor = sec.querySelector('.lesson-recap') || sec.querySelector('.section-subtitle');
    anchor.insertAdjacentElement('afterend', strip);
  }
  const j = engage.journey, next = journeyNext();
  strip.classList.toggle('settled', !next);
  const line = function(k, v, on){ return '<div class="slip-line' + (on ? ' on' : '') + '"><span>' + k + '</span><b>' + v + '</b></div>'; };
  const here = next && next.lab === sectionId, wasOpen = !!strip.querySelector('details[open]');
  // One line by default. The details open for anyone who wants to see the payment itself.
  strip.innerHTML = '<details' + (wasOpen ? ' open' : '') + '><summary class="slip">' + payArt(40)
    + '<span class="slip-t"><b>' + (j.tx ? '0.3 BTC to Carol' : 'Your payment') + '</b><span class="slip-stamp">' + payStatus() + '</span></span></summary>'
    + '<div class="slip-body">'
    + line('From', j.address ? short(j.address, 7) : 'no key yet', j.address)
    + line('Payment ID', j.txid ? short(j.txid, 6) : 'not built', j.txid)
    + line('Block', j.blockHash ? short(j.blockHash, 6) : (j.block ? 'mined' : 'none yet'), j.block) + '</div>'
    + '<ol class="journey-steps">' + JOURNEY.map(function(s){
        const got = j[s.k];
        return '<li class="journey-step' + (got ? ' got' : '') + (next && next.k === s.k ? ' next' : '') + '"><button type="button" data-section="' + s.lab + '" aria-label="' + s.label + ': ' + (got ? 'done' : s.hint) + '"><i></i>' + s.label + '</button></li>';
      }).join('') + '</ol></details>'
    + (next ? '<button type="button" class="journey-next" ' + (here ? 'data-golab="1"' : 'data-section="' + next.lab + '"') + '>' + next.go + (here ? ' &darr;' : ' &rarr;') + '</button>'
        : sectionId === 'blockchain' ? '' : '<button type="button" class="journey-next" data-section="blockchain">Try to steal it &rarr;</button>');
  if(window.IntersectionObserver){
    if(renderJourney._io) renderJourney._io.disconnect();
    renderJourney._io = new IntersectionObserver(function(es){ document.body.classList.toggle('slip-seen', es[0].isIntersecting); });
    renderJourney._io.observe(strip);
  }
}

// The payment stays on screen while the learner scrolls and moves between lessons
function renderPayBar(sectionId){
  let bar = document.getElementById('payBar');
  const show = JOURNEY_LESSONS.indexOf(sectionId) >= 0 && !!engage.journey.key;
  document.body.classList.toggle('has-paybar', show);
  if(!show){ if(bar) bar.remove(); return; }
  if(!bar){ bar = document.createElement('div'); bar.id = 'payBar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Your payment'); document.body.appendChild(bar); }
  const next = journeyNext(), here = next && next.lab === sectionId;
  bar.innerHTML = payArt(34) + '<div class="pb-t"><b>' + (engage.journey.tx ? '0.3 BTC to Carol' : 'Your payment') + '</b><span>' + payStatus() + '</span></div>'
    + (next ? '<button type="button" ' + (here ? 'data-golab="1"' : 'data-section="' + next.lab + '"') + '>' + next.go + (here ? ' &darr;' : ' &rarr;') + '</button>' : '<em>&#10003; Done</em>');
}
document.addEventListener('click', function(e){
  if(!e.target.closest('[data-golab]')) return;
  const lab = document.querySelector('#sec-' + currentSection + ' .inline-demo');
  if(lab) lab.scrollIntoView({behavior: calm() ? 'auto' : 'smooth', block: 'start'});
});

function short(h, n){ n = n || 6; return h.length > n * 2 + 3 ? h.slice(0, n) + '...' + h.slice(-n) : h; }

// Called by mountLab after a demo's own init has run
function journeyApply(id, host){
  const j = engage.journey;
  const $ = function(i){ return document.getElementById(i); };
  const note = function(html){
    const n = document.createElement('div'); n.className = 'journey-note'; n.innerHTML = html;
    host.querySelector('.lab-body').insertAdjacentElement('afterbegin', n);
  };
  const watch = function(el, test, fn){
    if(!el) return;
    const mo = new MutationObserver(function(){ if(test()){ fn(); } });
    mo.observe(el, {childList:true, subtree:true, attributes:true, characterData:true});
  };

  if(id === 'keys'){
    const grab = function(){
      const a = $('seedAddr'); if(!a || !a.textContent.trim()) return;
      if(j.tx) return; // the payment is already built around the first address
      engage.journey.address = a.textContent.trim(); engageSave();
      journeySet('key'); journeySet('addr', short(engage.journey.address));
    };
    host.querySelector('.lab-body').addEventListener('input', function(){ setTimeout(grab, 50); });
    host.querySelector('.lab-body').addEventListener('click', function(){ setTimeout(grab, 50); });
    if(j.address) note('This is where your payment begins. Later labs pay your change back to the address you make here.');
  }
  if(id === 'transactions'){
    if(j.address) note('Change from this payment returns to <strong>your address</strong> from the seed phrase lab: <code>' + short(j.address, 10) + '</code>');
    watch($('txBroadcastResult'), function(){ return /confirmed/i.test($('txBroadcastResult').textContent); }, function(){
      const change = ($('txChange') && $('txChange').value) || '0';
      const text = 'Pay Carol 0.3000 BTC, change ' + parseFloat(change).toFixed(4) + ' BTC to ' + (j.address ? short(j.address, 8) : 'me');
      if(j.sig) return; // once signed, this payment is fixed
      engage.journey.txText = text; engage.journey.txid = sha256Hex(sha256Hex(text)); engageSave();
      journeySet('tx', short(engage.journey.txid));
    });
  }
  if(id === 'signatures'){
    if(j.txText && $('sigMessage')){
      $('sigMessage').value = j.txText;
      note('The message below is <strong>the transaction you built</strong>. Sign it, then try to change the amount.');
    }
    watch($('sigOutput'), function(){ return !$('sigOutput').classList.contains('hidden'); }, function(){ journeySet('sig', j.txid ? 'tx ' + short(j.txid, 4) : true); });
  }
  if(id === 'network'){
    if(j.txid) note('Click any node to broadcast. You are sending <strong>your transaction</strong> <code>' + short(j.txid, 8) + '</code> leaving your wallet.');
    const sent = function(){ journeySet('sent'); };
    if($('netCanvas')) $('netCanvas').addEventListener('click', sent);
    if($('netDoubleSpendBtn')) $('netDoubleSpendBtn').addEventListener('click', sent);
  }
  if(id === 'mining'){
    if(j.txText && $('mineData')){
      $('mineData').value = j.txText + ' [' + short(j.txid, 6) + ']';
      note('All four miners in step 2 are carrying <strong>your own payment</strong>. Whoever wins, it gets confirmed.');
    }
    watch($('mineResult'), function(){ return !$('mineResult').classList.contains('hidden'); }, function(){
      const h = ($('mineHash') && $('mineHash').textContent.trim()) || '';
      if(!engage.journey.blockHash && h){ engage.journey.blockHash = h; engageSave(); }
      journeySet('block', h ? short(h, 6) : true);
    });
  }
}

// ═══════════════════════════════════════════════════════════════
//   LESSON LAYOUT: every lesson opens as a short summary, a picture and
//   the lab. Everything else sits below as rows that open when tapped.
//   Attributes in index.html steer it:
//     data-keep          always visible
//     data-row="Title"   starts a row with this title
//     data-with          belongs to the row before it
//     data-group="Title" cards that share one outer row
//     data-optional      a quiz: starts folded, never needed to finish
// ═══════════════════════════════════════════════════════════════
const LAB_SEL = '.inline-demo:not([data-optional])';
function cleanTitle(t){ return t.replace(/\[\d+\]/g, '').replace(/^[^A-Za-z0-9"$]+/, '').replace(/\s+/g, ' ').trim(); }
function blockHeading(el){
  const h = el.querySelector(':scope > .text-sm.font-bold, :scope > h3');
  if(h) return {el: h, title: cleanTitle(h.textContent)};
  // Cards with a header line: tag, headline, and sometimes a rank on the right
  const line = el.firstElementChild;
  if(!el.classList.contains('glass') || !line || line.style.display !== 'flex') return null;
  const name = Array.prototype.filter.call(line.children, function(c){ return /Syne/.test(c.style.fontFamily); })[0];
  const meta = Array.prototype.filter.call(line.children, function(c){ return c.style.marginLeft === 'auto'; })[0];
  return name ? {el: line, title: cleanTitle(name.textContent), meta: meta ? meta.textContent : ''} : null;
}
function makeRow(title, meta){
  const d = document.createElement('details');
  d.className = 'more-row';
  d.innerHTML = '<summary><span>' + title.replace(/&/g, '&amp;').replace(/</g, '&lt;') + (meta ? ' <small>' + meta + '</small>' : '') + '</span></summary><div class="more-body"></div>';
  // Charts size themselves to the page, so tell them once they have a width
  d.addEventListener('toggle', function(e){ if(e.target === d && d.open) window.dispatchEvent(new Event('resize')); });
  return d;
}
function setupLesson(id){
  const sec = document.getElementById('sec-' + id);
  if(!sec) return;
  const head = sec.querySelector('.section-subtitle'), recap = sec.querySelector('.lesson-recap');
  const goal = sec.querySelector('.lesson-goal');
  if(goal) goal.remove();
  sec.querySelectorAll(':scope > .neon-divider').forEach(function(n){ n.remove(); });
  // A lab nested inside a card moves out to the page
  sec.querySelectorAll('.glass ' + LAB_SEL).forEach(function(l){ let c = l; while(c.parentElement !== sec) c = c.parentElement; c.insertAdjacentElement('beforebegin', l); });
  if(recap){
    recap.querySelector('.lesson-recap-label').textContent = 'In short';
    head.insertAdjacentElement('afterend', recap);
  }
  const rows = [], groups = {};
  const full = makeRow('The full explanation');
  let open = null, last = full, bridge = null;
  const add = function(row, el){ row.querySelector('.more-body').appendChild(el); last = row; };
  Array.prototype.slice.call(sec.children).forEach(function(el){
    if(el.matches('.section-title, .section-subtitle, .lesson-recap, .fig-d, .fig-m, .embed-box, .journey, .demo-step, [data-keep]')) return;
    if(el.matches(LAB_SEL)) return;
    if(/^\s*(up next|continuing)/i.test(el.textContent) && el.querySelector('button[data-section]')){ bridge = el; el.classList.add('bridge'); return; }
    if(el.hasAttribute('data-with')){ add(last, el); return; }
    if(el.dataset.row){
      open = makeRow(el.dataset.row); rows.push(open);
      if(el.hasAttribute('data-label')) el.remove(); else add(open, el);
      last = open;
      return;
    }
    const h = blockHeading(el);
    if(h){
      const row = makeRow(h.title, h.meta);
      h.el.classList.add('in-row');
      add(row, el);
      const g = el.dataset.group;
      if(g){
        if(!groups[g]){ groups[g] = makeRow(g); groups[g].classList.add('more-group'); rows.push(groups[g]); }
        groups[g].querySelector('.more-body').appendChild(row);
      } else rows.push(row);
      open = null;
      return;
    }
    add(open || full, el);
  });
  if(full.querySelector('.more-body').children.length) rows.unshift(full);
  const embed = sec.querySelector(':scope > .embed-box');
  if(!rows.length) return;
  const more = document.createElement('section');
  more.className = 'more';
  more.innerHTML = '<div class="more-head"><h3>More on this</h3><button type="button" class="more-all">Open all</button></div>';
  rows.forEach(function(r){ if(r.querySelector('.more-body').children.length) more.appendChild(r); });
  if(embed) more.appendChild(embed);
  if(bridge) bridge.insertAdjacentElement('beforebegin', more); else sec.appendChild(more);
  more.querySelector('.more-all').addEventListener('click', function(){
    const show = !more.querySelector('.more-row[open]');
    // Quizzes and lists of cards stay for the reader to open
    more.querySelectorAll('.more-row').forEach(function(d){ if(!show || (d.parentElement === more && !d.querySelector('[data-optional]'))) d.open = show; });
  });
  more.addEventListener('toggle', function(){
    more.querySelector('.more-all').textContent = more.querySelector('.more-row[open]') ? 'Close all' : 'Open all';
  }, true);
}
function setupLessons(){
  sectionOrder.forEach(function(id){ if(['welcome','finalexam','bibliography'].indexOf(id) < 0) setupLesson(id); });
  window.addEventListener('beforeprint', function(){
    const sec = document.getElementById('sec-' + currentSection);
    if(sec) sec.querySelectorAll('.more-row').forEach(function(d){ d.open = true; });
  });
}

// ═══════════════════════════════════════════════════════════════
//   PROGRESS: chapter rings, lab marks, toasts, welcome card
// ═══════════════════════════════════════════════════════════════
function toast(html){
  let t = document.getElementById('abcToast');
  if(!t){
    t = document.createElement('div'); t.id = 'abcToast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite');
    document.body.appendChild(t);
  }
  t.innerHTML = html; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(function(){ t.classList.remove('show'); }, 3800);
}

function chapters(){
  const out = [];
  document.querySelectorAll('#left-sidebar .nav-group-label, .nav-group-label').forEach(function(g){
    if(!g.id || out.some(function(c){ return c.id === g.id; })) return;
    const lessons = Array.prototype.map.call(document.querySelectorAll('.nav-item[aria-describedby="' + g.id + '"]'), function(n){ return n.dataset.section; });
    if(lessons.length) out.push({id: g.id, el: g, name: g.textContent.replace(/\s*\d+\/\d+\s*$/, '').trim(), lessons: lessons});
  });
  return out;
}
function labOf(sectionId){
  const h = document.querySelector('#sec-' + sectionId + ' ' + LAB_SEL);
  return h ? h.dataset.demo : null;
}
function chapterStats(c){
  let seen = 0, labs = 0, labsDone = 0;
  c.lessons.forEach(function(l){
    if(abcVisited.has(l)) seen++;
    const lab = labOf(l);
    if(lab){ labs++; if(engage.done[lab]) labsDone++; }
  });
  return {seen: seen, total: c.lessons.length, labs: labs, labsDone: labsDone, complete: seen === c.lessons.length && labsDone === labs};
}
function ringSVG(frac, complete){
  const r = 7, c = 2 * Math.PI * r;
  return '<svg class="ch-ring" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="' + r + '" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3"/>'
    + '<circle cx="10" cy="10" r="' + r + '" fill="none" stroke="' + (complete ? '#4ade80' : '#f59e0b') + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + (c * frac).toFixed(2) + ' ' + c.toFixed(2) + '" transform="rotate(-90 10 10)"/></svg>';
}
function renderProgress(){
  chapters().forEach(function(c){
    const s = chapterStats(c);
    const frac = (s.seen + s.labsDone) / (s.total + s.labs);
    let badge = c.el.querySelector('.ch-prog');
    if(!badge){ badge = document.createElement('span'); badge.className = 'ch-prog'; c.el.appendChild(badge); }
    badge.innerHTML = ringSVG(frac, s.complete);
    badge.title = s.seen + ' of ' + s.total + ' lessons read, ' + s.labsDone + ' of ' + s.labs + ' labs done';
    c.el.classList.toggle('ch-complete', s.complete);
    c.lessons.forEach(function(l){
      const nav = document.getElementById('nav-' + l), lab = labOf(l);
      if(nav) nav.classList.toggle('lab-done', !!(lab && engage.done[lab]));
    });
  });
}

function renderHome(){
  const sec = document.getElementById('sec-welcome');
  if(!sec) return;
  const labsTotal = document.querySelectorAll(LAB_SEL).length;
  const labsDone = Object.keys(engage.done).filter(function(k){ return document.querySelector(LAB_SEL + '[data-demo="' + k + '"]'); }).length;
  const total = sectionOrder.length - 1; // the welcome page is not a lesson
  const seen = sectionOrder.filter(function(x){ return x !== 'welcome' && abcVisited.has(x); }).length;
  const started = seen > 0 || labsDone > 0;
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
  const jDone = JOURNEY.filter(function(j){ return engage.journey[j.k]; }).length;
  card.innerHTML = '<div class="home-prog-head">Welcome back</div>'
    + '<div class="home-prog-stats"><div><strong>' + seen + '</strong><span>of ' + total + ' lessons read</span></div>'
    + '<div><strong>' + labsDone + '</strong><span>of ' + labsTotal + ' labs completed</span></div>'
    + '<div><strong>' + jDone + '</strong><span>of 6 payment steps</span></div></div>'
    + '<div class="home-prog-ch">' + ch.map(function(c){
        const s = chapterStats(c), frac = (s.seen + s.labsDone) / (s.total + s.labs);
        return '<button type="button" class="home-ch' + (s.complete ? ' complete' : '') + '" data-section="' + (c.lessons.filter(function(l){ return !abcVisited.has(l); })[0] || c.lessons[0]) + '" title="' + c.name + '">'
          + ringSVG(frac, s.complete) + '<span>' + c.name.replace(/^([IVX]+)\..*$/, '$1') + '</span></button>';
      }).join('') + '</div>'
    + '<div class="home-prog-btns">'
    + (resume ? '<button type="button" class="btn-orange" data-section="' + resume + '">Continue: ' + (sectionNames[resume] || resume) + ' &rarr;</button>' : '<button type="button" class="btn-orange" data-section="finalexam">Take the final exam &rarr;</button>')
    + (last && last !== resume ? '<button type="button" class="home-last" data-section="' + last + '">Back to ' + (sectionNames[last] || last) + '</button>' : '')
    + '</div>';
}

// Hooks called by the lab framework above
// Finishing means doing the work: the payment, the labs and the exam. Opening pages does not count.
function courseState(){
  const labs = Array.prototype.map.call(document.querySelectorAll(LAB_SEL), function(h){ return h.dataset.demo; });
  const labsDone = labs.filter(function(k){ return engage.done[k]; });
  const steps = JOURNEY.filter(function(s){ return engage.journey[s.k]; }).length;
  let exam = null; try { exam = JSON.parse(localStorage.getItem('abc_exam_v1') || 'null'); } catch(e){}
  const passed = !!(exam && exam.passed);
  return {labs: labs.length, labsDone: labsDone.length, nextLab: labs.filter(function(k){ return !engage.done[k]; })[0], steps: steps, passed: passed, complete: labsDone.length === labs.length && steps === JOURNEY.length && passed};
}
function renderFinish(){
  const at = document.getElementById('examIntro'); if(!at) return;
  let el = document.getElementById('finishCard');
  if(!el){ el = document.createElement('div'); el.id = 'finishCard'; at.insertAdjacentElement('beforebegin', el); }
  const s = courseState(), next = journeyNext();
  // Labs are listed in page order, which is not lesson order
  const lab = sectionOrder.map(labOf).filter(function(k){ return k && !engage.done[k]; })[0];
  const row = function(ok, name, detail, btn){ return '<li class="' + (ok ? 'ok' : '') + '"><i aria-hidden="true">' + (ok ? '&#10003;' : '') + '</i><div><b>' + name + '</b><span>' + detail + '</span></div>' + (ok ? '' : btn) + '</li>'; };
  el.innerHTML = '<h3>' + (s.complete ? 'You finished the course' : 'What finishing looks like') + '</h3><ul>'
    + row(!next, 'Your payment, from key to block', s.steps + ' of ' + JOURNEY.length + ' steps', next ? '<button type="button" data-section="' + next.lab + '">' + next.go + ' &rarr;</button>' : '')
    + row(s.labsDone === s.labs, 'Every hands-on lab', s.labsDone + ' of ' + s.labs + ' done', lab ? '<button type="button" data-section="' + lab + '">Next lab &rarr;</button>' : '')
    + row(s.passed, 'The final exam', s.passed ? 'Passed' : '20 of 25 to pass', '') + '</ul>'
    + '<p>' + (s.complete ? 'Your certificate carries your own key, payment and block.' : 'You can take the exam at any time. Do the rest and your certificate shows your own key, payment and block.') + '</p>';
}
function onLabComplete(id){
  renderProgress(); renderHome();
  const before = onLabComplete._done || {};
  chapters().forEach(function(c){
    const s = chapterStats(c);
    if(s.complete && !before[c.id]) setTimeout(function(){ toast('&#127881; Chapter complete: ' + c.name); }, 4200);
    before[c.id] = s.complete;
  });
  onLabComplete._done = before;
  checkCompletion();
}
function onSectionShown(id){
  if(id === 'finalexam') renderFinish();
  renderJourney(id);
  renderProgress();
  if(id === 'welcome') renderHome();
}

setupLessons();
(function(){
  const d = {}; chapters().forEach(function(c){ d[c.id] = chapterStats(c).complete; }); onLabComplete._done = d;
})();
renderProgress();
renderHome();

// Wire into navigation last, once everything above is defined
(function(){
  const original = showSection;
  window.showSection = showSection = function(id){
    const before = currentSection;
    original(id);
    if(id !== before) unmountLab();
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
