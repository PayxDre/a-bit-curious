// Date the hand-maintained figures in this course were last checked against sources.
// scripts/gen-seo-pages.py reads this for sitemap lastmod and for-bots metadata.
const DATA_VERIFIED = '2026-12-12';

// ═══════════════════════════════════════
//   APP STATE & CONSTANTS
// ═══════════════════════════════════════
const sectionOrder = ['welcome','money','inflation','faithcredit','year1971','deflation','fiatgraveyard','pizza','digimoney','satoshi','whitepaper','altcoins','powvpos','myths','tulips','quantum','caseagainst','goldvsbtc','adoption','wallets','exchanges','firstbitcoin','sending','security','scamdrill','keys','privatekeys','publickeys','transactions','outputs','locks','signatures','network','node','mining','blockchain','blocks','difficulty','attackvectors','signetlab','consensus','lightning','toolate','perspective','finalexam','lore','bibliography'];

const sectionNames = {
  welcome:'Welcome', fiatgraveyard:'The Fiat Graveyard', digimoney:'Digital Money Before Bitcoin', satoshi:'Who Is Satoshi?', inflation:'Monetary Inflation', faithcredit:'Full Faith & Credit', year1971:'1971: The Year Money Broke', altcoins:'Bitcoin vs Other Cryptos', powvpos:'Proof of Work vs Proof of Stake', deflation:'Deflation vs Fiat', adoption:'Bitcoin Adoption', wallets:'Wallets', exchanges:'Exchanges', sending:'Sending', security:'Security',
  money:'Nature of Money', pizza:'The Pizza Dilemma', myths:'6 Myths Debunked', quantum:'The Quantum Question', network:'Bitcoin Network', node:'Node', mining:'Mining',
  blockchain:'Blockchain', blocks:'Blocks', difficulty:'Difficulty', attackvectors:'Attack Vectors',
  transactions:'Transactions', outputs:'Outputs', locks:'Locks',
  keys:'Keys & Addresses', privatekeys:'Private Keys', publickeys:'Public Keys',
  signatures:'Digital Signatures', signetlab:'The Lab: Use Real Bitcoin', firstbitcoin:'Your First $10, Safely', scamdrill:'The Scam Drill', consensus:'Consensus & Upgrades', lightning:'Lightning Network', toolate:'Am I Too Late?', finalexam:'The Final Exam', perspective:'A \u20BFit New Perspective', lore:'Bitcoin Lore',
  whitepaper:'The Whitepaper',
  tulips:'Bitcoin vs Tulip Mania',
  caseagainst:'The Case Against Bitcoin',
  goldvsbtc:'Bitcoin vs Gold'
};

let currentSection = 'welcome';
let didYouKnowIndex = 0;
let btcPrice = 0;
let btcChange = null; // unknown until CoinGecko answers
let goldPrice = 0;
let _scrollY = 0;

// ═══════════════════════════════════════
//   PERSISTENT PROGRESS (localStorage)
// ═══════════════════════════════════════
const PROGRESS_KEY = 'abc_progress_v1';
let abcVisited = new Set();
let abcCelebrated = false;
let abcLastSection = null;
try {
  const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || 'null');
  if(saved){
    abcVisited = new Set(saved.visited || []);
    abcCelebrated = !!saved.finished; // 'celebrated' was set just for opening every page
    abcLastSection = saved.last || null;
  }
} catch(e){ /* private browsing or storage disabled - progress just won't persist */ }
let abcRoutingInitial = true;
function saveProgress(){
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({visited: Array.from(abcVisited), finished: abcCelebrated, last: abcLastSection}));
  } catch(e){}
}
function updateProgressUI(){
  const total = sectionOrder.length - 1; // the welcome page is not a lesson
  const count = sectionOrder.filter(function(x){ return x !== 'welcome' && abcVisited.has(x); }).length;
  const pct = (count/total)*100;
  const label = document.getElementById('progressLabel');
  const bar = document.getElementById('progressBar');
  if(label) label.textContent = count + '/' + total + ' explored';
  if(bar){
    bar.style.width = pct + '%';
    bar.parentElement.setAttribute('aria-valuenow', Math.round(pct));
  }
  sectionOrder.forEach(function(sec){
    const nav = document.getElementById('nav-' + sec);
    if(nav) nav.classList.toggle('visited', abcVisited.has(sec));
  });
}
function checkCompletion(){
  if(abcCelebrated || typeof courseState !== 'function' || !courseState().complete) return;
  abcCelebrated = true;
  saveProgress();
  showCompletionCard();
}
function showCompletionCard(){
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay open';
  overlay.style.zIndex = '10001';
  overlay.innerHTML = '<div class="modal-box" style="max-width:480px;text-align:center;">'
    + '<div style="font-size:56px;margin-bottom:8px;">🎓</div>'
    + '<div class="demo-title" style="font-size:26px;">Course Complete!</div>'
    + '<div style="font-size:14px;color:var(--text2);line-height:1.7;margin:12px 0 20px;">You took a payment from a key to a block and passed the final exam. Your certificate is waiting on the exam page.</div>'
    + '<div style="display:grid;gap:8px;">'
    + '<button id="abcShareBtn" class="demo-btn demo-btn-orange">Share Your Achievement</button>'
    + '<button id="abcCloseCardBtn" class="demo-btn demo-btn-ghost">Keep Exploring</button>'
    + '</div></div>';
  document.body.appendChild(overlay);
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) for(let k=0;k<25;k++) setTimeout(function(){spawnCoin();},k*70);
  const shareText = 'I just finished A Bit Curious, the free interactive Bitcoin course. I made a key, signed a payment, mined it into a block and passed the exam.';
  const shareUrl = 'https://www.a-bit-curious.com';
  overlay.querySelector('#abcShareBtn').addEventListener('click', async function(){
    if(navigator.share){
      try { await navigator.share({title:'A Bit Curious', text:shareText, url:shareUrl}); } catch(e){}
    } else {
      try {
        await navigator.clipboard.writeText(shareText + ' ' + shareUrl);
        this.textContent = 'Copied to clipboard!';
      } catch(e){ this.textContent = shareText; }
    }
  });
  overlay.querySelector('#abcCloseCardBtn').addEventListener('click', function(){ overlay.remove(); });
  overlay.addEventListener('click', function(e){ if(e.target === overlay) overlay.remove(); });
}

// Timers (stored so they can be cleaned up)
const _timers = { ticker: null, stats: null };

// ═══════════════════════════════════════
//   CANVAS BACKGROUND (with perf opts)
// ═══════════════════════════════════════
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let nodes = [], W, H, canvasAnimId = null;
let scrollY = 0, scrollVel = 0, lastScrollY = 0;

function resizeCanvas(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();

function initNodes(){
  nodes = [];
  const count = Math.min(Math.floor(W * H / 18000), 120); // cap at 120 nodes
  for(let i = 0; i < count; i++){
    nodes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2.5 + 1,
      pulse: Math.random() * Math.PI * 2,
      btc: Math.random() < 0.18,
      depth: Math.random() * 0.7 + 0.3 // 0.3-1.0, smaller = farther = less parallax
    });
  }
}
initNodes();

// Debounced resize
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { resizeCanvas(); initNodes(); }, 200);
});

// Scroll tracking for motion cue parallax
lastScrollY = window.pageYOffset || 0;
window.addEventListener('scroll', () => {
  const sy = window.pageYOffset || 0;
  scrollVel = sy - lastScrollY;
  lastScrollY = sy;
}, {passive:true});

function drawCanvas(){
  if(document.hidden) { canvasAnimId = requestAnimationFrame(drawCanvas); return; }
  ctx.clearRect(0, 0, W, H);
  const maxDist = 140;
  const maxDistSq = maxDist * maxDist; // avoid sqrt in hot loop

  // Scroll parallax - dampen toward zero
  scrollVel *= 0.92;
  const clampedVel = Math.max(-30, Math.min(30, scrollVel));

  // Draw connections using parallax-adjusted positions
  for(let i = 0; i < nodes.length; i++){
    const ni = nodes[i];
    const piY = clampedVel * ni.depth * 0.6;
    const piX = clampedVel * ni.depth * 0.08 * Math.sin(ni.pulse * 0.5);
    for(let j = i+1; j < nodes.length; j++){
      const nj = nodes[j];
      const dx = ni.x - nj.x;
      const dy = ni.y - nj.y;
      const dSq = dx*dx + dy*dy;
      if(dSq < maxDistSq){
        const d = Math.sqrt(dSq);
        const alpha = (1 - d/maxDist) * 0.12;
        const pjY = clampedVel * nj.depth * 0.6;
        const pjX = clampedVel * nj.depth * 0.08 * Math.sin(nj.pulse * 0.5);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(245,158,11,${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(ni.x + piX, ni.y + piY);
        ctx.lineTo(nj.x + pjX, nj.y + pjY);
        ctx.stroke();
      }
    }
  }

  // Draw nodes with scroll-reactive parallax
  for(const n of nodes){
    n.pulse += 0.025;
    const glow = Math.sin(n.pulse) * 0.25 + 0.55;

    // Motion cue: displace based on scroll velocity and depth
    const parallaxY = clampedVel * n.depth * 0.6;
    const parallaxX = clampedVel * n.depth * 0.08 * Math.sin(n.pulse * 0.5);
    const drawX = n.x + parallaxX;
    const drawY = n.y + parallaxY;

    if(n.btc){
      ctx.font = `${n.r * 9}px sans-serif`;
      ctx.fillStyle = `rgba(245,158,11,${glow * 0.55})`;
      ctx.fillText('\u20BF', drawX - n.r*3, drawY + n.r*2);
    } else {
      ctx.beginPath();
      ctx.arc(drawX, drawY, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245,158,11,${glow * 0.4})`;
      ctx.fill();
    }
    n.x += n.vx;
    n.y += n.vy;
    if(n.x < -20) n.x = W + 20;
    if(n.x > W + 20) n.x = -20;
    if(n.y < -20) n.y = H + 20;
    if(n.y > H + 20) n.y = -20;
  }
  canvasAnimId = requestAnimationFrame(drawCanvas);
}

// Only animate when visible
document.addEventListener('visibilitychange', () => {
  if(!document.hidden && !canvasAnimId) canvasAnimId = requestAnimationFrame(drawCanvas);
});

// Check prefers-reduced-motion
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  canvasAnimId = requestAnimationFrame(drawCanvas);
}

// ═══════════════════════════════════════
//   BTC PRICE TICKER (live from CoinGecko)
// ═══════════════════════════════════════
function updateMelt(){
  const v = parseFloat(document.getElementById('meltInput').value) || 0;
  const r = 0.08;
  // Purchasing power after n years of inflation r is v / (1+r)^n.
  // The loss approaches but can never exceed the face value.
  const lost5 = v - v / Math.pow(1+r, 5);
  const lost10 = v - v / Math.pow(1+r, 10);
  const lost20 = v - v / Math.pow(1+r, 20);
  const fmt = n => '$' + Math.round(n).toLocaleString();
  const el5 = document.getElementById('melt5');
  const el10 = document.getElementById('melt10');
  const el20 = document.getElementById('melt20');
  if(el5) el5.textContent = fmt(lost5);
  if(el10) el10.textContent = fmt(lost10);
  if(el20) el20.textContent = fmt(lost20);
}
updateMelt();

// 1971 section: median house priced in dollars vs gold
function setHouseMode(mode){
  const usd = mode === 'usd';
  const btnU = document.getElementById('houseModeUsd');
  const btnG = document.getElementById('houseModeGold');
  const on = 'font-family:\'Space Mono\',monospace;font-size:13px;padding:8px 18px;border-radius:8px;cursor:pointer;border:2px solid var(--orange);background:rgba(245,158,11,0.15);color:var(--orange);font-weight:700;';
  const off = 'font-family:\'Space Mono\',monospace;font-size:13px;padding:8px 18px;border-radius:8px;cursor:pointer;border:2px solid rgba(245,158,11,0.25);background:transparent;color:var(--muted);font-weight:700;';
  if(btnU) btnU.style.cssText = usd ? on : off;
  if(btnG) btnG.style.cssText = usd ? off : on;
  const then = document.getElementById('house1971');
  const now = document.getElementById('houseNow');
  const delta = document.getElementById('houseDelta');
  const cap = document.getElementById('houseCaption');
  if(!then || !now || !delta || !cap) return;
  if(usd){
    then.textContent = '$25,200';
    now.textContent = '$420,000';
    delta.textContent = '+1,567%';
    delta.style.color = '#f87171';
    cap.textContent = 'Measured in dollars, the house got 17x more expensive.';
  } else {
    then.textContent = '720 oz';
    now.textContent = '~127 oz';
    delta.textContent = '-82%';
    delta.style.color = '#4ade80';
    cap.textContent = 'Measured in gold (the money the dollar abandoned in 1971), the same house is 82% cheaper. The house didn\'t change. The dollar did.';
  }
}

function formatPrice(p){
  return '$' + p.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
}
function renderTicker(){
  document.getElementById('btcPrice').textContent = btcPrice > 0 ? formatPrice(btcPrice) : '...';
  const changeEl = document.getElementById('btcChange');
  const known = typeof btcChange === 'number';
  changeEl.textContent = known ? (btcChange >= 0 ? '+' : '') + btcChange.toFixed(2) + '%' : '...';
  changeEl.style.color = !known ? 'var(--muted)' : btcChange >= 0 ? '#4ade80' : '#f87171';
  // BTC priced in gold ounces
  const goldEl = document.getElementById('btcGold');
  if(btcPrice > 0 && goldPrice > 0){
    const ratio = (btcPrice / goldPrice).toFixed(1);
    goldEl.textContent = ratio + ' oz';
    const sectionEl = document.getElementById('goldSectionRatio');
    if(sectionEl) sectionEl.textContent = ratio + ' oz';
  }
}
async function fetchBtcPrice(){
  // Primary: mempool.space (already a hard dependency for chain stats).
  // CoinGecko adds the 24h change, and the price itself if mempool.space is down.
  let got = false;
  try {
    const res = await fetch('https://mempool.space/api/v1/prices');
    const data = await res.json();
    if(data.USD){ btcPrice = data.USD; got = true; renderTicker(); }
  } catch(e){ console.warn('Mempool price failed:', e); }
  try {
    const res2 = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true');
    const data2 = await res2.json();
    if(data2.bitcoin && data2.bitcoin.usd){
      if(!got) btcPrice = data2.bitcoin.usd;
      if(typeof data2.bitcoin.usd_24h_change === 'number') btcChange = data2.bitcoin.usd_24h_change;
      got = true; renderTicker();
    }
  } catch(e2){ console.warn('CoinGecko price failed:', e2); }
}
async function fetchGoldPrice(){
  // Use a static gold price estimate; CoinGecko gold data is unreliable on free tier
  // Gold price is only used for BTC/Gold chart ratio - a reasonable approximation suffices
  try {
    const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=tether-gold&vs_currencies=usd');
    const data = await res.json();
    goldPrice = data['tether-gold'].usd;
    renderTicker();
  } catch(e) {
    goldPrice = goldPrice || 4000; // fallback estimate (Nov 2026)
    console.warn('Gold price fetch failed, using estimate:', e);
  }
}
renderTicker(); // Show "..." immediately instead of "$0"
fetchBtcPrice();
fetchGoldPrice();
_timers.ticker = setInterval(() => { fetchBtcPrice(); fetchGoldPrice(); }, 30000);

// ═══════════════════════════════════════
//   LIVE BITCOIN STATS (mempool.space API)
// ═══════════════════════════════════════
async function fetchLiveStats(){
  try {
    // Block height + halving countdown (halvings happen every 210,000 blocks)
    const tipRes = await fetch('https://mempool.space/api/blocks/tip/height');
    const tipHeight = Number(await tipRes.json());
    document.getElementById('blockHeight').textContent = tipHeight.toLocaleString();
    const nextHalvingBlock = Math.ceil(tipHeight / 210000) * 210000;
    const blocksLeft = nextHalvingBlock - tipHeight;
    const daysLeft = Math.round(blocksLeft * 10 / 1440); // ~10 min per block
    const hc = document.getElementById('halvingCountdown');
    if(hc) hc.textContent = daysLeft > 365
      ? '~' + (daysLeft/365).toFixed(1) + ' years'
      : '~' + daysLeft.toLocaleString() + ' days';

    // Mempool size
    const mempoolRes = await fetch('https://mempool.space/api/mempool');
    const mempoolData = await mempoolRes.json();
    document.getElementById('mempoolTx').textContent = Number(mempoolData.count).toLocaleString();

    // Recommended fees
    const feeRes = await fetch('https://mempool.space/api/v1/fees/recommended');
    const feeData = await feeRes.json();
    const fr = document.getElementById('feeRate');
    if(fr && feeData.fastestFee) fr.textContent = feeData.fastestFee + ' sat/vB';

    // Hash rate (from mining stats)
    const hashRes = await fetch('https://mempool.space/api/v1/mining/hashrate/3d');
    const hashData = await hashRes.json();
    if(hashData.currentHashrate){
      const ehps = hashData.currentHashrate / 1e18;
      document.getElementById('hashRate').textContent = ehps.toFixed(1) + ' EH/s';
    }
  } catch(e) {
    console.warn('Live stats fetch failed:', e);
  }
}
fetchLiveStats();
_timers.stats = setInterval(fetchLiveStats, 60000);

// ═══════════════════════════════════════
//   TEACHING NOTES & DID YOU KNOW
// ═══════════════════════════════════════
// Shown to every learner in the sidebar
const keyTakeaways = {
  welcome: 'You do not need any background. Start at the beginning, or pick the path that fits you.',
  money: 'Good money is hard to make more of. Every money that was easy to create eventually failed.',
  inflation: 'When the supply of money grows faster than the supply of things, each unit you saved buys less.',
  faithcredit: 'The dollar is backed by a promise to pay in more dollars. Both parties have kept adding to the debt.',
  year1971: 'Once the last link to gold was cut in 1971, there was no fixed limit on creating dollars.',
  deflation: 'Technology should make life cheaper every year. Money creation hides that gain from you.',
  fiatgraveyard: 'Paper currencies rarely end in one crash. They are slowly debased until people stop trusting them.',
  pizza: 'A fixed supply is not a shortage. Bitcoin divides into 100 million pieces, so there is enough to go around.',
  digimoney: 'Earlier digital money failed because someone was in charge, and that someone could be shut down.',
  satoshi: 'It does not matter who Satoshi is. Nobody, including Satoshi, has special control over Bitcoin.',
  whitepaper: 'Nine pages solved one problem: how strangers can agree on who paid whom without a middleman.',
  altcoins: 'Ask one question of any coin: is there a person or group who can change the rules?',
  powvpos: 'Proof of work costs energy that cannot be faked. Proof of stake gives the most say to the largest holders.',
  myths: 'Most attacks on Bitcoin repeat a slogan. Check the number behind it before you accept or reject it.',
  tulips: 'Bubbles burst once and stay dead. Bitcoin has fallen more than 75% several times and recovered each time so far.',
  quantum: 'Quantum computers are a real long-term risk, and far from today\'s machines. Bitcoin can upgrade its signatures.',
  caseagainst: 'The honest risks are volatility, lost keys and human error. Never put in what you cannot watch drop 70%.',
  goldvsbtc: 'Gold proved scarce money works. Bitcoin keeps the scarcity and removes the weight, but has a far shorter history.',
  adoption: 'Bitcoin is used by individuals, companies, funds and governments at once, each for different reasons.',
  wallets: 'A wallet holds keys, not coins. Whoever has the keys has the bitcoin.',
  exchanges: 'An exchange is a good place to buy and a poor place to store. What you see there is an IOU.',
  firstbitcoin: 'Practice every step with ten dollars. Mistakes are cheap now and expensive later.',
  sending: 'Check the address, send a small test, then send the rest. There is no undo.',
  security: 'Write your seed phrase on paper, keep it offline, and never type it into a website.',
  scamdrill: 'Nobody legitimate will ever ask for your seed phrase. Urgency is the warning sign.',
  network: 'There is no headquarters. Thousands of equal computers pass the same information to each other.',
  node: 'Running a node means checking the rules yourself instead of trusting someone else to.',
  mining: 'Miners spend real energy to make history expensive to rewrite. New coins are their pay.',
  blockchain: 'Each block contains the fingerprint of the one before. Change an old one and every later block breaks.',
  blocks: 'An 80-byte header sums up thousands of payments and links them to everything before.',
  difficulty: 'More miners do not make more bitcoin. The puzzle adjusts so blocks keep arriving about every ten minutes.',
  attackvectors: 'Even with most of the mining power, an attacker cannot take your coins or create new ones.',
  transactions: 'A transaction uses up old coins and creates new ones. Whatever is left over is the miner\'s fee.',
  outputs: 'Your balance is a pile of separate coins. You spend whole ones and get change.',
  locks: 'Every coin carries its own spending rule: one signature, two of three, or not before a date.',
  keys: 'Twelve words can rebuild an entire wallet. Protect them like the money itself.',
  privatekeys: 'A key is only as safe as the randomness that made it.',
  publickeys: 'Going from private key to address is easy. Going back is not feasible.',
  signatures: 'A signature approves one exact payment and reveals nothing about your key.',
  signetlab: 'You can do everything a bank does for a payment, by yourself, in a browser.',
  consensus: 'Anyone can propose a change. Nobody can force you to run it.',
  lightning: 'Open a channel once, pay as often as you like, and settle on the main chain at the end.',
  toolate: 'Bitcoin is still small next to gold, bonds and property. That is not a promise it will grow.',
  perspective: 'If money holds its value, saving is enough. You are not forced to gamble to stand still.',
  finalexam: 'Try it before you feel ready. A miss tells you exactly which lesson to revisit.',
  lore: 'Bitcoin was built by real people who joked, lost hard drives and bought pizza.',
  bibliography: 'Do not trust this course. Check the sources.',
};

// Shown only when "teacher notes" is switched on
const teachingNotes = {
  welcome: `\uD83C\uDF1F Welcome to A \u20BFit Curious! This landing page is designed to hook complete beginners by asking the questions they've never been taught to ask.\n\n\uD83D\uDCA1 Three ways in: new, skeptical, or ready to buy. Ask students which one they are before they click.\n\n\uD83C\uDFAF Goal: create genuine curiosity, not fear. By the time they click the button, they should be thinking "I never realized I didn't understand money."`,
  money: `\ud83c\udf93 This is the foundational section of the entire course. Do not rush it.\n\n\ud83d\udca1 The Cantillon Effect is the key insight most students have never encountered.\n\n\ud83d\udd25 Robert Breedlove: "Bitcoin is the separation of money and state."`,
  fiatgraveyard: `\uD83C\uDF93 This section is a gut-punch. Walk students through each collapsed currency slowly - let the pattern sink in. China tried it first in 1024. Same result every time for a thousand years.\n\n\uD83D\uDCA1 The USD timeline visual is the key moment. Students see where the dollar sits on the same trajectory as every dead currency. The "if, not when" framing is powerful.\n\n\uD83D\uDD25 Ask the class to run a government whose debts are due. What would the government actually DO? The answer: exactly what every other government has done.`,
  digimoney: `\uD83C\uDF93 This section connects the "money is broken" realization to Bitcoin's specific origin story. Students need to see that Bitcoin didn't appear from nowhere - it was the culmination of decades of failed attempts.\n\n\uD83D\uDCA1 The timeline is the star here. Each failed project teaches a specific lesson. The moment students see the pattern (centralized = killable), Bitcoin's design choices click.\n\n\uD83D\uDD25 Hal Finney receiving the first Bitcoin transaction from Satoshi is a great human moment. He had already built RPOW - he recognized immediately what Bitcoin was.`,
  satoshi: `\uD83C\uDF93 The key insight is not "who is Satoshi" but "why doesn't it matter." Walk students through the profile first (cryptography + economics + privacy + game theory), then land on the punchline: even if Satoshi came back, they couldn't change anything.\n\n\uD83D\uDCA1 The Usual Suspects grid sparks curiosity but keep the tone neutral. Craig Wright's court ruling is the only definitive fact. Everyone else's denial should be respected.\n\n\uD83D\uDD25 The "disappearance was the final gift" framing is the emotional peak. Compare to Vitalik/Zuckerberg/etc - every other system has a leader who can be pressured.`,
  altcoins: `\uD83C\uDF93 This section protects beginners from losing money. The altcoin comparison should be factual and structural, not tribal or emotional.\n\n\uD83D\uDCA1 The key framework: decentralization is binary, not a spectrum. Either no one can change the rules or someone can. Bitcoin passes this test. Nothing else does.\n\n\uD83C\uDFAF Have students go through each crypto and compare the founder stake, supply changes, and outage history. The data speaks for itself.`,
  inflation: `\uD83C\uDF93 This section bridges the gap between "money is broken" (Nature of Money) and "here's the alternative" (Bitcoin). Students need to understand that the inflation numbers they see on the news are actively manipulated.\n\n\uD83D\uDCA1 The ShadowStats comparison is powerful - show the divergence between official CPI and the 1980 methodology. The gap is not subtle.\n\n\uD83C\uDFAF Key insight: if real inflation is 8-12%, holding cash loses half its value in 6-9 years, not 24-36 years.`,
  deflation: `\uD83C\uDF93 Jeff Booth's thesis is the intellectual capstone of Chapter I. Technology = deflation. Fiat = inflation. The two are at war. Bitcoin lets deflation win.\n\n\uD83D\uDCA1 The key equation to drive home: 5% tech deflation + 7% money printing = "2% reported CPI." That single formula makes students see through the illusion.\n\n\uD83C\uDFAF After this section, students should feel genuine urgency to learn how Bitcoin works in practice.`,
  pizza: `\uD83C\uDF93 The pizza analogy is the single best response to "there aren't enough Bitcoin." It reframes the entire debate: the issue isn't quantity, it's dilution.\n\n\uD83D\uDCA1 The key line: "You can cut a pizza smaller, but you can't make more pizza." Let that land. Then show the numbers: 2.1 quadrillion sats. 262,000 per person.\n\n\uD83C\uDFAF Drive home that deflation under a gold standard powered the industrial revolution. "We need inflation" is propaganda, not economics.`,
  adoption: `\uD83C\uDF93 This section is the perfect response to "but nobody uses Bitcoin." Walk through each example slowly - the breadth of adoption shocks most beginners.\n\n\uD83D\uDCA1 Key insight: adoption is happening simultaneously at every level - individual (Cash App, Strike), merchant (Square), corporate treasury (Strategy), institutional (BlackRock IBIT), and sovereign (El Salvador). No technology in history has been adopted across all these layers this fast.\n\n\uD83C\uDFAF The "never sell" strategy via borrowing against BTC is a powerful reframe. It shifts the conversation from "when do I take profits?" to "why would I ever sell the hardest asset?"`,
  firstbitcoin: `\uD83C\uDF93 The knowledge-to-action bridge. Assign the $10 exercise as literal homework - it converts more understanding than any lecture.\n\n\uD83D\uDCA1 The on-chain fee eating a dollar of their $10 is a feature: nobody forgets their first fee.\n\n\uD83C\uDFAF Rule to repeat: practice every move with amounts that do not matter before touching amounts that do.`,
  scamdrill: `\uD83C\uDF93 Scams, not hacks, are how beginners actually lose coins. This lesson outranks any technical lesson in practical value.\n\n\uD83D\uDCA1 The legitimate messages mixed in matter - students must learn that not everything is a scam, or they cannot function.\n\n\uD83C\uDFAF The five red flags should be recited from memory. Quiz them cold a week later.`,
  finalexam: `\uD83C\uDF93 Retrieval practice beats re-reading tenfold. Encourage students to attempt the exam BEFORE they feel ready.\n\n\uD83D\uDCA1 A failed attempt lists exactly which lessons to revisit - failure here is a study plan, not a verdict.\n\n\uD83C\uDFAF The OpenTimestamps step is a final hidden lesson: the certificate is proven by the same blockchain it certifies knowledge of.`,
  signetlab: `\uD83C\uDF93 The capstone of the technical chapters. Budget a full session: faucets and confirmations involve real waiting.\n\n\uD83D\uDCA1 The waiting IS a lesson - students feel block time viscerally instead of reading about it.\n\n\uD83C\uDFAF Drill the safety rule relentlessly: never type a real seed into any website. The lab builds the muscle memory with stakes of zero.`,
  caseagainst: `\uD83C\uDF93 The most important section for credibility. Do NOT rush to rebut - let the arguments stand at full strength first.\n\n\uD83D\uDCA1 Ask students which argument they find strongest BEFORE revealing the data. Volatility and irreversibility usually win.\n\n\uD83C\uDFAF The takeaway rule: never invest what you cannot watch drop 70%. Repeat it until it is boring.`,
  myths: `\uD83C\uDF93 Students arrive with these myths pre-loaded from media. Don't dismiss them - acknowledge them, then systematically dismantle them with facts.\n\n\uD83D\uDCA1 The pattern observation at the end is powerful: every myth follows the same lazy template. Once students see the pattern, they become immune to new myths.\n\n\uD83C\uDFAF Give each student one myth to defend, and let the class answer it.`,
  wallets: `\ud83c\udf93 A great analogy: a wallet is like a keychain, not a piggy bank. It holds the KEYS to your money, not the money itself.\n\n\ud83d\udca1 Tip: Start with the wallet generator below to make it concrete.`,
  exchanges: `\ud83c\udf93 Most beginners start on exchanges. Key teaching moment: exchange Bitcoin is like a "receipt" - it's a promise, not the real thing.\n\n\ud83d\udca1 The airport currency analogy works brilliantly here.`,
  sending: `\ud83c\udf93 The sending practice in the lesson makes this real. Emphasize: Bitcoin transactions are permanent. There's no CTRL+Z.\n\n\ud83d\udca1 Compare to sending an email - you wouldn't email $10,000 without checking the address first!`,
  security: `\ud83c\udf93 Reassure students: a few simple habits cover 95% of risks.\n\n\ud83d\udca1 The "tell a trusted person where your backup is" advice is critically important.`,
  network: `\ud83c\udf93 Compare to Napster/BitTorrent - same idea, but for money.\n\n\ud83d\udca1 Emphasize: there's no "Bitcoin HQ" to hack or shut down.`,
  node: `\ud83c\udf93 Running a node is the most empowering thing a Bitcoiner can do.\n\n\ud83d\udca1 A Raspberry Pi (~$75) can run a full node - more accessible than most people think.`,
  mining: `\ud83c\udf93 Mining is often misunderstood as "creating Bitcoin." Better: miners are security guards who earn a reward.\n\n\ud83d\udca1 Emphasize: the COST is the feature, not the bug.`,
  blockchain: `\ud83c\udf93 The "chain of locks" analogy is powerful.\n\n\ud83d\udca1 Have students look up transactions on mempool.space - seeing real data makes it click.`,
  blocks: `\ud83c\udf93 Satoshi's message in the genesis block is a great hook.\n\n\ud83d\udca1 6 confirmations \u2248 "final" - this is what merchants wait for.`,
  difficulty: `\ud83c\udf93 The self-regulating nature is mind-blowing. No committee sets this.\n\n\ud83d\udca1 China's 2021 mining ban: hash rate dropped 50%, difficulty adjusted, everything was fine.`,
  transactions: `\ud83c\udf93 The "tip to the miner" analogy works well.\n\n\ud83d\udca1 Use mempool.space to show real-time mempool data.`,
  outputs: `\ud83c\udf93 UTXOs confuse many beginners. The physical cash analogy is gold.\n\n\ud83d\udca1 Run a search on any address to show that "balance" is just a list of UTXOs.`,
  locks: `\ud83c\udf93 The lock metaphor is perfect. Every UTXO has a combination lock.\n\n\ud83d\udca1 Multisig is a great advanced topic for real use cases.`,
  keys: `\ud83c\udf93 The one-way derivation is critical. It's like hashing a password.\n\n\ud83d\udca1 The HD wallet seed phrase concept is the "aha" moment.`,
  privatekeys: `\ud83c\udf93 More possible keys than atoms in our galaxy. Let that number land.\n\n\ud83d\udca1 Emphasize entropy: bad randomness is the most common way keys have been compromised.`,
  publickeys: `\ud83c\udf93 The paint mixing analogy: easy to mix, impossible to un-mix.\n\n\ud83d\udca1 Address reuse is a privacy issue. Modern HD wallets handle this automatically.`,
  signatures: `\ud83c\udf93 The "seal that changes for every document" captures ECDSA perfectly.\n\n\ud83d\udca1 Taproot/Schnorr is a natural lead-in to Lightning Network.`,
  consensus: `\ud83c\udf93 The Blocksize War is the perfect case study for how Bitcoin governance works.\n\n\ud83d\udca1 Emphasize that the BIP process being slow is a feature, not a bug. Compare to how the Fed can change monetary policy in an afternoon.\n\n\ud83c\udf93 SegWit and Taproot show that meaningful upgrades DO happen - just carefully. The current OP_CAT debate shows the process in real time.`,
  perspective: `\ud83c\udf1f This is the emotional and intellectual payoff of the entire course. Let it breathe.\n\n\ud83d\udca1 Jeff Booth's thesis is the bridge: technology creates deflation, fiat fights it with inflation, Bitcoin lets deflation win. This reframe is the "aha" moment for many students.\n\n\ud83c\udf93 Watch students' eyes widen when they see grocery prices falling in sat terms year after year. That's the moment it clicks.\n\n\ud83c\udf89 Celebrate! They just completed the entire course. Make them feel proud.`,
  lore: `\ud83c\udf93 This is the "dessert" section - pure fun after the heavy material. Let students explore and enjoy.\n\n\ud83d\udca1 The Bitcoin Faucet and Casascius coins blow minds. The 21M cap not being exactly 21M is a great "well actually" moment that shows deep understanding.\n\n\ud83c\udf93 HODL origin story always gets laughs. The lost coins / landfill story makes the scarcity tangible.`
};

const didYouKnow = [
  "Bitcoin's creator, Satoshi Nakamoto, vanished in 2011. Their identity remains one of the internet's greatest mysteries.",
  "The first real-world Bitcoin purchase was 2 pizzas for 10,000 BTC on May 22, 2010. Each pizza cost 5,000 BTC, worth hundreds of millions of dollars today.",
  "There will only ever be 21 million Bitcoin. About 4 million are estimated to be permanently lost forever.",
  "Bitcoin has survived being declared 'dead' by mainstream media over 400 times.",
  "The smallest unit of Bitcoin is called a Satoshi (0.00000001 BTC), named after its creator.",
  "El Salvador became the first country to adopt Bitcoin as legal tender in 2021. It made acceptance voluntary again in 2025 but kept its bitcoin reserve.",
  "Bitcoin's code was released on January 3, 2009 - the same day the first block was mined.",
  "A hardware wallet can fit in your pocket and costs less than $100.",
  "The Lightning Network can process over 1 million Bitcoin transactions per second in theory.",
  "Bitcoin uses more SHA-256 hash computations per second than any other computer system ever built."
];

// ═══════════════════════════════════════
//   NAVIGATION (event delegation, not inline)
// ═══════════════════════════════════════
// Generate a fake block hash for the transition visual
function fakeHash(){
  const chars = '0123456789abcdef';
  let h = '0x';
  for(let i=0;i<8;i++) h += chars[Math.floor(Math.random()*16)];
  return h + '...';
}

// Create chain overlay DOM
function createChainOverlay(fromId, toId, direction){
  const overlay = document.createElement('div');
  overlay.className = 'chain-overlay';
  overlay.setAttribute('aria-hidden','true');

  const container = document.createElement('div');
  container.className = 'chain-link-container';

  const fromIdx = sectionOrder.indexOf(fromId);
  const toIdx = sectionOrder.indexOf(toId);

  // Departing block
  const fromBlock = document.createElement('div');
  fromBlock.className = 'chain-block departing';
  fromBlock.innerHTML = `
    <div class="block-hash">${fakeHash()}</div>
    <div class="block-label">${sectionNames[fromId] || fromId}</div>
    <div class="block-num">Block #${fromIdx}</div>
  `;

  // Chain links
  const chain = document.createElement('div');
  chain.className = 'chain-segment';
  for(let i=0;i<5;i++){
    const ring = document.createElement('div');
    ring.className = 'chain-ring';
    ring.style.animationDelay = (i * 0.05) + 's';
    chain.appendChild(ring);
  }

  // Arriving block
  const toBlock = document.createElement('div');
  toBlock.className = 'chain-block arriving';
  toBlock.innerHTML = `
    <div class="block-hash">${fakeHash()}</div>
    <div class="block-label">${sectionNames[toId] || toId}</div>
    <div class="block-num">Block #${toIdx}</div>
    <div class="nonce-ticker"></div>
  `;

  if(direction === 'forward'){
    container.appendChild(fromBlock);
    container.appendChild(chain);
    container.appendChild(toBlock);
  } else {
    container.appendChild(toBlock);
    container.appendChild(chain);
    container.appendChild(fromBlock);
  }

  overlay.appendChild(container);
  document.body.appendChild(overlay);

  return { overlay, container, toBlock };
}

// Nonce ticker animation in the arriving block
function animateNonce(block, duration){
  const ticker = block.querySelector('.nonce-ticker');
  if(!ticker) return;
  const start = Date.now();
  const iv = setInterval(()=>{
    const elapsed = Date.now() - start;
    if(elapsed >= duration){ clearInterval(iv); ticker.textContent = 'VALID \u2713'; ticker.style.color = '#4ade80'; return; }
    ticker.textContent = 'nonce: ' + Math.floor(Math.random() * 999999).toString().padStart(6,'0');
  }, 50);
}

// Sidebar note: a takeaway for learners, or the lesson plan for teachers
const TEACHER_KEY = 'abc_teacher_v1';
let teacherMode = false;
try { teacherMode = localStorage.getItem(TEACHER_KEY) === '1'; } catch(e){}
function renderNote(id){
  const note = document.getElementById('teachingNote');
  if(!note) return;
  const teaching = teacherMode && teachingNotes[id];
  note.innerHTML = teaching ? teachingNotes[id].replace(/\n/g, '<br>') : (keyTakeaways[id] || '');
  document.getElementById('noteHeading').textContent = teaching ? 'TEACHER NOTES' : 'KEY TAKEAWAY';
  const btn = document.getElementById('teacherToggle');
  btn.setAttribute('aria-pressed', String(teacherMode));
  btn.textContent = teacherMode ? 'Hide teacher notes' : 'Teaching this? Show teacher notes';
}
document.getElementById('teacherToggle').addEventListener('click', function(){
  teacherMode = !teacherMode;
  try { localStorage.setItem(TEACHER_KEY, teacherMode ? '1' : '0'); } catch(e){}
  renderNote(currentSection);
});

let chainOverlay = null;
function playChainTransition(fromId, toId, direction){
  if(chainOverlay) chainOverlay.remove(); // a newer navigation replaces the old animation
  const { overlay, container, toBlock } = createChainOverlay(fromId, toId, direction);
  chainOverlay = overlay;
  animateNonce(toBlock, 250);
  const [start, inn, out] = direction === 'forward' ? ['', 'slide-in', 'slide-out'] : ['reverse-start', 'reverse-in', 'reverse-out'];
  container.className = 'chain-link-container ' + start;
  void container.offsetWidth; // commit the start position so the slide animates
  container.className = 'chain-link-container ' + inn;
  setTimeout(() => { container.className = 'chain-link-container ' + out; overlay.style.opacity = '0'; }, 320);
  setTimeout(() => { overlay.remove(); if(chainOverlay === overlay) chainOverlay = null; }, 600);
}

function showSection(id){
  const prevSection = currentSection;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isInitial = (prevSection === id);

  // Determine direction
  const prevIdx = sectionOrder.indexOf(prevSection);
  const nextIdx = sectionOrder.indexOf(id);
  const direction = nextIdx >= prevIdx ? 'forward' : 'backward';

  // Update nav highlights immediately
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const nav = document.getElementById('nav-' + id);
  if(nav) nav.classList.add('active');

  // Update teaching note
  renderNote(id);

  // Update did you know
  didYouKnowIndex = (didYouKnowIndex + 1) % didYouKnow.length;
  const dyk = document.getElementById('didYouKnow');
  if(dyk) dyk.textContent = didYouKnow[didYouKnowIndex];

  // Update persistent progress
  abcVisited.add(id);
  abcLastSection = id;
  updateProgressUI();
  saveProgress();

  // Deep link: keep URL hash in sync (replace on initial/back-forward, push otherwise)
  if(location.hash !== '#' + id){
    if(abcRoutingInitial){ history.replaceState(null, '', '#' + id); }
    else { history.pushState(null, '', '#' + id); }
  }
  abcRoutingInitial = false;

  // Update mobile bottom nav
  const total = sectionOrder.length;
  const lbl = document.getElementById('mobile-section-label');
  if(lbl) lbl.textContent = sectionNames[id] || id;
  const prevBtn = document.getElementById('mob-prev-btn');
  const nextBtn = document.getElementById('mob-next-btn');
  if(prevBtn) prevBtn.disabled = (nextIdx === 0);
  if(nextBtn) nextBtn.disabled = (nextIdx === total - 1);

  // Close drawer on mobile
  closeDrawer();

  // Swap the lesson straight away. The chain animation plays over the top and
  // never blocks input, so fast clicks and the Back button always land.
  const motion = ['block-enter-forward', 'block-enter-backward'];
  document.querySelectorAll('.section-content').forEach(el => el.classList.remove('active', ...motion));
  const newSec = document.getElementById('sec-' + id);
  if(newSec) newSec.classList.add('active');
  currentSection = id;
  window.scrollTo({top: 0, behavior: 'instant'});
  if(isInitial || reducedMotion) return;

  if(newSec) newSec.classList.add(direction === 'forward' ? motion[0] : motion[1]);
  playChainTransition(prevSection, id, direction);

  // Celebration effect for final section
  if(id === 'perspective'){
    setTimeout(()=>{
      for(let i = 0; i < 20; i++) setTimeout(() => spawnCoin(), i * 80);
      const star = document.getElementById('perspectiveCelebration');
      if(star){ star.style.transition = 'transform .6s'; star.style.transform = 'scale(1.3)'; setTimeout(()=>{ star.style.transform = 'scale(1)'; }, 600); }
    }, 1200);
  }
}

// Event delegation for nav items
document.getElementById('left-sidebar').addEventListener('click', function(e){
  const btn = e.target.closest('.nav-item');
  if(btn && btn.dataset.section) {
    showSection(btn.dataset.section);
  }
});

// Event delegation for section bridge buttons
document.getElementById('main-content').addEventListener('click', function(e){

  // Section bridge buttons (e.g. "Continue to Wallets →")
  const sectionBtn = e.target.closest('[data-section]');
  if(sectionBtn && sectionBtn.dataset.section) { showSection(sectionBtn.dataset.section); return; }

  // Wallet generator
  if(e.target.id === 'generateWalletBtn') generateWallet();

  // Generate demo address
  if(e.target.id === 'generateAddrBtn'){
    var hex = '0123456789abcdef';
    var qr = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
    var addr = 'bc1q';
    for(var gi = 0; gi < 38; gi++) addr += qr[Math.floor(Math.random() * qr.length)];
  if(window.demoBech32Address) addr = window.demoBech32Address(); // valid checksum, so the Sending practice accepts it
    var el = document.getElementById('sendAddr');
    if(el){ el.value = addr; el.style.borderColor = 'var(--orange)'; setTimeout(function(){ el.style.borderColor = 'var(--glass-border)'; }, 1000); }
  }

  // Demo send
  if(e.target.id === 'demoSendBtn') demoSend();

  // Copy the mining embed snippet
  if(e.target.id === 'embedCopyBtn'){
    const box = document.getElementById('embedCode');
    const done = function(ok){ e.target.textContent = ok ? 'Copied' : 'Select the code and copy it'; if(!ok) box.select(); setTimeout(function(){ e.target.textContent = 'Copy code'; }, 2500); };
    if(navigator.clipboard) navigator.clipboard.writeText(box.value).then(function(){ done(true); }, function(){ done(false); });
    else done(false);
  }
});

// ═══════════════════════════════════════
//   SITE SEARCH
// ═══════════════════════════════════════
const searchIndex = [
  {s:'money',c:'I. The Problem with Money',k:'what is money history barter shells salt gold coins properties sound money scarcity durability divisibility portability'},
  {s:'inflation',c:'I. The Problem with Money',k:'inflation cpi money printing m2 supply purchasing power prices rising fed federal reserve groceries expensive cost of living'},
  {s:'faithcredit',c:'I. The Problem with Money',k:'national debt deficit treasury bonds dollar backed government 40 trillion interest spending both parties republican democrat bipartisan presidents red blue who added more debt by president reagan obama trump biden'},
  {s:'year1971',c:'I. The Problem with Money',k:'1971 nixon gold standard gold window wtf happened wages stagnant productivity gap obesity suicide wealth gap inequality two incomes housing unaffordable college tuition healthcare costs society real wages cantillon effect boomers millennials cant afford house'},
  {s:'deflation',c:'I. The Problem with Money',k:'deflation falling prices technology savings cheaper saver ai artificial intelligence productivity dividend money printing m2 cpi 2% target why not zero stolen purchasing power'},
  {s:'fiatgraveyard',c:'I. The Problem with Money',k:'fiat currency collapse hyperinflation weimar zimbabwe venezuela argentina failed currencies history paper money'},
  {s:'pizza',c:'II. The Origin Story',k:'pizza day laszlo 10000 btc first purchase real transaction may 22'},
  {s:'digimoney',c:'II. The Origin Story',k:'digicash hashcash bmoney bit gold rpow ecash before bitcoin predecessors attempts cypherpunk'},
  {s:'satoshi',c:'II. The Origin Story',k:'satoshi nakamoto creator founder who made invented bitcoin identity anonymous disappeared vanished mystery'},
  {s:'whitepaper',c:'II. The Origin Story',k:'whitepaper white paper 2008 nine pages peer to peer electronic cash read original'},
  {s:'altcoins',c:'III. Bitcoin vs The World',k:'altcoins ethereum eth xrp ripple solana cardano dogecoin tether crypto other coins difference compare zcash counterfeit infinite supply bug orchard shielded privacy coin'},
  {s:'powvpos',c:'III. Bitcoin vs The World',k:'proof of work stake pow pos mining staking consensus mechanism energy validators'},
  {s:'myths',c:'III. Bitcoin vs The World',k:'myths criminal crime energy waste boil oceans volatile ban government illegal intrinsic value yield debunked lies fud'},
  {s:'tulips',c:'III. Bitcoin vs The World',k:'tulip mania bubble 1637 dutch speculation crash ponzi scheme'},
  {s:'quantum',c:'III. Bitcoin vs The World',k:'quantum computer break crack cryptography qubits threat future ibm google'},
  {s:'caseagainst',c:'III. Bitcoin vs The World',k:'case against bitcoin criticism skeptic steelman risks downsides volatility drawdown lost coins energy consumption concentration whales government ban 6102 no intrinsic value belief honest cons drawbacks why not buy'},
  {s:'goldvsbtc',c:'III. Bitcoin vs The World',k:'gold digital gold comparison precious metal 6102 confiscation ratio ounce store of value'},
  {s:'adoption',c:'III. Bitcoin vs The World',k:'adoption el salvador etf blackrock institutions countries companies legal tender wall street'},
  {s:'wallets',c:'IV. Getting Started',k:'wallet hardware software ledger trezor cold storage hot custody store keep safe keys'},
  {s:'exchanges',c:'IV. Getting Started',k:'buy bitcoin exchange coinbase kraken cash app kyc how to purchase get dca dollar cost averaging invest'},
  {s:'firstbitcoin',c:'IV. Getting Started',k:'first bitcoin ten dollars start small beginner buy first time which wallet choose decision practice withdrawal training'},
  {s:'sending',c:'IV. Getting Started',k:'send transfer fees mempool transaction confirm receive payment address'},
  {s:'security',c:'IV. Getting Started',k:'security multisig seed phrase backup protect safe scams phishing hacked stolen lost'},
  {s:'scamdrill',c:'IV. Getting Started',k:'scam drill phishing fraud fake support seed phrase request giveaway doubler romance pig butchering clipboard malware red flags protect stolen'},
  {s:'keys',c:'V. Keys & Payments',k:'keys addresses derive hd wallet address formats bc1'},
  {s:'privatekeys',c:'V. Keys & Payments',k:'private key secret 256 bit seed phrase 12 words 24 words backup'},
  {s:'publickeys',c:'V. Keys & Payments',k:'public key elliptic curve secp256k1 derive'},
  {s:'transactions',c:'V. Keys & Payments',k:'transaction inputs outputs signed irreversible anatomy'},
  {s:'outputs',c:'V. Keys & Payments',k:'utxo unspent output balance change coins'},
  {s:'locks',c:'V. Keys & Payments',k:'locking script p2pkh p2sh taproot spending conditions smart'},
  {s:'signatures',c:'V. Keys & Payments',k:'signature ecdsa schnorr sign verify ownership prove'},
  {s:'network',c:'VI. How Bitcoin Works',k:'network nodes peer to peer p2p decentralized uptime servers internet'},
  {s:'node',c:'VI. How Bitcoin Works',k:'run node raspberry pi validate full node verify trustless'},
  {s:'mining',c:'VI. How Bitcoin Works',k:'mining miners hash rate block reward halving asic energy electricity 21 million mined'},
  {s:'blockchain',c:'VI. How Bitcoin Works',k:'blockchain ledger blocks chain immutable history record technology'},
  {s:'blocks',c:'VI. How Bitcoin Works',k:'block header merkle root coinbase transaction size weight'},
  {s:'difficulty',c:'VI. How Bitcoin Works',k:'difficulty adjustment 2016 blocks ten minutes self regulating target'},
  {s:'attackvectors',c:'VI. How Bitcoin Works',k:'attack 51 percent hack hacked double spend sybil eclipse security breaking destroy kill'},
  {s:'signetlab',c:'VI. How Bitcoin Works',k:'lab signet real bitcoin practice testnet test network faucet hands on try broadcast real transaction send receive wallet generate key practice safely'},
  {s:'consensus',c:'VI. How Bitcoin Works',k:'consensus upgrades bip soft fork segwit taproot blocksize war governance rules change vote'},
  {s:'lightning',c:'VI. How Bitcoin Works',k:'lightning network layer 2 instant payments fast cheap channels coffee remittance'},
  {s:'toolate',c:'VII. The Future',k:'too late buy now price prediction market cap early s curve adoption invest worth millionaire'},
  {s:'perspective',c:'VII. The Future',k:'future savings perspective deflation standard jeff booth world'},
  {s:'finalexam',c:'VII. The Future',k:'final exam test quiz certificate diploma prove knowledge pass score graduate completion'},
  {s:'lore',c:'VII. The Future',k:'lore hodl fun facts trivia stories milestones lost coins landfill hal finney faucet casascius'},
  {s:'bibliography',c:'VII. The Future',k:'sources books learn more bibliography references go deeper bitcoin standard saylor reading'}
];
const questionBank = [
  {q:'What is Bitcoin, really?', s:'money'},
  {q:'What are the real risks of Bitcoin?', s:'caseagainst'},
  {q:'Why might Bitcoin fail?', s:'caseagainst'},
  {q:'Is it too late to buy Bitcoin?', s:'toolate'},
  {q:'Who created Bitcoin?', s:'satoshi'},
  {q:'How do I buy Bitcoin safely?', s:'exchanges'},
  {q:'Why does my money buy less every year?', s:'inflation'},
  {q:"Why can't one income support a family anymore?", s:'year1971'},
  {q:'What happened in 1971?', s:'year1971'},
  {q:"Doesn't Bitcoin waste energy?", s:'myths'},
  {q:'How does mining actually work?', s:'mining'},
  {q:'Can I try Bitcoin without risking money?', s:'signetlab'},
  {q:'Is Bitcoin just digital gold?', s:'goldvsbtc'},
  {q:'Where should I store my Bitcoin?', s:'wallets'},
  {q:'How do I avoid Bitcoin scams?', s:'scamdrill'},
  {q:'How do I actually get started?', s:'firstbitcoin'},
  {q:'Is Bitcoin a bubble like tulip mania?', s:'tulips'},
  {q:'Can the government ban Bitcoin?', s:'myths'},
  {q:'Can quantum computers break Bitcoin?', s:'quantum'},
  {q:'What makes Bitcoin different from other crypto?', s:'altcoins'},
  {q:'How can Bitcoin payments be instant?', s:'lightning'},
  {q:'What is the blockchain?', s:'blockchain'},
  {q:'What happens when all 21 million are mined?', s:'mining'},
  {q:'How do I send Bitcoin to someone?', s:'sending'},
  {q:'What is a private key?', s:'privatekeys'}
];
let searchSel = -1;

function searchCourse(qRaw){
  const tokens = qRaw.trim().toLowerCase().split(/\s+/).filter(w => w.length > 1);
  if(!tokens.length) return [];
  const results = [];
  searchIndex.forEach(e => {
    const title = (sectionNames[e.s] || e.s).toLowerCase();
    let score = 0;
    tokens.forEach(t => {
      if(title.startsWith(t)) score += 30;
      else if(title.includes(t)) score += 20;
      if(e.k.includes(t)) score += 10;
    });
    if(score > 0) results.push({title: sectionNames[e.s], meta: e.c, s: e.s, score});
  });
  questionBank.forEach(e => {
    const ql = e.q.toLowerCase();
    let score = 0;
    tokens.forEach(t => { if(ql.includes(t)) score += 15; });
    if(score > 0) results.push({title: e.q, meta: 'Question → ' + (sectionNames[e.s] || e.s), s: e.s, score: score + 2});
  });
  results.sort((a,b) => b.score - a.score);
  return results.slice(0, 8);
}

function renderSearchResults(q){
  const box = document.getElementById('searchResults');
  searchSel = -1;
  let items, label;
  if(!q.trim()){
    items = questionBank.slice(0, 8).map(e => ({title: e.q, meta: 'Popular topic → ' + (sectionNames[e.s] || e.s), s: e.s}));
    label = 'Popular topics';
  } else {
    items = searchCourse(q);
    label = 'Results';
  }
  if(!items.length){
    box.innerHTML = '<div class="search-empty">No matches. Try "mining", "wallets", or "inflation".<br/>Or start at the beginning: <button class="search-result" style="display:inline-block;width:auto;padding:4px 10px;margin-top:6px;color:var(--orange);" onclick="searchGo(\'money\')">The Nature of Money &rarr;</button></div>';
    return;
  }
  box.innerHTML = '<div class="search-label">' + label + '</div>' + items.map(r =>
    '<button class="search-result" data-s="' + r.s + '" onclick="searchGo(\'' + r.s + '\')"><div class="sr-title">' + r.title + '</div><div class="sr-meta">' + r.meta + '</div></button>'
  ).join('');
}

function openSearch(){
  document.getElementById('searchOverlay').classList.add('open');
  const inp = document.getElementById('searchInput');
  inp.value = '';
  renderSearchResults('');
  setTimeout(() => inp.focus(), 50);
}
function closeSearch(){
  document.getElementById('searchOverlay').classList.remove('open');
}
function searchGo(slug){
  closeSearch();
  showSection(slug);
}

(function(){
  const inp = document.getElementById('searchInput');
  const overlay = document.getElementById('searchOverlay');
  inp.addEventListener('input', () => renderSearchResults(inp.value));
  inp.addEventListener('keydown', (e) => {
    const items = document.querySelectorAll('#searchResults .search-result[data-s]');
    if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
      e.preventDefault();
      if(!items.length) return;
      searchSel = e.key === 'ArrowDown' ? (searchSel + 1) % items.length : (searchSel - 1 + items.length) % items.length;
      items.forEach((el, i) => el.classList.toggle('sel', i === searchSel));
      items[searchSel].scrollIntoView({block: 'nearest'});
    } else if(e.key === 'Enter'){
      e.preventDefault();
      const target = items[searchSel >= 0 ? searchSel : 0];
      if(target) searchGo(target.dataset.s);
    } else if(e.key === 'Escape'){
      closeSearch();
    }
    e.stopPropagation();
  });
  overlay.addEventListener('click', (e) => { if(e.target === overlay) closeSearch(); });
  document.addEventListener('keydown', (e) => {
    const typing = document.activeElement && ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName);
    if((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')){
      e.preventDefault();
      openSearch();
    }
  });
})();

// ═══════════════════════════════════════
//   HERO SYMBOL MORPH (evolution of money)
// ═══════════════════════════════════════
(function(){
  // Custom line-art icons drawn to match the site's neon aesthetic (no emojis)
  function icon(paths){
    return '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var symbols = [
    // Cowrie shell: egg-shaped outline with the toothed aperture slit
    {html: icon('<path d="M60 16 C88 16 100 42 100 64 C100 90 82 104 60 104 C38 104 20 90 20 64 C20 42 32 16 60 16 Z"/><path d="M60 32 C56 42 64 50 60 60 C56 70 64 78 60 90"/><path d="M51 40 L66 38 M53 54 L67 52 M51 68 L66 66 M53 81 L67 79"/>'),
     label:'Cowrie Shells ~1200 BC'},
    // Salt: faceted crystal
    {html: icon('<path d="M60 16 L94 50 L78 104 L42 104 L26 50 Z"/><path d="M60 16 L50 50 L42 104 M60 16 L72 50 L78 104 M26 50 L50 50 M94 50 L72 50"/>'),
     label:'Salt - Roman Era'},
    // Gold: stacked ingots
    {html: icon('<path d="M12 100 L24 74 L52 74 L62 100 Z"/><path d="M58 100 L70 74 L98 74 L108 100 Z"/><path d="M35 68 L47 42 L75 42 L85 68 Z"/>'),
     label:'Gold ~600 BC'},
    // Ancient coin: beaded border with incuse square punch mark
    {html: icon('<circle cx="60" cy="60" r="46"/><circle cx="60" cy="60" r="34" stroke-dasharray="1 9"/><rect x="46" y="46" width="28" height="28" transform="rotate(45 60 60)"/>'),
     label:'Coins ~600 BC'},
    // Paper money: banknote with center seal and corner marks
    {html: icon('<rect x="10" y="34" width="100" height="52" rx="7"/><circle cx="60" cy="60" r="15"/><path d="M21 45 h7 M92 45 h7 M21 75 h7 M92 75 h7"/>'),
     label:'Paper Money ~1000 AD'},
    {html:'\u20BF', label:'Bitcoin 2009', btc:true}
  ];
  var heroEl = document.getElementById('heroSymbol');
  var labelEl = document.getElementById('heroSymbolLabel');
  if(!heroEl || !labelEl) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var idx = symbols.length - 1; // start on Bitcoin
  var LINGER_BTC = 4000;   // stay on ₿ longer
  var LINGER_OTHER = 2000; // other symbols
  var MORPH_DUR = 450;     // matches CSS transition

  function cycle(){
    // fade out current
    heroEl.classList.add('morph-out');
    heroEl.classList.remove('morph-in');
    labelEl.style.opacity = '0';

    setTimeout(function(){
      // advance to next symbol
      idx = (idx + 1) % symbols.length;
      var s = symbols[idx];
      heroEl.innerHTML = s.html;
      labelEl.textContent = s.label;

      // if Bitcoin, restore orange text color; others get slightly different hue
      if(s.btc){
        heroEl.style.color = '';
        heroEl.style.textShadow = '';
      } else {
        heroEl.style.color = 'var(--muted)';
        heroEl.style.textShadow = '0 0 40px rgba(136,136,184,0.3)';
      }

      // fade in
      heroEl.classList.remove('morph-out');
      heroEl.classList.add('morph-in');
      labelEl.style.opacity = '1';

      // schedule next
      var wait = s.btc ? LINGER_BTC : LINGER_OTHER;
      setTimeout(cycle, wait);
    }, MORPH_DUR);
  }

  // first cycle starts after initial entry animation + pause on Bitcoin
  setTimeout(cycle, 5000);
})();

// Mobile bottom nav
document.getElementById('mob-prev-btn').addEventListener('click', () => mobileNav(-1));
document.getElementById('mob-next-btn').addEventListener('click', () => mobileNav(1));

// Swipe left/right on the content area to change lessons (phones)
(function(){
  let swipeX = 0, swipeY = 0, swipeValid = false;
  const content = document.getElementById('main-content');
  if(!content) return;
  content.addEventListener('touchstart', function(e){
    swipeValid = false;
    if(e.touches.length !== 1) return;
    // Ignore swipes that start on interactive elements or scrollable widgets
    if(e.target.closest('input, button, select, textarea, a, canvas, table, [role="slider"], .demo-coin, .lab, .lv, #scamGame')) return;
    swipeX = e.touches[0].clientX;
    swipeY = e.touches[0].clientY;
    swipeValid = true;
  }, {passive: true});
  content.addEventListener('touchend', function(e){
    if(!swipeValid) return;
    swipeValid = false;
    const dx = e.changedTouches[0].clientX - swipeX;
    const dy = e.changedTouches[0].clientY - swipeY;
    // Require a decisively horizontal swipe of at least 70px
    if(Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 2) return;
    mobileNav(dx < 0 ? 1 : -1);
  }, {passive: true});
})();

function mobileNav(dir){
  const idx = sectionOrder.indexOf(currentSection);
  const next = Math.min(Math.max(idx + dir, 0), sectionOrder.length - 1);
  showSection(sectionOrder[next]);
}

// Keyboard navigation
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape'){
    closeDrawer();
    closeSearch();
    return;
  }
  if(document.getElementById('searchOverlay').classList.contains('open')) return;
  // Only navigate if no input/textarea is focused
  if(document.activeElement && ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
  // Arrow keys belong to the demo while focus is inside one
  if(document.activeElement && document.activeElement.closest && document.activeElement.closest('.lab, .lv')) return;
  const idx = sectionOrder.indexOf(currentSection);
  if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){
    e.preventDefault();
    showSection(sectionOrder[Math.min(idx+1, sectionOrder.length-1)]);
  }
  if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){
    e.preventDefault();
    showSection(sectionOrder[Math.max(idx-1, 0)]);
  }
});

// ═══════════════════════════════════════
//   DRAWER (MOBILE SIDEBAR)
// ═══════════════════════════════════════
const hamburgerBtn = document.getElementById('hamburger-btn');
const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
hamburgerBtn.addEventListener('click', toggleDrawer);
sidebarCloseBtn.addEventListener('click', closeDrawer);

function toggleDrawer(){
  const sb = document.getElementById('left-sidebar');
  if(sb.classList.contains('open')){ closeDrawer(); }
  else { openDrawer(); }
}

function openDrawer(){
  const sb  = document.getElementById('left-sidebar');
  const ov  = document.getElementById('drawer-overlay');
  const cb  = document.getElementById('sidebar-close-btn');
  sb.classList.add('open');
  ov.classList.add('open');
  hamburgerBtn.setAttribute('aria-expanded', 'true');
  if(cb){ cb.style.display='flex'; cb.style.alignItems='center'; cb.style.justifyContent='center'; }
  _scrollY = window.scrollY;
  document.body.style.top    = `-${_scrollY}px`;
  document.body.style.position = 'fixed';
  document.body.style.width    = '100%';
  document.body.style.overflowY = 'scroll';
  setTimeout(() => {
    document.addEventListener('touchstart', _outsideTap, { passive: true });
    document.addEventListener('mousedown',  _outsideTap);
  }, 50);
}

function closeDrawer(){
  const sb = document.getElementById('left-sidebar');
  const ov = document.getElementById('drawer-overlay');
  const cb = document.getElementById('sidebar-close-btn');
  sb.classList.remove('open');
  ov.classList.remove('open');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  if(cb) cb.style.display = 'none';
  document.body.style.position  = '';
  document.body.style.top       = '';
  document.body.style.width     = '';
  document.body.style.overflowY = '';
  window.scrollTo(0, _scrollY);
  document.removeEventListener('touchstart', _outsideTap);
  document.removeEventListener('mousedown',  _outsideTap);
}

function _outsideTap(e){
  const sb = document.getElementById('left-sidebar');
  if(sb && !sb.contains(e.target)){
    closeDrawer();
  }
}

// ═══════════════════════════════════════
//   SECURITY CHECKLIST (proper checkboxes)
// ═══════════════════════════════════════
const checks = [
  "Written down my seed phrase on paper (not digitally)",
  "Stored seed phrase in a fireproof location",
  "Enabled 2FA on all exchange accounts",
  "Using a hardware wallet for large amounts",
  "Never clicked links in crypto emails",
  "Using unique addresses for each transaction",
  "Told a trusted person where my backup is",
  "Verified wallet app is from official source",
  "Hardware wallet firmware is up to date",
  "Added my own dice rolls when generating a hardware wallet seed"
];
const checklist = document.getElementById('securityChecklist');
if(checklist){
  checks.forEach((c, i) => {
    const label = document.createElement('label');
    label.className = 'security-check';
    label.innerHTML = `<input type="checkbox" id="sec-check-${i}" aria-label="${c}"><span>${c}</span>`;
    checklist.appendChild(label);
  });
}

// ═══════════════════════════════════════
//   BIP39 WORD LIST (subset for demo)
// ═══════════════════════════════════════
const bip39Words = ["abandon","ability","able","about","above","absent","absorb","abstract","absurd","abuse","access","accident","account","accuse","achieve","acid","acoustic","acquire","across","action","actor","actress","actual","adapt","add","addict","address","adjust","admit","adult","advance","advice","aerobic","afford","afraid","again","agent","agree","ahead","aim","air","airport","aisle","alarm","album","alcohol","alert","alien","all","alley","allow","almost","alone","alpha","already","also","alter","always","amateur","amazing","among","amount","amused","analyst","anchor","ancient","anger","angle","angry","animal","ankle","announce","annual","another","answer","antenna","antique","anxiety","any","apart","apology","appear","apple","approve","april","arch","arctic","area","arena","argue","arm","armed","armor","army","around","arrange","arrest","arrive","arrow","art","artefact","artist","artwork","ask","aspect","assault","asset","assist","assume","asthma","athlete","atom","attack","attend","attitude","attract","auction","audit","august","aunt","author","auto","autumn","average","avocado","avoid","awake","aware","away","awesome","awful","awkward","axis","baby","balance","bamboo","banana","banner","barely","bargain","barrel","base","basic","basket","battle","beach","bean","beauty","because","become","beef","before","begin","behave","behind","believe","below","belt","bench","benefit","best","betray","better","between","beyond","bicycle","bid","bike","bind","biology","bird","birth","bitter","black","blade","blame","blanket","blast","bleak","bless","blind","blood","blossom","blouse","blue","blur","blush","board","boat","body","boil","bomb","bone","book","boost","border","boring","borrow","boss","bottom","bounce","box","boy","bracket","brain","brand","brave","breeze","brick","bridge","brief","bright","bring","brisk","broccoli","broken","bronze","broom","brother","brown","brush","bubble","buddy","budget","buffalo","build","bulb","bulk","bullet","bundle","bunker","burden","burger","burst","bus","business","busy","butter","buyer","buzz","cabbage","cabin","cable","cactus","cage","cake","call","calm","camera","camp","can","canal","cancel","candy","cannon","canvas","canyon","capable","capital","captain","carbon","card","cargo","carpet","carry","cart","case","cash","casino","castle","casual","cat","catalog","catch","category","cause","cave","cereal","certain","chair","chalk","champion","change","chaos","chapter","charge","chase","chat","cheap","check","cheese","chef","cherry","chest","chicken","chief","child","chimney","choice","choose","chronic","chuckle","chunk","cigar","cinnamon","circle","citizen","city","civil","claim","clap","clarify","claw","clay","clean","clerk","clever","click","client","cliff","climb","clinic","clip","clock","clog","close","cloth","cloud","clown","club","clump","cluster","clutch","coach","coast","coconut","code","coffee","coil","coin","collect","color","column","combine","come","comfort","comic","common","company","concert","conduct","confirm","congress","connect","consider","control","convince","cook","cool","copper","copy","coral","core","corn","correct","cost","cotton","couch","country","couple","course","cousin","cover","coyote","crack","cradle","craft","cram","crane","crash","crazy","cream","credit","creek","crew","cricket","crime","crisp","critic","cross","crouch","crowd","crucial","cruel","cruise","crumble","crunch","crush","cry","crystal","cube","culture","cup","cupboard","curious","current","curtain","curve","cushion","custom","cute","cycle","dad","damage","damp","dance","danger","daring","dash","daughter","dawn","day","deal","debate","debris","decade","december","decide","decline","decorate","decrease","deer","defense","define","defy","degree","delay","deliver","demand","demise","denial","dentist","deny","depart","depend","deposit","depth","deputy","derive","describe","desert","design","desk","despair","destroy","detail","detect","develop","device","devote","diagram","dial","diamond","diary","dice","diesel","diet","differ","digital","dignity","dilemma","dinner","dinosaur","direct","dirt","disagree","discover","disease","dish","dismiss","display","distance","divert","divide","divorce","dizzy","doctor","document","dog","doll","dolphin","domain","donate","donkey","donor","door","dose","double","dove","draft","dragon","drama","drastic","draw","dream","dress","drift","drill","drink","drip","drive","drop","drum","dry","duck","dumb","dune","during","dust","dutch","duty","dwarf","dynamic","eager","eagle","early","earn","earth","easily","east","easy","echo","ecology","economy","edge","edit","educate","effort","egg","eight","either","elbow","elder","electric","elegant","element","elephant","elevator","elite","else","embark","embody","embrace","emerge","emotion","employ","empower","empty","enable","enforce","engage","engine","enhance","enjoy","enlist","enough","enrich","enroll","ensure","enter","entire","entry","envelope","episode","equal","equip","era","erase","erode","error","erupt","escape","essay","essence","estate","eternal","ethics","evidence","evil","evolve","exact","example","excess","exchange","excite","exclude","exercise","exhaust","exhibit","exile","exist","exit","exotic","expand","expire","explain","expose","express","extend","extra","eye","fable","fabric","face","faculty","fade","faint","faith","fall","fame","family","famous","fan","fancy","fantasy","farm","fashion","fat","fatal","father","fatigue","fault","favorite","feature","federal","fee","feel","female","fence","festival","fetch","fever","few","fiber","fiction","field","figure","file","film","filter","final","find","finger","finish","fire","firm","fiscal","fish","fitness","fix","flag","flame","flash","flat","flavor","flee","flight","flip","float","flock","floor","flower","fluid","flush","fly","foam","focus","fog","foil","fold","follow","food","foot","force","forest","forget","fork","fortune","forum","forward","fossil","foster","found","fox","fragile","frame","frequent","fresh","friend","fringe","frog","front","frost","frozen","fruit","fuel","fun","funny","furnace","fury","future","gadget","gain","galaxy","gallery","game","gap","garage","garbage","garden","garlic","garment","gas","gasp","gate","gather","gauge","gaze","general","genius","genre","gentle","genuine","gesture","ghost","giant","gift","giggle","ginger","giraffe","girl","give","glad","glance","glare","glass","glide","glimpse","globe","gloom","glory","glove","glow","glue","goat","goddess","gold","good","goose","gorilla","gospel","gossip","govern","gown","grab","grace","grain","grant","grape","grass","gravity","great","green","grid","grief","grit","grocery","group","grow","grunt","guard","guess","guide","guilt","guitar","gun","gym","habit","half","hammer","hamster","hand","happy","harbor","hard","harsh","harvest","hat","have","hawk","hazard","head","health","heart","heavy","hedgehog","height","hello","helmet","help","hen","hero","hip","hire","history","hobby","hockey","hold","hole","holiday","hollow","home","honey","hood","hope","horn","horror","horse","hospital","host","hotel","hour","hover","hub","huge","human","humble","humor","hundred","hungry","hunt","hurdle","hurry","husband","hybrid","ice","icon","idea","identify","idle","ignore","ill","illegal","illness","image","imitate","immense","immune","impact","impose","improve","impulse","inch","include","income","increase","index","indicate","indoor","industry","infant","inflict","inform","initial","inject","inmate","inner","innocent","input","inquiry","insane","insect","inside","inspire","install","intact","interest","into","invest","invite","involve","iron","island","isolate","issue","item","ivory","jacket","jaguar","jar","jazz","jealous","jeans","jelly","jewel","job","join","joke","journey","joy","judge","juice","jump","jungle","junior","junk","just","kangaroo","keen","keep","ketchup","key","kick","kid","kidney","kind","kingdom","kiss","kit","kitchen","kite","kitten","kiwi","knee","knife","knock","know","lab","label","labor","ladder","lady","lake","lamp","language","laptop","large","later","latin","laugh","laundry","lava","law","lawn","lawsuit","layer","lazy","leader","leaf","learn","leave","lecture","left","leg","legal","legend","leisure","lemon","lend","length","lens","leopard","lesson","letter","level","liberty","library","license","life","lift","light","like","limb","limit","link","lion","liquid","list","little","live","lizard","load","loan","lobster","local","lock","logic","lonely","long","loop","lottery","loud","lounge","love","loyal","lucky","luggage","lumber","lunar","lunch","luxury","lyrics","machine","mad","magic","magnet","maid","mail","main","major","make","mammal","man","manage","mandate","mango","mansion","manual","maple","marble","march","margin","marine","market","marriage","mask","mass","master","match","material","math","matrix","matter","maximum","maze","meadow","mean","measure","meat","mechanic","medal","media","melody","melt","member","memory","mention","menu","mercy","merge","merit","merry","mesh","message","metal","method","middle","midnight","milk","million","mimic","mind","minimum","minor","minute","miracle","mirror","misery","miss","mistake","mix","mixed","mixture","mobile","model","modify","mom","moment","monitor","monkey","monster","month","moon","moral","more","morning","mosquito","mother","motion","motor","mountain","mouse","move","movie","much","muffin","mule","multiply","muscle","museum","mushroom","music","must","mutual","myself","mystery","myth","naive","name","napkin","narrow","nasty","nation","nature","near","neck","need","negative","neglect","neither","nephew","nerve","nest","net","network","neutral","never","news","next","nice","night","noble","noise","nominee","noodle","normal","north","nose","notable","nothing","novel","now","nuclear","number","nurse","nut","oak","obey","object","oblige","obscure","observe","obtain","obvious","occur","ocean","october","odor","off","offer","office","often","oil","okay","old","olive","olympic","omit","once","one","onion","online","only","open","opera","opinion","oppose","option","orange","orbit","orchard","order","ordinary","organ","orient","original","orphan","ostrich","other","outdoor","outer","output","outside","oval","oven","over","own","owner","oxygen","oyster","ozone","pact","paddle","page","pair","palace","palm","panda","panel","panic","panther","paper","parade","parent","park","parrot","party","pass","patch","path","patient","patrol","pattern","pause","pave","payment","peace","peanut","pear","peasant","pelican","pen","penalty","pencil","people","pepper","perfect","permit","person","pet","phone","photo","phrase","physical","piano","picnic","picture","piece","pig","pigeon","pill","pilot","pink","pioneer","pipe","pistol","pitch","pizza","place","planet","plastic","plate","play","please","pledge","pluck","plug","plunge","poem","poet","point","polar","pole","police","pond","pony","pool","popular","pork","position","possible","post","potato","pottery","poverty","powder","power","practice","praise","predict","prefer","prepare","present","pretty","prevent","price","pride","primary","print","priority","prison","private","prize","problem","process","produce","profit","program","project","promote","proof","property","prosper","protect","proud","provide","public","pudding","pull","pulp","pulse","pumpkin","punch","pupil","puppy","purchase","purity","purpose","purse","push","put","puzzle","pyramid","quality","quantum","quarter","question","quick","quit","quiz","quote","rabbit","raccoon","race","rack","radar","radio","rage","rail","rain","raise","rally","ramp","ranch","random","range","rapid","rare","rate","rather","raven","raw","razor","ready","real","reason","rebel","rebuild","recall","receive","recipe","record","recycle","reduce","reflect","reform","region","regret","regular","reject","relax","release","relief","rely","remain","remember","remind","remove","render","renew","rent","reopen","repair","repeat","replace","report","require","rescue","resemble","resist","resource","response","result","retire","retreat","return","reunion","reveal","review","reward","rhythm","rib","ribbon","rice","rich","ride","ridge","rifle","right","rigid","ring","riot","ripple","risk","ritual","rival","river","road","roast","robot","robust","rocket","romance","roof","rookie","room","rose","rotate","rough","round","route","royal","rubber","rude","rug","rule","run","runway","rural","sad","saddle","sadness","safe","sail","salad","salmon","salon","salt","salute","same","sand","satisfy","satoshi","sauce","sausage","save","say","scale","scan","scare","scatter","scene","scheme","school","science","scissors","scorpion","scout","scrap","screen","script","scrub","sea","search","season","seat","second","secret","section","security","seed","seek","segment","select","sell","seminar","senior","sense","sentence","series","service","session","settle","setup","seven","shadow","shaft","shallow","share","shed","shell","sheriff","shield","shift","shine","ship","shiver","shock","shoe","shoot","shop","short","shoulder","shove","shrimp","shrug","shuffle","shy","sibling","sick","side","siege","sight","sign","silent","silk","silly","silver","similar","simple","since","sing","siren","sister","situate","six","size","skate","sketch","ski","skill","skin","skirt","skull","slab","slam","sleep","slender","slice","slide","slight","slim","slogan","slot","slow","slush","small","smart","smile","smoke","smooth","snack","snake","snap","sniff","snow","soap","soccer","social","sock","soda","soft","solar","soldier","solid","solution","solve","someone","song","soon","sorry","sort","soul","sound","soup","source","south","space","spare","spatial","spawn","speak","special","speed","spell","spend","sphere","spice","spider","spike","spin","spirit","split","sponsor","spoon","sport","spot","spray","spread","spring","spy","square","squeeze","squirrel","stable","stadium","staff","stage","stairs","stamp","stand","start","state","stay","steak","steel","stem","step","stereo","stick","still","sting","stock","stomach","stone","stool","story","stove","strategy","street","strike","strong","struggle","student","stuff","stumble","style","subject","submit","subway","success","such","sudden","suffer","sugar","suggest","suit","summer","sun","sunny","sunset","super","supply","supreme","sure","surface","surge","surprise","surround","survey","suspect","sustain","swallow","swamp","swap","swarm","swear","sweet","swim","swing","switch","symbol","symptom","syrup","system","table","tackle","tag","tail","talent","talk","tank","tape","target","task","taste","tattoo","taxi","teach","team","tell","ten","tenant","tennis","tent","term","test","text","thank","that","theme","then","theory","there","they","thing","this","thought","three","thrive","throw","thumb","thunder","ticket","tide","tiger","tilt","timber","time","tiny","tip","tired","tissue","title","toast","tobacco","today","toddler","toe","together","toilet","token","tomato","tomorrow","tone","tongue","tonight","tool","tooth","top","topic","topple","torch","tornado","tortoise","toss","total","tourist","toward","tower","town","toy","track","trade","traffic","tragic","train","transfer","trap","trash","travel","tray","treat","tree","trend","trial","tribe","trick","trigger","trim","trip","trophy","trouble","truck","true","truly","trumpet","trust","truth","try","tube","tuna","tunnel","turkey","turn","turtle","twelve","twenty","twice","twin","twist","two","type","typical","ugly","umbrella","unable","unaware","uncle","uncover","under","undo","unfair","unfold","unhappy","uniform","union","unique","unit","universe","unknown","unlock","until","unusual","unveil","update","upgrade","uphold","upon","upper","upset","urban","usage","use","used","useful","useless","usual","utility","vacant","vacuum","vague","valid","valley","valve","van","vanish","vapor","various","vast","vault","vehicle","velvet","vendor","venture","venue","verb","verify","version","very","vessel","veteran","viable","vibrant","vicious","victory","video","view","village","vintage","violin","virtual","virus","visa","visit","visual","vital","vivid","vocal","voice","void","volcano","volume","vote","voyage","wage","wagon","wait","walk","wall","walnut","want","warfare","warm","warrior","wash","wasp","waste","water","wave","way","wealth","weapon","wear","weasel","weather","web","wedding","weekend","weird","welcome","well","west","wet","whale","what","wheat","wheel","when","where","whip","whisper","wide","width","wife","wild","will","win","window","wine","wing","wink","winner","winter","wire","wisdom","wise","wish","witness","wolf","woman","wonder","wood","wool","word","work","world","worry","worth","wrap","wreck","wrestle","wrist","write","wrong","yard","year","yellow","you","young","youth","zebra","zero","zone","zoo"];

// ═══════════════════════════════════════
//   WALLET GENERATOR
// ═══════════════════════════════════════
function generateWallet(){
  const words = [];
  for(let i = 0; i < 12; i++){
    words.push(bip39Words[Math.floor(Math.random() * bip39Words.length)]);
  }
  const seedEl = document.getElementById('seedWords');
  seedEl.innerHTML = '';
  words.forEach((w, i) => {
    const span = document.createElement('span');
    span.className = 'seed-word';
    span.innerHTML = `<span style="color:var(--muted);font-size:13px;">${i+1}. </span>${w}`;
    seedEl.appendChild(span);
  });
  const chars = '023456789acdefghjklmnpqrstuvwxyz';
  let addr = 'bc1q';
  for(let i = 0; i < 38; i++) addr += chars[Math.floor(Math.random() * chars.length)];
  if(window.demoBech32Address) addr = window.demoBech32Address(); // valid checksum, so the Sending practice accepts it
  document.getElementById('walletAddress').textContent = addr;
  document.getElementById('walletOutput').classList.remove('hidden');
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(let i = 0; i < 8; i++) setTimeout(() => spawnCoin(), i * 120);
  }
}

function spawnCoin(x, y){
  const coin = document.createElement('div');
  coin.className = 'flying-coin';
  coin.textContent = '\u20BF';
  coin.style.left = (x || Math.random() * window.innerWidth * 0.6 + window.innerWidth * 0.2) + 'px';
  coin.style.top = (y || Math.random() * window.innerHeight * 0.5 + window.innerHeight * 0.25) + 'px';
  coin.style.color = '#f59e0b';
  coin.setAttribute('aria-hidden', 'true');
  document.body.appendChild(coin);
  setTimeout(() => coin.remove(), 1900);
}

// ═══════════════════════════════════════
//   DEMO SEND
// ═══════════════════════════════════════
function demoSend(){
  const addr = document.getElementById('sendAddr').value.trim();
  const amt = document.getElementById('sendAmt').value;
  const result = document.getElementById('sendResult');
  if(!addr || addr.length < 10){
    result.classList.remove('hidden');
    result.style.borderColor = '#f87171'; result.style.color = '#f87171';
    result.style.background = 'rgba(248,113,113,0.1)';
    result.textContent = '\u26A0\uFE0F Enter a valid Bitcoin address first!';
    return;
  }
  if(!amt || parseFloat(amt) <= 0){
    result.classList.remove('hidden');
    result.style.borderColor = '#f87171'; result.style.color = '#f87171';
    result.style.background = 'rgba(248,113,113,0.1)';
    result.textContent = '\u26A0\uFE0F Enter an amount greater than 0!';
    return;
  }
  result.classList.remove('hidden');
  result.style.borderColor = 'var(--orange)'; result.style.color = 'var(--orange)';
  result.style.background = 'var(--orange-dim)';
  result.textContent = '\uD83D\uDCE1 Broadcasting to network...';
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(let i = 0; i < 12; i++) setTimeout(() => spawnCoin(), i * 100);
  }
  setTimeout(() => {
    const txid = Array.from({length:64}, () => '0123456789abcdef'[Math.floor(Math.random()*16)]).join('');
    result.innerHTML = `\u2705 Transaction broadcast!<br><span style="font-size:13px;opacity:.7;">TXID: ${txid.substring(0,32)}...</span><br><span style="font-size:13px;">Waiting for first confirmation (~10 min)</span>`;
  }, 1800);
}

// Real SHA-256 (synchronous, pure JS) so the under-the-hood demos compute
// genuine hashes instead of displaying random hex. Verified against FIPS vectors.
function sha256Hex(str){
  const rotr = (x,n) => (x>>>n) | (x<<(32-n));
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const bytes = new TextEncoder().encode(str);
  const l = bytes.length, bitLen = l * 8;
  const padded = new Uint8Array((((l + 8) >> 6) + 1) << 6);
  padded.set(bytes); padded[l] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 4, bitLen >>> 0);
  dv.setUint32(padded.length - 8, Math.floor(bitLen / 0x100000000));
  let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  const w = new Int32Array(64);
  for(let i = 0; i < padded.length; i += 64){
    for(let t = 0; t < 16; t++) w[t] = dv.getUint32(i + t*4);
    for(let t = 16; t < 64; t++){
      const x = w[t-15], y = w[t-2];
      const s0 = rotr(x,7) ^ rotr(x,18) ^ (x >>> 3);
      const s1 = rotr(y,17) ^ rotr(y,19) ^ (y >>> 10);
      w[t] = (w[t-16] + s0 + w[t-7] + s1) | 0;
    }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,hh=h7;
    for(let t = 0; t < 64; t++){
      const S1 = rotr(e,6) ^ rotr(e,11) ^ rotr(e,25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K[t] + w[t]) | 0;
      const S0 = rotr(a,2) ^ rotr(a,13) ^ rotr(a,22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      hh=g; g=f; f=e; e=(d + t1) | 0; d=c; c=b; b=a; a=(t1 + t2) | 0;
    }
    h0=(h0+a)|0; h1=(h1+b)|0; h2=(h2+c)|0; h3=(h3+d)|0; h4=(h4+e)|0; h5=(h5+f)|0; h6=(h6+g)|0; h7=(h7+hh)|0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map(x => (x >>> 0).toString(16).padStart(8,'0')).join('');
}

// ═══════════════════════════════════════
//   QUESTIONS AND SHARED PARTS
// ═══════════════════════════════════════
// ── Questions for the final exam pool ──
const quickChecks = {
  mining: {q:'Your laptop found a winning nonce after 80,000 tries. Why can everyone else trust it instantly?', ok:'Anyone can recompute one hash and see it matches - verifying is free, only finding was expensive', wrong:['The mining pool vouches for it','Bitcoin HQ signs off on each block'], why:'Proof of work is expensive to produce but nearly free to verify. That asymmetry is the entire trick: no trust needed, just one SHA-256 computation.'},
  blockchain: {q:'You secretly edit block #1 in a 5-block chain. What do the other nodes see?', ok:'Blocks 1 through 5 all become invalid on your copy - and their copies are untouched', wrong:['Only block #1 shows as modified','Nothing, if you re-mine block #1 quickly'], why:'Each block locks in the hash of the one before it, so one edit cascades through every later block - and you only ever edited YOUR copy. Everyone else still holds the original.'},
  transactions: {q:'A transaction takes in 0.5000 BTC and sends out 0.4980. Where did the 0.0020 go?', ok:'It becomes the fee the miner collects for including the transaction', wrong:['It is destroyed forever','It returns to the sender automatically'], why:'Fees are never set explicitly - they are simply inputs minus outputs. Forget your change output and the miner keeps the difference. No refunds.'},
  outputs: {q:'Your wallet shows 0.80 BTC but a payment of exactly 0.80 fails. Why?', ok:'The fee must also come from your coins, so you can never spend the full total', wrong:['The wallet is showing a fake balance','Bitcoin requires a minimum account balance'], why:'A balance is just the sum of your coins. Spending all of it leaves nothing for the fee, so the transaction cannot be built.'},
  signatures: {q:'A signed message gets one character altered in transit. What happens at verification?', ok:'Verification fails everywhere, instantly', wrong:['It still passes if the change is small','The signer must be contacted to confirm'], why:'The signature commits to the exact hash of the message. Any change, however small, produces a different hash and the math no longer checks out.'},
  keys: {q:'Your house burns down with your hardware wallet inside. Your 12 words are memorized. Your bitcoin is...', ok:'Completely safe - the words deterministically regenerate every key and address', wrong:['Gone with the device','Recoverable only through customer support'], why:'Keys are derived from the seed the same way every time. The device was just a calculator. The words are the wallet.'},
  publickeys: {q:'Why is it safe to post your bitcoin address publicly?', ok:'Deriving the private key from an address means reversing one-way functions - practically impossible', wrong:['It is not safe - addresses must stay secret','Because the network hides your balance'], why:'An address reveals nothing usable about the private key. Going backward requires breaking SHA-256 or the elliptic curve. No computer on Earth can.'},
  privatekeys: {q:'Why does key generation demand real randomness?', ok:'Predictable randomness means guessable keys - and guessable keys have been drained in real thefts', wrong:['Randomness makes transactions confirm faster','It is only a convention - any number works'], why:'Wallets have been robbed because their randomness was weak. A key born from bad entropy can be re-created by an attacker running the same predictable process.'},
  difficulty: {q:'Half of all miners go offline overnight. What happens to Bitcoin?', ok:'Blocks slow down temporarily, then difficulty adjusts and 10-minute blocks resume', wrong:['The network halts until miners return','The remaining miners vote to change the rules'], why:'Exactly this happened when China banned mining in 2021. Blocks slowed for a few weeks, the next adjustments cut difficulty, and the network healed with zero intervention.'},
  network: {q:'Why does a merchant wait for one confirmation before handing over the goods?', ok:'An unconfirmed transaction can still lose a double-spend race - a mined block settles which version wins', wrong:['Confirmations increase the amount received','Unconfirmed transactions expire after an hour'], why:'Until a transaction is in a block, a conflicting spend of the same coin can still beat it. A confirmation means the race is over.'},
  node: {q:'A block awards its miner double the allowed reward. Who stops it?', ok:'Every node independently rejects it - the miner burned electricity for nothing', wrong:['The Bitcoin Foundation reverses it','The other miners hold a vote'], why:'Rule enforcement is not a vote or an authority. Every node checks every block against the same rules and silently drops violations.'},
  caseagainst: {q:'A friend asks how much of their savings to put into Bitcoin. Best answer?', ok:'Only what they can watch drop 70% without flinching - drawdowns like that have happened four times', wrong:['Everything - it only goes up over four-year cycles','Nothing - it is guaranteed to go to zero'], why:'Both extremes ignore the evidence. Bitcoin has recovered from four crashes above 75%, and it has also never promised it will again. Position sizing IS the risk management.'},
  locks: {q:'What actually enforces that only your key can spend your coins?', ok:'Mathematics, checked identically by every node - not any person or company', wrong:['The wallet company holds them for you','Miners decide who owns what'], why:'A coin is locked by a script. Spending requires a signature that satisfies it, and every node verifies the math independently. Ownership is enforced by computation, not custody.'}
};
// Twelve words in, one wallet out
function deriveWallet(seed){
  const priv = sha256Hex(seed.trim().replace(/\s+/g,' ').toLowerCase());
  const pub = '02' + sha256Hex(priv).substring(0, 62);
  const addrHash = sha256Hex(pub);
  const b32 = '023456789acdefghjklmnpqrstuvwxyz';
  const addr = (window.demoBech32From ? window.demoBech32From(addrHash) : 'bc1q' + Array.from(addrHash.substring(0, 38)).map(function(c){ return b32[parseInt(c, 16) % 32] || b32[0]; }).join(''));
  return {priv: priv, pub: pub, addr: addr};
}
// ── Consensus & Upgrades ──
function initUpgradeCompare(){
  const legacyParts=[{label:'Version',bytes:4,color:'#60a5fa'},{label:'Inputs',bytes:41,color:'#a78bfa'},{label:'Outputs',bytes:34,color:'#fbbf24'},{label:'Signature',bytes:107,color:'#f87171'},{label:'Locktime',bytes:4,color:'#94a3b8'}];
  const segwitParts=[{label:'Version',bytes:4,color:'#60a5fa'},{label:'Marker',bytes:2,color:'#f59e0b'},{label:'Inputs',bytes:41,color:'#a78bfa'},{label:'Outputs',bytes:31,color:'#fbbf24'},{label:'Witness',bytes:55,color:'rgba(74,222,128,0.6)'},{label:'Locktime',bytes:4,color:'#94a3b8'}];
  function renderParts(el,parts,total){
    el.innerHTML='';
    parts.forEach(p=>{const d=document.createElement('div');d.style.cssText=`width:${(p.bytes/total*100).toFixed(1)}%;min-width:4px;height:24px;background:${p.color};display:inline-block;`;d.title=`${p.label}: ${p.bytes}B`;el.appendChild(d);});
    const lbl=document.createElement('div');lbl.className='flex flex-wrap gap-1 mt-2';
    parts.forEach(p=>{const s=document.createElement('span');s.style.cssText='font-size:13px;color:var(--muted);display:flex;align-items:center;gap:3px;';s.innerHTML=`<span style="width:8px;height:8px;border-radius:2px;background:${p.color};display:inline-block;"></span>${p.label} (${p.bytes}B)`;lbl.appendChild(s);});
    el.appendChild(lbl);
  }
  renderParts(document.getElementById('legacyBlocks'),legacyParts,250);
  renderParts(document.getElementById('segwitBlocks'),segwitParts,250);
}

// ── Inflation calculator ──
function runInflSim(){
  const savings = parseFloat(document.getElementById('inflSavings')?.value) || 50000;
  const years = parseInt(document.getElementById('inflSimYears')?.value) || 10;
  document.getElementById('inflSimYearsLabel').textContent = years + ' years';
  const official = savings * Math.pow(1 - 0.03, years);
  const real = savings * Math.pow(1 - 0.10, years);
  document.getElementById('cpiOfficial').textContent = '$' + Math.round(official).toLocaleString();
  document.getElementById('cpiReal').textContent = '$' + Math.round(real).toLocaleString();
  document.getElementById('cpiOfficialLost').textContent = '$' + Math.round(savings - official).toLocaleString();
  document.getElementById('cpiRealLost').textContent = '$' + Math.round(savings - real).toLocaleString();
  document.getElementById('cpiGap').textContent = '$' + Math.round(official - real).toLocaleString();
}
const INFLATION_CALC = `<div class="glass p-4 rounded-xl">
          <div class="text-sm font-bold mb-3" style="color:var(--orange);">\uD83D\uDD0D Official CPI vs Reality</div>
          <div class="flex gap-3 mb-3">
            <div class="flex-1">
              <label for="inflSavings" class="text-xs mb-1 block" style="color:var(--muted);">Your savings ($)</label>
              <input type="number" id="inflSavings" value="50000" min="1000" class="w-full px-3 py-2 rounded-lg text-xs"
                     style="background:rgba(255,255,255,0.05);border:1px solid var(--glass-border);color:var(--text);font-family:'Space Mono',monospace;outline:none;"/>
            </div>
            <div class="flex-1">
              <label for="inflSimYears" class="text-xs mb-1 block" style="color:var(--muted);">Years</label>
              <input type="range" id="inflSimYears" min="1" max="30" value="10" class="w-full mt-2" style="accent-color:var(--orange);"/>
              <div class="text-xs text-center mt-1" id="inflSimYearsLabel" style="color:var(--orange);font-family:'Space Mono',monospace;">10 years</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3 mb-3">
            <div class="p-4 rounded-xl text-center" style="background:rgba(96,165,250,0.08);border:1px solid rgba(96,165,250,0.3);">
              <div class="text-xs mb-1" style="color:#60a5fa;">Official CPI (~3%)</div>
              <div id="cpiOfficial" style="color:#60a5fa;font-family:'Space Mono',monospace;font-size:20px;font-weight:bold;">$0</div>
              <div class="text-xs mt-1" style="color:var(--muted);">Lost: <span id="cpiOfficialLost" style="color:#60a5fa;">$0</span></div>
            </div>
            <div class="p-4 rounded-xl text-center" style="background:rgba(248,113,113,0.08);border:1px solid rgba(248,113,113,0.3);">
              <div class="text-xs mb-1" style="color:#f87171;">Real Inflation (~10%)</div>
              <div id="cpiReal" style="color:#f87171;font-family:'Space Mono',monospace;font-size:20px;font-weight:bold;">$0</div>
              <div class="text-xs mt-1" style="color:var(--muted);">Lost: <span id="cpiRealLost" style="color:#f87171;">$0</span></div>
            </div>
          </div>
          <div class="p-3 rounded-xl text-center" style="background:rgba(245,158,11,0.08);border:1px solid var(--glass-border);">
            <div class="text-xs" style="color:var(--muted);">The hidden gap - stolen by methodology tricks</div>
            <div id="cpiGap" style="color:var(--orange);font-family:'Space Mono',monospace;font-size:22px;font-weight:bold;">$0</div>
          </div>
        </div>`;

const UPGRADE_COMPARE = `
      <div class="demo-title">⚖️ What the upgrades changed</div>
      <div class="demo-subtitle">Bitcoin evolves carefully through backward-compatible soft forks. Compare how SegWit and Taproot improved transaction efficiency.</div>
      <div class="demo-step active" style="margin-bottom:0;">
        <div style="font-size:14px;font-weight:700;color:var(--orange);font-family:'Syne',sans-serif;margin-bottom:12px;">⚡ SegWit (2017): Signature Separation</div>
        <div style="display:grid;gap:10px;grid-template-columns:1fr 1fr;">
          <div class="demo-card" style="border-color:rgba(248,113,113,0.3);">
            <div style="font-size:13px;font-weight:700;color:#f87171;margin-bottom:8px;">❌ Legacy (P2PKH)</div>
            <div id="legacyBlocks" style="display:flex;flex-wrap:wrap;gap:2px;"></div>
            <div style="margin-top:10px;font-size:13px;"><div style="color:var(--muted);">Size: <span style="color:#f87171;font-weight:700;">~250 bytes</span></div><div style="color:var(--muted);">Signature in main block</div></div>
          </div>
          <div class="demo-card" style="border-color:rgba(74,222,128,0.3);">
            <div style="font-size:13px;font-weight:700;color:#4ade80;margin-bottom:8px;">✅ SegWit (P2WPKH)</div>
            <div id="segwitBlocks" style="display:flex;flex-wrap:wrap;gap:2px;"></div>
            <div style="margin-top:10px;font-size:13px;"><div style="color:var(--muted);">Size: <span style="color:#4ade80;font-weight:700;">~141 vBytes</span></div><div style="color:var(--muted);">Witness data discounted</div></div>
          </div>
        </div>
        <div class="demo-stat" style="margin-top:12px;"><div class="demo-stat-val" style="font-size:22px;">~44% cheaper fees</div><div class="demo-stat-label">SegWit transactions cost significantly less. Always use bc1q... addresses.</div></div>
      </div>
      <div class="demo-step" style="margin-top:12px;">
        <div style="font-size:14px;font-weight:700;color:#a78bfa;font-family:'Syne',sans-serif;margin-bottom:12px;">🌱 Taproot (2021): Signature Aggregation</div>
        <div style="display:grid;gap:10px;grid-template-columns:1fr 1fr;">
          <div class="demo-card" style="border-color:rgba(248,113,113,0.3);">
            <div style="font-size:13px;font-weight:700;color:#f87171;margin-bottom:6px;">❌ 3-of-5 Multisig (Pre-Taproot)</div>
            <div style="font-size:13px;color:var(--text2);line-height:1.6;">3 separate signatures on-chain. Everyone sees it is a multisig. <span style="color:#f87171;font-weight:700;">~300+ vBytes.</span></div>
          </div>
          <div class="demo-card" style="border-color:rgba(167,139,250,0.3);">
            <div style="font-size:13px;font-weight:700;color:#a78bfa;margin-bottom:6px;">✅ Taproot + Schnorr</div>
            <div style="font-size:13px;color:var(--text2);line-height:1.6;">Signatures aggregated into ONE. Looks like a normal payment. <span style="color:#a78bfa;font-weight:700;">~58 vBytes.</span> Private and cheap.</div>
          </div>
        </div>
      </div>
      <div class="demo-card" style="margin-top:12px;">
        <div style="font-size:14px;color:var(--text2);line-height:1.7;"><strong style="color:var(--orange);">Key insight:</strong> Both upgrades were soft forks, meaning backwards compatible. Old nodes still validate the chain. Bitcoin moves slowly because it has to. Four years between major upgrades, and the bar for consensus is extremely high.</div>
      </div>`;

// ── Money Printer Game ──
let printerTotal = 0, printerClicks = 0;
document.getElementById('main-content').addEventListener('click', function(e){
  if(e.target.id === 'printerBtn' || e.target.closest('#printerBtn')){
    printerClicks++;
    const amounts = [500000000000, 800000000000, 1200000000000, 1500000000000, 2000000000000, 300000000000, 600000000000, 900000000000, 4600000000000];
    printerTotal += amounts[Math.floor(Math.random() * amounts.length)];
    document.getElementById('printerTotal').textContent = '$' + (printerTotal / 1000000000000).toFixed(2) + ' TRILLION';
    document.getElementById('printerTotal').style.transform = 'scale(1.1)';
    setTimeout(() => document.getElementById('printerTotal').style.transform = 'scale(1)', 150);
    document.getElementById('printerClicks').textContent = printerClicks + ' click' + (printerClicks!==1?'s':'') + ' \u2022 ' + printerClicks + ' keystroke' + (printerClicks!==1?'s':'') + ' \u2022 0 effort';
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      for(let i=0;i<3;i++) setTimeout(()=>spawnCoin(),i*60);
    }
  }
});

// ── Fiat Graveyard Modal (Apocalypse Simulator) ──

// ── Mint Bitcoin Button ──
document.getElementById('main-content').addEventListener('click', function(e){
  if(e.target.id === 'mintBtcBtn' || e.target.closest('#mintBtcBtn')){
    const r = document.getElementById('mintBtcResult');
    r.classList.remove('hidden');
    const msgs = [
      {title:'Oops! You need:',items:['~143,000,000 TH/s of SHA-256 hashing power','A warehouse of Antminer S21 Pro ASICs (~$7,000 each)','~$35,000-$50,000 in electricity per block','Approximately 1.8 megawatts of continuous power','10 minutes of thermodynamic work competing against the entire planet']},
      {title:'Nice try! To create just ONE Bitcoin you\'d need:',items:['The equivalent electricity of powering 900 US homes for 10 minutes','~$40,000 in energy costs at current rates','Specialized chips that do nothing but calculate SHA-256 hashes','To win a global lottery against miners spending $50+ billion/year','And even then, you can\u2019t create "extra" - only mine the next scheduled block reward']},
      {title:'Sorry! Bitcoin doesn\'t work like fiat:',items:['No CEO can vote to "mint more"','No emergency meeting can change the supply','No government can pressure anyone to create extra','The code enforces 21 million. Period. Forever.','You\u2019d need to convince 60,000+ independent node operators worldwide to change their software. Good luck.']}
    ];
    const msg = msgs[Math.floor(Math.random()*msgs.length)];
    r.innerHTML = '<div style="font-family:\'Syne\',sans-serif;font-weight:800;font-size:15px;color:#f87171;margin-bottom:10px;">\u274C '+msg.title+'</div>' + msg.items.map(item => '<div style="display:flex;align-items:flex-start;gap:6px;margin-bottom:4px;"><span style="color:var(--orange);font-size:13px;flex-shrink:0;">\u26A1</span><span style="font-size:13px;color:var(--text2);line-height:1.5;">'+item+'</span></div>').join('') + '<div style="margin-top:12px;padding:10px;border-radius:8px;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);text-align:center;font-size:13px;color:var(--orange);"><strong>The Fed creates $1 trillion with a keystroke. Creating 1 Bitcoin requires more energy than a small town uses in a day.</strong> That\u2019s the difference.</div>';
  }
});

// ── Live Debt Clock ──
(function(){
  var BASE_DEBT = 40_550_000_000_000; // Treasury total public debt outstanding, early Nov 2026
  var BASE_DATE = new Date('2026-11-03').getTime();
  var GROWTH_PER_MS = 7_000_000_000 / 86_400_000; // ~$7B per day (Mar 2025 - Nov 2026 average)
  var US_CITIZENS = 342_000_000;
  var US_TAXPAYERS = 130_000_000;
  var openTime = Date.now();

  function fmtD(n){ return '$' + Math.floor(n).toLocaleString('en-US'); }

  function tick(){
    var elapsed = Date.now() - BASE_DATE;
    var debt = BASE_DEBT + (elapsed * GROWTH_PER_MS);
    var el = document.getElementById('debtClock');
    if(el) el.textContent = fmtD(debt);
    var cp = document.getElementById('debtPerCitizen');
    if(cp) cp.textContent = fmtD(debt / US_CITIZENS);
    var tp = document.getElementById('debtPerTaxpayer');
    if(tp) tp.textContent = fmtD(debt / US_TAXPAYERS);
    var sinceEl = document.getElementById('debtSinceOpen');
    if(sinceEl){
      var added = (Date.now() - openTime) * GROWTH_PER_MS;
      sinceEl.textContent = fmtD(added);
    }
    requestAnimationFrame(tick);
  }
  if(document.getElementById('debtClock')) tick();
  // Replace the dated baseline with Treasury's latest published figure when reachable
  fetch('https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&page[size]=1')
    .then(function(r){ return r.json(); })
    .then(function(d){
      var row = d && d.data && d.data[0];
      var total = row && parseFloat(row.tot_pub_debt_out_amt);
      var when = row && new Date(row.record_date + 'T21:00:00Z').getTime();
      if(!(total > 3e13) || !when) return;
      BASE_DEBT = total; BASE_DATE = when;
      var basis = document.getElementById('debtBasis');
      if(basis) basis.textContent = 'Based on $' + (total / 1e12).toFixed(2) + ' trillion, the US Treasury\'s Debt to the Penny figure for ' + row.record_date + ', growing at approximately $7 billion per day (the fiscal 2026 average).';
    }).catch(function(){ /* keep the dated baseline */ });
})();

// ── Interest vs Defense Chart ──
(function(){
  var cvs = document.getElementById('interestVsDefenseChart');
  if(!cvs) return;
  var ctx = cvs.getContext('2d');

  // Historical + projected data (billions)
  // Sources: CBO Budget Projections, Treasury Dept
  var years =   [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035];
  var interest = [223,  240,  263,  325,  375,  345,  352,  475,  659,  882,  952, 1030, 1120, 1200, 1350, 1500, 1550, 1600, 1650, 1700, 1750];
  var defense =  [596,  585,  590,  623,  676,  714,  742,  766,  805,  849,  874,  895,  915,  935,  955,  975,  995, 1015, 1035, 1055, 1075];
  var revenue =  [3250, 3270, 3320, 3330, 3460, 3420, 4050, 4900, 4440, 4920, 5000, 5150, 5300, 5450, 5600, 5750, 5900, 6050, 6200, 6350, 6500];
  var projStart = 10; // index where projections begin (2025)

  function draw(){
    var dpr = window.devicePixelRatio || 1;
    var rect = cvs.getBoundingClientRect();
    cvs.width = rect.width * dpr;
    cvs.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    var W = rect.width, H = rect.height;
    var pad = {top:20, right:20, bottom:30, left:50};
    var gW = W - pad.left - pad.right;
    var gH = H - pad.top - pad.bottom;

    ctx.clearRect(0, 0, W, H);

    // Scale
    var maxVal = Math.max(...revenue) * 1.05;
    function x(i){ return pad.left + (i / (years.length - 1)) * gW; }
    function y(v){ return pad.top + gH - (v / maxVal) * gH; }

    // Grid lines
    ctx.strokeStyle = 'rgba(245,158,11,0.08)';
    ctx.lineWidth = 0.5;
    for(var g = 0; g <= 5; g++){
      var gy = pad.top + (g / 5) * gH;
      ctx.beginPath(); ctx.moveTo(pad.left, gy); ctx.lineTo(W - pad.right, gy); ctx.stroke();
      var lbl = ((5 - g) / 5 * maxVal / 1000).toFixed(1) + 'T';
      ctx.fillStyle = '#6b7280'; ctx.font = '9px monospace'; ctx.textAlign = 'right';
      ctx.fillText('$' + lbl, pad.left - 6, gy + 3);
    }

    // Year labels
    ctx.textAlign = 'center';
    for(var yi = 0; yi < years.length; yi += 2){
      ctx.fillStyle = '#6b7280'; ctx.font = '9px monospace';
      ctx.fillText(years[yi], x(yi), H - 8);
    }

    // Projection zone
    ctx.fillStyle = 'rgba(248,113,113,0.04)';
    ctx.fillRect(x(projStart), pad.top, W - pad.right - x(projStart), gH);
    ctx.fillStyle = '#6b7280'; ctx.font = '8px monospace'; ctx.textAlign = 'left';
    ctx.fillText('PROJECTED →', x(projStart) + 4, pad.top + 12);

    function drawLine(data, color, dashProj){
      // Solid portion
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.setLineDash([]);
      ctx.beginPath();
      for(var i = 0; i <= Math.min(projStart, data.length - 1); i++){
        if(i === 0) ctx.moveTo(x(i), y(data[i])); else ctx.lineTo(x(i), y(data[i]));
      }
      ctx.stroke();
      // Dashed projection
      if(dashProj && projStart < data.length - 1){
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(x(projStart), y(data[projStart]));
        for(var j = projStart + 1; j < data.length; j++) ctx.lineTo(x(j), y(data[j]));
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // Draw lines: revenue (blue), defense (orange), interest (red)
    drawLine(revenue, '#60a5fa', true);
    drawLine(defense, '#f59e0b', true);
    drawLine(interest, '#f87171', true);

    // Crossover label
    ctx.fillStyle = '#f87171'; ctx.font = 'bold 9px monospace'; ctx.textAlign = 'center';
    ctx.fillText('INTEREST > DEFENSE', x(9) + 20, y(interest[9]) - 10);
  }

  draw();
  window.addEventListener('resize', draw);
})();

// ── Personal Inflation Calculator ──
(function(){
  const items = [
    {name:'Groceries',icon:'\uD83D\uDED2',real:8.5,cpi:2.8,note:'Shrinkflation + substitution hide real increases'},
    {name:'Rent / Housing',icon:'\uD83C\uDFE0',real:14.2,cpi:3.1,note:'CPI uses "owner equivalent rent" instead of actual prices'},
    {name:'Health Insurance',icon:'\uD83C\uDFE5',real:12.0,cpi:2.5,note:'Deductibles and copays rose while CPI stayed flat'},
    {name:'College Tuition',icon:'\uD83C\uDF93',real:7.8,cpi:2.2,note:'Financial aid masks sticker price inflation'},
    {name:'Gasoline',icon:'\u26FD',real:9.5,cpi:3.5,note:'Stripped from "core CPI" as "too volatile"'},
    {name:'Childcare',icon:'\uD83D\uDC76',real:11.0,cpi:2.7,note:'Not adequately weighted in CPI basket'},
    {name:'Electricity',icon:'\u26A1',real:6.5,cpi:2.8,note:'Regional spikes averaged away nationally'},
    {name:'Used Cars',icon:'\uD83D\uDE97',real:10.5,cpi:2.1,note:'Hedonic adjustments claim "better features" offset price'},
    {name:'Dining Out',icon:'\uD83C\uDF7D',real:7.0,cpi:3.0,note:'Portion sizes shrank; CPI doesn\u2019t measure that'},
    {name:'Internet / Phone',icon:'\uD83D\uDCF1',real:4.5,cpi:0.5,note:'Hedonically adjusted for "faster speeds"'},
    {name:'TVs / Electronics',icon:'\uD83D\uDCFA',real:-3.0,cpi:-8.0,note:'Tech deflation - screens got bigger and cheaper'},
    {name:'Clothing',icon:'\uD83D\uDC55',real:0.8,cpi:0.2,note:'Offshored to low-wage countries; quality declined'},
    {name:'Toys',icon:'\uD83E\uDDF8',real:-1.5,cpi:-4.0,note:'Mass manufacturing made toys cheaper than ever'},
    {name:'Software',icon:'\uD83D\uDCBB',real:-2.0,cpi:-5.0,note:'Free apps replaced paid software; CPI loves this'}
  ];
  const container = document.getElementById('personalInflItems');
  if(!container) return;
  let selected = new Set();
  items.forEach((item,i) => {
    const btn = document.createElement('button');
    btn.style.cssText = 'padding:8px 14px;border-radius:10px;border:1px solid var(--glass-border);background:rgba(0,0,0,0.2);font-size:13px;color:var(--text3);cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:6px;';
    btn.innerHTML = '<span>'+item.icon+'</span><span>'+item.name+'</span>';
    btn.addEventListener('click', function(){
      if(selected.has(i)){ selected.delete(i); this.style.borderColor='var(--glass-border)'; this.style.background='rgba(0,0,0,0.2)'; this.style.color='var(--text3)'; }
      else { selected.add(i); this.style.borderColor='var(--orange)'; this.style.background='rgba(245,158,11,0.1)'; this.style.color='var(--orange)'; }
      updatePersonalInfl();
    });
    container.appendChild(btn);
  });
  function updatePersonalInfl(){
    const result = document.getElementById('personalInflResult');
    const rateEl = document.getElementById('personalInflRate');
    const breakdown = document.getElementById('personalInflBreakdown');
    if(selected.size === 0){ result.classList.add('hidden'); return; }
    result.classList.remove('hidden');
    let totalReal = 0;
    const sel = [...selected].map(i=>items[i]);
    sel.forEach(s => totalReal += s.real);
    const avgReal = (totalReal / sel.length).toFixed(1);
    rateEl.textContent = '~'+avgReal+'%';
    breakdown.innerHTML = '';
    sel.forEach(s => {
      const d = document.createElement('div');
      d.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;border:1px solid var(--glass-border);background:rgba(0,0,0,0.2);';
      d.innerHTML = '<span style="font-size:16px;">'+s.icon+'</span><div style="flex:1;"><div style="font-size:13px;color:var(--text);">'+s.name+'</div><div style="font-size:13px;color:var(--muted);">'+s.note+'</div></div><div style="text-align:right;"><div style="font-size:13px;color:#60a5fa;">CPI: '+s.cpi+'%</div><div style="font-size:13px;font-weight:700;color:#f87171;">Real: '+s.real+'%</div></div>';
      breakdown.appendChild(d);
    });
  }
})();

// ═══════════════════════════════════════
// ═══════════════════════════════════════
//   PRICE CHART MODAL (BTC/USD & BTC/Gold)
// ═══════════════════════════════════════
var _chartData = null;

function openPriceChart(type){
  var overlay = document.getElementById('priceChartOverlay');
  var titleEl = document.getElementById('priceChartTitle');
  var cvs = document.getElementById('priceChartCanvas');
  var infoEl = document.getElementById('priceChartInfo');
  var loadEl = document.getElementById('priceChartLoading');

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  loadEl.style.display = 'block';
  loadEl.textContent = 'Loading chart data...';
  cvs.style.display = 'none';
  infoEl.textContent = '';
  _chartData = null;

  if(type === 'btcusd'){
    titleEl.textContent = 'BTC / USD';
    fetchChartData(cvs, infoEl, loadEl, 'usd', 'USD', titleEl);
  } else {
    titleEl.textContent = 'BTC / Gold (oz)';
    fetchChartData(cvs, infoEl, loadEl, 'gold', 'oz Gold', titleEl);
  }
}

function closePriceChart(){
  document.getElementById('priceChartOverlay').classList.remove('open');
  document.body.style.overflow = '';
  _chartData = null;
  var cvs = document.getElementById('priceChartCanvas');
  if(cvs){ cvs.onmousemove = null; cvs.onmouseleave = null; cvs.ontouchmove = null; }
}

async function fetchChartData(cvs, infoEl, loadEl, vsCurrency, label, titleEl){
  try {
    var prices = null;

    // Source 1: mempool.space, full daily history in one keyless request.
    // Times are in seconds and newest first.
    try {
      var r1 = await fetch('https://mempool.space/api/v1/historical-price?currency=USD');
      if(r1.ok){
        var p1 = await r1.json();
        var rows = (p1.prices || []).filter(function(d){ return d.USD > 0 && d.time > 0; })
          .map(function(d){ return [d.time * 1000, d.USD]; })
          .sort(function(a, b){ return a[0] - b[0]; });
        if(rows.length > 100) prices = rows;
      }
    } catch(e){ console.warn('mempool.space price history failed:', e); }

    // Source 2: CoinGecko. Its free tier only serves the last 365 days.
    if(!prices){
      try {
        var r5 = await fetch('https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=365');
        if(r5.ok){
          var p5 = await r5.json();
          if(p5.prices && p5.prices.length > 50) prices = p5.prices;
        }
      } catch(e){ console.warn('CoinGecko 365 fallback failed:', e); }
    }

    if(!prices || prices.length < 2){
      loadEl.textContent = 'Chart data unavailable. API rate limit - try again in 60s.';
      return;
    }

    var series;
    if(vsCurrency === 'gold'){
      // Divide BTC/USD by gold price to get BTC/Gold(oz)
      // Note: uses current gold price for the ratio - approximate for historical data
      var gp = goldPrice || 3100;
      series = prices.map(function(p){ return [p[0], p[1] / gp]; });
    } else {
      series = prices;
    }

    loadEl.style.display = 'none';
    cvs.style.display = 'block';

    _chartData = {series: series, label: label, cvs: cvs};
    renderChart(cvs, series, label, -1);

    var first = series[0], last = series[series.length - 1];
    var startDate = new Date(first[0]).toLocaleDateString('en-US',{year:'numeric',month:'short'});
    var endDate = new Date(last[0]).toLocaleDateString('en-US',{year:'numeric',month:'short'});
    var startYear = new Date(first[0]).getFullYear();
    if(titleEl){
      var prefix = label === 'oz Gold' ? 'BTC / Gold (oz)' : 'BTC / USD';
      titleEl.textContent = prefix + ' - Since ' + startYear;
    }
    var change = ((last[1] - first[1]) / first[1] * 100);
    var fmtV = function(v){ return label === 'oz Gold' ? v.toFixed(1) + ' oz' : '$' + v.toLocaleString('en-US',{maximumFractionDigits:0}); };
    infoEl.innerHTML = '<span style="color:#8888b8;">' + startDate + ' \u2192 ' + endDate + '</span> &nbsp; <span style="color:#f59e0b;">' + fmtV(first[1]) + ' \u2192 ' + fmtV(last[1]) + '</span> &nbsp; <span style="color:' + (change >= 0 ? '#4ade80' : '#f87171') + ';">(' + (change >= 0 ? '+' : '') + change.toFixed(0) + '%)</span>';

    cvs.onmousemove = function(e){
      var rect = cvs.getBoundingClientRect();
      handleChartHover(e.clientX - rect.left, rect.width);
    };
    cvs.ontouchmove = function(e){
      e.preventDefault();
      var rect = cvs.getBoundingClientRect();
      handleChartHover(e.touches[0].clientX - rect.left, rect.width);
    };
    cvs.onmouseleave = function(){
      if(_chartData) renderChart(_chartData.cvs, _chartData.series, _chartData.label, -1);
    };

  } catch(e){
    console.warn('Chart fetch failed:', e);
    loadEl.innerHTML = 'Chart data unavailable.<br><span style="font-size:13px;color:var(--muted);margin-top:8px;display:block;">Try refreshing in 60 seconds.</span>';
  }
}

function handleChartHover(mx, displayWidth){
  if(!_chartData) return;
  var d = _chartData;
  var padLeft = 70, padRight = 16;
  var cw = displayWidth - padLeft - padRight;
  if(mx < padLeft || mx > padLeft + cw) return;
  var pct = (mx - padLeft) / cw;
  var idx = Math.min(d.series.length - 1, Math.max(0, Math.round(pct * (d.series.length - 1))));
  renderChart(d.cvs, d.series, d.label, idx);
}

function renderChart(cvs, series, label, hoverIdx){
  var c = cvs.getContext('2d');
  var dpr = window.devicePixelRatio || 1;
  var parentW = cvs.parentElement.getBoundingClientRect().width;
  var W = Math.min(parentW - 32, 800);
  var H = Math.min(320, W * 0.45);
  cvs.width = W * dpr;
  cvs.height = H * dpr;
  cvs.style.width = W + 'px';
  cvs.style.height = H + 'px';
  c.scale(dpr, dpr);

  var pad = {top:20, right:16, bottom:40, left:70};
  var cw = W - pad.left - pad.right;
  var ch = H - pad.top - pad.bottom;

  var minV = Infinity, maxV = -Infinity;
  for(var i = 0; i < series.length; i++){
    if(series[i][1] < minV) minV = series[i][1];
    if(series[i][1] > maxV) maxV = series[i][1];
  }
  if(maxV === minV) maxV = minV + 1;
  var timeMin = series[0][0], timeMax = series[series.length-1][0];
  var timeRange = timeMax - timeMin;

  c.clearRect(0, 0, W, H);

  // Grid
  c.strokeStyle = 'rgba(245,158,11,0.08)';
  c.lineWidth = 1;
  for(var g = 0; g <= 5; g++){
    var gy = pad.top + (ch / 5) * g;
    c.beginPath(); c.moveTo(pad.left, gy); c.lineTo(pad.left + cw, gy); c.stroke();
    var val = maxV - (maxV - minV) * (g / 5);
    c.fillStyle = '#8888b8';
    c.font = '10px "Space Mono", monospace';
    c.textAlign = 'right';
    var yLbl = label === 'oz Gold' ? val.toFixed(0) + ' oz' : (val >= 1000 ? '$' + (val/1000).toFixed(0) + 'k' : '$' + val.toFixed(0));
    c.fillText(yLbl, pad.left - 8, gy + 3);
  }

  // X-axis years
  c.textAlign = 'center';
  c.fillStyle = '#6868a8';
  var startYr = new Date(timeMin).getFullYear();
  var endYr = new Date(timeMax).getFullYear();
  var step = Math.max(1, Math.floor((endYr - startYr) / 8));
  for(var yr = startYr + 1; yr <= endYr; yr += step){
    var t = new Date(yr, 0, 1).getTime();
    var xx = pad.left + ((t - timeMin) / timeRange) * cw;
    if(xx > pad.left + 20 && xx < pad.left + cw - 20){
      c.fillText(yr.toString(), xx, H - pad.bottom + 20);
    }
  }

  function px(i){ return pad.left + ((series[i][0] - timeMin) / timeRange) * cw; }
  function py(i){ return pad.top + ch - ((series[i][1] - minV) / (maxV - minV)) * ch; }

  // Gradient fill
  var grad = c.createLinearGradient(0, pad.top, 0, pad.top + ch);
  grad.addColorStop(0, 'rgba(245,158,11,0.22)');
  grad.addColorStop(1, 'rgba(245,158,11,0.01)');
  c.beginPath();
  c.moveTo(px(0), pad.top + ch);
  for(var i = 0; i < series.length; i++) c.lineTo(px(i), py(i));
  c.lineTo(px(series.length-1), pad.top + ch);
  c.closePath();
  c.fillStyle = grad;
  c.fill();

  // Line
  c.beginPath();
  c.strokeStyle = '#f59e0b';
  c.lineWidth = 2;
  c.lineJoin = 'round';
  for(var i = 0; i < series.length; i++){
    if(i === 0) c.moveTo(px(i), py(i));
    else c.lineTo(px(i), py(i));
  }
  c.stroke();

  // Hover crosshair + tooltip
  if(hoverIdx >= 0 && hoverIdx < series.length){
    var hx = px(hoverIdx), hy = py(hoverIdx);

    c.beginPath();
    c.strokeStyle = 'rgba(245,158,11,0.3)';
    c.lineWidth = 1;
    c.setLineDash([4,4]);
    c.moveTo(hx, pad.top);
    c.lineTo(hx, pad.top + ch);
    c.stroke();
    c.setLineDash([]);

    c.beginPath();
    c.arc(hx, hy, 5, 0, Math.PI*2);
    c.fillStyle = '#f59e0b';
    c.fill();
    c.strokeStyle = '#0b0b18';
    c.lineWidth = 2;
    c.stroke();

    var pt = series[hoverIdx];
    var dateStr = new Date(pt[0]).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'});
    var valStr = label === 'oz Gold' ? pt[1].toFixed(1) + ' oz' : '$' + pt[1].toLocaleString('en-US',{maximumFractionDigits:0});

    var tw = 170, th = 42;
    var ttx = hx + 14, tty = hy - 50;
    if(ttx + tw > W - pad.right) ttx = hx - tw - 14;
    if(tty < pad.top) tty = hy + 14;

    c.fillStyle = 'rgba(11,11,24,0.93)';
    c.strokeStyle = 'rgba(245,158,11,0.5)';
    c.lineWidth = 1;
    c.beginPath();
    if(c.roundRect) c.roundRect(ttx, tty, tw, th, 6);
    else c.rect(ttx, tty, tw, th);
    c.fill();
    c.stroke();

    c.font = '10px "Space Mono", monospace';
    c.textAlign = 'left';
    c.fillStyle = '#b8b8d8';
    c.fillText(dateStr, ttx + 10, tty + 16);
    c.fillStyle = '#f59e0b';
    c.font = 'bold 13px "Space Mono", monospace';
    c.fillText(valStr, ttx + 10, tty + 34);
  }
}

// ── SigLab: real Bitcoin crypto for the Signet lab ──
// Every function verified byte-for-byte against @noble/secp256k1 and bitcoinjs-lib.
const SigLab = (function(){
// Pure-JS Bitcoin crypto for the Signet lab. No dependencies.
// SHA-256 (bytes), HMAC-SHA256, RIPEMD-160, secp256k1 ECDSA (RFC 6979, low-s),
// bech32 (BIP 173), BIP 143 P2WPKH sighash, and transaction serialization.

// ── SHA-256 over bytes ──
function sha256Bytes(bytes){
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const rotr = (x,n) => (x>>>n) | (x<<(32-n));
  let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  const len = bytes.length;
  const bitLen = len * 8;
  const padded = new Uint8Array(((len + 8) >> 6 << 6) + 64);
  padded.set(bytes);
  padded[len] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 8, Math.floor(bitLen / 0x100000000));
  dv.setUint32(padded.length - 4, bitLen >>> 0);
  const w = new Array(64);
  for(let off = 0; off < padded.length; off += 64){
    for(let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i*4);
    for(let i = 16; i < 64; i++){
      const s0 = rotr(w[i-15],7) ^ rotr(w[i-15],18) ^ (w[i-15]>>>3);
      const s1 = rotr(w[i-2],17) ^ rotr(w[i-2],19) ^ (w[i-2]>>>10);
      w[i] = (w[i-16] + s0 + w[i-7] + s1) | 0;
    }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for(let i = 0; i < 64; i++){
      const S1 = rotr(e,6) ^ rotr(e,11) ^ rotr(e,25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rotr(a,2) ^ rotr(a,13) ^ rotr(a,22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      h=g; g=f; f=e; e=(d + t1)|0; d=c; c=b; b=a; a=(t1 + t2)|0;
    }
    h0=(h0+a)|0; h1=(h1+b)|0; h2=(h2+c)|0; h3=(h3+d)|0; h4=(h4+e)|0; h5=(h5+f)|0; h6=(h6+g)|0; h7=(h7+h)|0;
  }
  const out = new Uint8Array(32);
  const odv = new DataView(out.buffer);
  [h0,h1,h2,h3,h4,h5,h6,h7].forEach((x,i) => odv.setUint32(i*4, x >>> 0));
  return out;
}
function dsha256(bytes){ return sha256Bytes(sha256Bytes(bytes)); }

// ── HMAC-SHA256 ──
function hmacSha256(key, msg){
  if(key.length > 64) key = sha256Bytes(key);
  const ipad = new Uint8Array(64 + msg.length);
  const opad = new Uint8Array(64 + 32);
  for(let i = 0; i < 64; i++){
    ipad[i] = (key[i] || 0) ^ 0x36;
    opad[i] = (key[i] || 0) ^ 0x5c;
  }
  ipad.set(msg, 64);
  opad.set(sha256Bytes(ipad), 64);
  return sha256Bytes(opad);
}

// ── RIPEMD-160 ──
function ripemd160(bytes){
  const rl = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,7,4,13,1,10,6,15,3,12,0,9,5,2,14,11,8,3,10,14,4,9,15,8,1,2,7,0,6,13,11,5,12,1,9,11,10,0,8,12,4,13,3,7,15,14,5,6,2,4,0,5,9,7,12,2,10,14,1,3,8,11,6,15,13];
  const rr = [5,14,7,0,9,2,11,4,13,6,15,8,1,10,3,12,6,11,3,7,0,13,5,10,14,15,8,12,4,9,1,2,15,5,1,3,7,14,6,9,11,8,12,2,10,0,4,13,8,6,4,1,3,11,15,0,5,12,2,13,9,7,10,14,12,15,10,4,1,5,8,7,6,2,13,14,0,3,9,11];
  const sl = [11,14,15,12,5,8,7,9,11,13,14,15,6,7,9,8,7,6,8,13,11,9,7,15,7,12,15,9,11,7,13,12,11,13,6,7,14,9,13,15,14,8,13,6,5,12,7,5,11,12,14,15,14,15,9,8,9,14,5,6,8,6,5,12,9,15,5,11,6,8,13,12,5,12,13,14,11,8,5,6];
  const sr = [8,9,9,11,13,15,15,5,7,7,8,11,14,14,12,6,9,13,15,7,12,8,9,11,7,7,12,7,6,15,13,11,9,7,15,11,8,6,6,14,12,13,5,14,13,13,7,5,15,5,8,11,14,14,6,14,6,9,12,9,12,5,15,8,8,5,12,9,12,5,14,6,8,13,6,5,15,13,11,11];
  const rotl = (x,n) => (x<<n) | (x>>>(32-n));
  function f(j,x,y,z){
    if(j < 16) return x ^ y ^ z;
    if(j < 32) return (x & y) | (~x & z);
    if(j < 48) return (x | ~y) ^ z;
    if(j < 64) return (x & z) | (y & ~z);
    return x ^ (y | ~z);
  }
  const KL = [0x00000000,0x5a827999,0x6ed9eba1,0x8f1bbcdc,0xa953fd4e];
  const KR = [0x50a28be6,0x5c4dd124,0x6d703ef3,0x7a6d76e9,0x00000000];
  let h0=0x67452301,h1=0xefcdab89,h2=0x98badcfe,h3=0x10325476,h4=0xc3d2e1f0;
  const len = bytes.length;
  const padded = new Uint8Array(((len + 8) >> 6 << 6) + 64);
  padded.set(bytes);
  padded[len] = 0x80;
  const bitLen = len * 8;
  const dv = new DataView(padded.buffer);
  // RIPEMD-160 uses little-endian length
  dv.setUint32(padded.length - 8, bitLen >>> 0, true);
  dv.setUint32(padded.length - 4, Math.floor(bitLen / 0x100000000), true);
  for(let off = 0; off < padded.length; off += 64){
    const X = new Array(16);
    for(let i = 0; i < 16; i++) X[i] = dv.getUint32(off + i*4, true);
    let al=h0,bl=h1,cl=h2,dl=h3,el=h4;
    let ar=h0,br=h1,cr=h2,dr=h3,er=h4;
    for(let j = 0; j < 80; j++){
      const round = Math.floor(j / 16);
      let t = (al + f(j, bl, cl, dl) + X[rl[j]] + KL[round]) | 0;
      t = (rotl(t, sl[j]) + el) | 0;
      al = el; el = dl; dl = rotl(cl, 10); cl = bl; bl = t;
      t = (ar + f(79 - j, br, cr, dr) + X[rr[j]] + KR[round]) | 0;
      t = (rotl(t, sr[j]) + er) | 0;
      ar = er; er = dr; dr = rotl(cr, 10); cr = br; br = t;
    }
    const t = (h1 + cl + dr) | 0;
    h1 = (h2 + dl + er) | 0;
    h2 = (h3 + el + ar) | 0;
    h3 = (h4 + al + br) | 0;
    h4 = (h0 + bl + cr) | 0;
    h0 = t;
  }
  const out = new Uint8Array(20);
  const odv = new DataView(out.buffer);
  [h0,h1,h2,h3,h4].forEach((x,i) => odv.setUint32(i*4, x >>> 0, true));
  return out;
}
function hash160(bytes){ return ripemd160(sha256Bytes(bytes)); }

// ── byte helpers ──
function bytesToHex(b){ return Array.from(b).map(x => x.toString(16).padStart(2,'0')).join(''); }
function hexToBytes(h){ const out = new Uint8Array(h.length/2); for(let i = 0; i < out.length; i++) out[i] = parseInt(h.substr(i*2,2),16); return out; }
function bytesToBig(b){ let n = 0n; for(const x of b) n = (n << 8n) | BigInt(x); return n; }
function bigToBytes32(n){ const out = new Uint8Array(32); for(let i = 31; i >= 0; i--){ out[i] = Number(n & 0xffn); n >>= 8n; } return out; }
function concatBytes(...arrs){
  const total = arrs.reduce((s,a) => s + a.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for(const a of arrs){ out.set(a, off); off += a.length; }
  return out;
}

// ── secp256k1 ──
const SECP = {
  p: 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn,
  n: 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n,
  gx: 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n,
  gy: 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n
};
function mod(a, m){ const r = a % m; return r < 0n ? r + m : r; }
function modInv(a, m){
  let [old_r, r] = [mod(a, m), m];
  let [old_s, s] = [1n, 0n];
  while(r !== 0n){
    const q = old_r / r;
    [old_r, r] = [r, old_r - q * r];
    [old_s, s] = [s, old_s - q * s];
  }
  return mod(old_s, m);
}
// Affine point ops; null = point at infinity
function pointAdd(P, Q){
  if(!P) return Q;
  if(!Q) return P;
  const p = SECP.p;
  if(P[0] === Q[0]){
    if(mod(P[1] + Q[1], p) === 0n) return null;
    // double
    const lam = mod(3n * P[0] * P[0] * modInv(2n * P[1], p), p);
    const x = mod(lam * lam - 2n * P[0], p);
    return [x, mod(lam * (P[0] - x) - P[1], p)];
  }
  const lam = mod((Q[1] - P[1]) * modInv(Q[0] - P[0], p), p);
  const x = mod(lam * lam - P[0] - Q[0], p);
  return [x, mod(lam * (P[0] - x) - P[1], p)];
}
function pointMul(k, P){
  let R = null, A = P;
  while(k > 0n){
    if(k & 1n) R = pointAdd(R, A);
    A = pointAdd(A, A);
    k >>= 1n;
  }
  return R;
}
function pubkeyFromPriv(privBytes){
  const d = bytesToBig(privBytes);
  const P = pointMul(d, [SECP.gx, SECP.gy]);
  const prefix = (P[1] & 1n) ? 0x03 : 0x02;
  return concatBytes(new Uint8Array([prefix]), bigToBytes32(P[0]));
}
// RFC 6979 deterministic nonce
function rfc6979k(privBytes, hashBytes){
  const n = SECP.n;
  const h1 = mod(bytesToBig(hashBytes), n);
  const x = privBytes;
  const hb = bigToBytes32(h1);
  let V = new Uint8Array(32).fill(1);
  let K = new Uint8Array(32).fill(0);
  K = hmacSha256(K, concatBytes(V, new Uint8Array([0]), x, hb));
  V = hmacSha256(K, V);
  K = hmacSha256(K, concatBytes(V, new Uint8Array([1]), x, hb));
  V = hmacSha256(K, V);
  while(true){
    V = hmacSha256(K, V);
    const k = bytesToBig(V);
    if(k >= 1n && k < n) return k;
    K = hmacSha256(K, concatBytes(V, new Uint8Array([0])));
    V = hmacSha256(K, V);
  }
}
function ecdsaSign(privBytes, hashBytes){
  const n = SECP.n;
  const d = bytesToBig(privBytes);
  const z = mod(bytesToBig(hashBytes), n);
  let k = rfc6979k(privBytes, hashBytes);
  const R = pointMul(k, [SECP.gx, SECP.gy]);
  const r = mod(R[0], n);
  let ss = mod(modInv(k, n) * mod(z + r * d, n), n);
  if(ss > n / 2n) ss = n - ss; // low-s (BIP 62)
  return {r, s: ss};
}
function derEncode(sig){
  function trimInt(n){
    let b = [];
    let x = n;
    while(x > 0n){ b.unshift(Number(x & 0xffn)); x >>= 8n; }
    if(b.length === 0) b = [0];
    if(b[0] & 0x80) b.unshift(0);
    return new Uint8Array(b);
  }
  const rb = trimInt(sig.r), sb = trimInt(sig.s);
  return concatBytes(
    new Uint8Array([0x30, 4 + rb.length + sb.length, 0x02, rb.length]), rb,
    new Uint8Array([0x02, sb.length]), sb
  );
}

// ── bech32 (BIP 173, witness v0) ──
const BECH32_CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
function bech32Polymod(values){
  const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  let chk = 1;
  for(const v of values){
    const b = chk >> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    for(let i = 0; i < 5; i++) if((b >> i) & 1) chk ^= GEN[i];
  }
  return chk;
}
function bech32HrpExpand(hrp){
  const out = [];
  for(const c of hrp) out.push(c.charCodeAt(0) >> 5);
  out.push(0);
  for(const c of hrp) out.push(c.charCodeAt(0) & 31);
  return out;
}
function bech32Encode(hrp, data){
  const values = bech32HrpExpand(hrp).concat(data);
  const polymod = bech32Polymod(values.concat([0,0,0,0,0,0])) ^ 1;
  const checksum = [];
  for(let i = 0; i < 6; i++) checksum.push((polymod >> (5 * (5 - i))) & 31);
  return hrp + '1' + data.concat(checksum).map(d => BECH32_CHARSET[d]).join('');
}
function convertBits(data, from, to){
  let acc = 0, bits = 0;
  const out = [];
  for(const v of data){
    acc = (acc << from) | v;
    bits += from;
    while(bits >= to){
      bits -= to;
      out.push((acc >> bits) & ((1 << to) - 1));
    }
  }
  if(bits > 0) out.push((acc << (to - bits)) & ((1 << to) - 1));
  return out;
}
function p2wpkhAddress(pubkey, hrp){
  const kh = hash160(pubkey);
  return bech32Encode(hrp, [0].concat(convertBits(Array.from(kh), 8, 5)));
}

// ── Transaction building (P2WPKH inputs -> P2WPKH outputs, BIP 143) ──
function u32le(n){ const b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, n, true); return b; }
function u64le(n){
  const b = new Uint8Array(8);
  const dv = new DataView(b.buffer);
  dv.setUint32(0, n % 0x100000000, true);
  dv.setUint32(4, Math.floor(n / 0x100000000), true);
  return b;
}
function varint(n){
  if(n < 0xfd) return new Uint8Array([n]);
  const b = new Uint8Array(3); b[0] = 0xfd; new DataView(b.buffer).setUint16(1, n, true); return b;
}
function txidToBytesLE(txidHex){ return hexToBytes(txidHex).reverse(); }

// utxos: [{txid, vout, value}], all locked to our own key
// outputs: [{keyhash(20b Uint8Array), value}]
function buildSignedTx(privBytes, pubkey, utxos, outputs){
  const keyhash = hash160(pubkey);
  const SEQ = 0xfffffffd; // opt-in RBF
  const version = u32le(2);
  const locktime = u32le(0);

  const outpoints = concatBytes(...utxos.map(u => concatBytes(txidToBytesLE(u.txid), u32le(u.vout))));
  const sequences = concatBytes(...utxos.map(() => u32le(SEQ)));
  const outsSer = concatBytes(...outputs.map(o => concatBytes(u64le(o.value), new Uint8Array([0x16, 0x00, 0x14]), o.keyhash)));
  const hashPrevouts = dsha256(outpoints);
  const hashSequence = dsha256(sequences);
  const hashOutputs = dsha256(outsSer);
  const scriptCode = concatBytes(new Uint8Array([0x19, 0x76, 0xa9, 0x14]), keyhash, new Uint8Array([0x88, 0xac]));

  const witnesses = utxos.map(u => {
    const preimage = concatBytes(
      version, hashPrevouts, hashSequence,
      txidToBytesLE(u.txid), u32le(u.vout),
      scriptCode, u64le(u.value), u32le(SEQ),
      hashOutputs, locktime, u32le(1) // SIGHASH_ALL
    );
    const sighash = dsha256(preimage);
    const der = derEncode(ecdsaSign(privBytes, sighash));
    const sigWithType = concatBytes(der, new Uint8Array([1]));
    return concatBytes(
      new Uint8Array([2]),                       // 2 witness items
      new Uint8Array([sigWithType.length]), sigWithType,
      new Uint8Array([pubkey.length]), pubkey
    );
  });

  const inputsSer = concatBytes(...utxos.map(u => concatBytes(
    txidToBytesLE(u.txid), u32le(u.vout), new Uint8Array([0]), u32le(SEQ)
  )));

  const noWitness = concatBytes(version, varint(utxos.length), inputsSer, varint(outputs.length), outsSer, locktime);
  const full = concatBytes(
    version, new Uint8Array([0x00, 0x01]),
    varint(utxos.length), inputsSer,
    varint(outputs.length), outsSer,
    concatBytes(...witnesses),
    locktime
  );
  const txid = bytesToHex(dsha256(noWitness).reverse());
  return {hex: bytesToHex(full), txid};
}



  return { pubkeyFromPriv, p2wpkhAddress, buildSignedTx, hash160, bytesToHex, hexToBytes, bytesToBig, SECP };
})();

// ── Signet Lab UI ──
const SIGNET_API = 'https://mempool.space/signet/api';
const SIGNET_EXPLORER = 'https://mempool.space/signet';
let slWalletState = null, slUtxos = [];
try { slWalletState = JSON.parse(localStorage.getItem('abc_signet_v1') || 'null'); } catch(e){}
function slSaveWallet(){ try { localStorage.setItem('abc_signet_v1', JSON.stringify(slWalletState)); } catch(e){} }
function slEl(id){ return document.getElementById(id); }
function slStatus(id, msg, color){
  const el = slEl(id); if(!el) return;
  el.innerHTML = msg;
  el.style.color = color || 'var(--muted)';
}
function slRenderWallet(){
  if(!slEl('slAddr')) return;
  if(slWalletState && slWalletState.priv){
    slEl('slWalletBox').classList.remove('hidden');
    slEl('slCreateBtn').classList.add('hidden');
    slEl('slAddr').textContent = slWalletState.addr;
    slEl('slStep2').classList.remove('hidden');
    slEl('slStep3').classList.remove('hidden');
    slEl('slStep4').classList.remove('hidden');
    slEl('slStep5').classList.remove('hidden');
    if(slWalletState.lastTxid){
      slEl('slTxLink').innerHTML = 'Last broadcast: <a href="' + SIGNET_EXPLORER + '/tx/' + slWalletState.lastTxid + '" target="_blank" rel="noopener" style="color:var(--orange);">' + slWalletState.lastTxid.substring(0, 20) + '...</a>';
    }
  } else {
    slEl('slWalletBox').classList.add('hidden');
    slEl('slCreateBtn').classList.remove('hidden');
    slEl('slStep2').classList.add('hidden');
    slEl('slStep3').classList.add('hidden');
    slEl('slStep4').classList.add('hidden');
    slEl('slStep5').classList.add('hidden');
  }
}
function slCreateWallet(){
  let priv, d;
  do {
    priv = new Uint8Array(32);
    crypto.getRandomValues(priv);
    d = SigLab.bytesToBig(priv);
  } while(d === 0n || d >= SigLab.SECP.n);
  const pub = SigLab.pubkeyFromPriv(priv);
  slWalletState = {
    priv: SigLab.bytesToHex(priv),
    pub: SigLab.bytesToHex(pub),
    addr: SigLab.p2wpkhAddress(pub, 'tb'),
    lastTxid: null
  };
  slSaveWallet();
  slRenderWallet();
  slStatus('slCreateStatus', 'Wallet created. The private key lives only in YOUR browser - this site has no server to send it to.', '#4ade80');
}
async function slCheckBalance(){
  if(!slWalletState) return;
  slStatus('slBalStatus', 'Checking the real Signet blockchain...');
  try {
    const res = await fetch(SIGNET_API + '/address/' + slWalletState.addr + '/utxo');
    if(!res.ok) throw new Error('API returned ' + res.status);
    slUtxos = await res.json();
    const total = slUtxos.reduce(function(sum, u){ return sum + u.value; }, 0);
    if(!slUtxos.length){
      slStatus('slBalStatus', 'No coins yet. Faucets can take a minute - and unconfirmed coins appear here too, so try again shortly.', '#fbbf24');
      return;
    }
    const confirmed = slUtxos.filter(function(u){ return u.status && u.status.confirmed; }).length;
    slStatus('slBalStatus',
      '<strong style="color:#4ade80;">' + total.toLocaleString() + ' sats</strong> across ' + slUtxos.length + ' coin' + (slUtxos.length > 1 ? 's' : '') + ' (' + confirmed + ' confirmed). These are real UTXOs on a real blockchain - <a href="' + SIGNET_EXPLORER + '/address/' + slWalletState.addr + '" target="_blank" rel="noopener" style="color:var(--orange);">see them on the explorer</a>.',
      '#4ade80');
  } catch(e){
    slStatus('slBalStatus', 'Could not reach mempool.space (' + e.message + '). Check your connection and try again.', '#f87171');
  }
}
async function slSendTx(){
  if(!slWalletState || !slUtxos.length){
    slStatus('slSendStatus', 'Check your balance first - you need at least one coin to spend.', '#fbbf24');
    return;
  }
  const total = slUtxos.reduce(function(sum, u){ return sum + u.value; }, 0);
  const fee = 200 + 80 * slUtxos.length;
  if(total <= fee + 294){
    slStatus('slSendStatus', 'Balance too small to cover the fee. Get more from the faucet.', '#fbbf24');
    return;
  }
  try {
    slStatus('slSendStatus', 'Signing with your private key (RFC 6979 ECDSA, BIP 143 sighash)...');
    const priv = SigLab.hexToBytes(slWalletState.priv);
    const pub = SigLab.hexToBytes(slWalletState.pub);
    const keyhash = SigLab.hash160(pub);
    const inputs = slUtxos.map(function(u){ return {txid: u.txid, vout: u.vout, value: u.value}; });
    const tx = SigLab.buildSignedTx(priv, pub, inputs, [{keyhash: keyhash, value: total - fee}]);
    slStatus('slSendStatus', 'Broadcasting to the Signet network...');
    const res = await fetch(SIGNET_API + '/tx', { method: 'POST', body: tx.hex });
    const text = await res.text();
    if(!res.ok) throw new Error(text.substring(0, 120));
    slWalletState.lastTxid = text.trim();
    slSaveWallet();
    slStatus('slSendStatus',
      '<strong style="color:#4ade80;">Broadcast accepted!</strong> You just spent ' + slUtxos.length + ' coin' + (slUtxos.length > 1 ? 's' : '') + ' back to yourself and paid a ' + fee + ' sat fee to a real miner.<br/>TXID: <a href="' + SIGNET_EXPLORER + '/tx/' + slWalletState.lastTxid + '" target="_blank" rel="noopener" style="color:var(--orange);font-family:Space Mono,monospace;word-break:break-all;">' + slWalletState.lastTxid + '</a>',
      '#4ade80');
    slEl('slTxLink').innerHTML = '';
    slUtxos = [];
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) for(let k = 0; k < 12; k++) setTimeout(function(){ spawnCoin(); }, k * 90);
  } catch(e){
    slStatus('slSendStatus', 'Broadcast failed: ' + e.message, '#f87171');
  }
}
async function slCheckConfirm(){
  if(!slWalletState || !slWalletState.lastTxid){
    slStatus('slConfirmStatus', 'Broadcast a transaction first.', '#fbbf24');
    return;
  }
  slStatus('slConfirmStatus', 'Asking the network...');
  try {
    const res = await fetch(SIGNET_API + '/tx/' + slWalletState.lastTxid + '/status');
    const st = await res.json();
    if(st.confirmed){
      slStatus('slConfirmStatus',
        '<strong style="color:#4ade80;">CONFIRMED in block ' + st.block_height.toLocaleString() + '!</strong> Your transaction is now part of a real blockchain, mined with real proof of work, verifiable by anyone on Earth forever: <a href="' + SIGNET_EXPLORER + '/block/' + st.block_hash + '" target="_blank" rel="noopener" style="color:var(--orange);">see the block</a>. You have now done the thing this entire course is about.',
        '#4ade80');
      if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) for(let k = 0; k < 20; k++) setTimeout(function(){ spawnCoin(); }, k * 80);
    } else {
      slStatus('slConfirmStatus', 'Still in the mempool, waiting for a miner. Signet blocks arrive about every 10 minutes - come back and check again.', '#fbbf24');
    }
  } catch(e){
    slStatus('slConfirmStatus', 'Lookup failed: ' + e.message, '#f87171');
  }
}
function slReset(){
  if(!confirm('Discard this practice wallet? Any test coins on it will be unreachable.')) return;
  slWalletState = null; slUtxos = [];
  try { localStorage.removeItem('abc_signet_v1'); } catch(e){}
  slRenderWallet();
  slStatus('slCreateStatus', '');
}
function slToggleKey(){
  const el = slEl('slPrivReveal');
  if(el.textContent.indexOf('tap to reveal') >= 0){
    el.textContent = slWalletState.priv;
  } else {
    el.textContent = '(tap to reveal - never do this with real bitcoin)';
  }
}
slEl('slCreateBtn')?.addEventListener('click', slCreateWallet);
slEl('slCheckBtn')?.addEventListener('click', slCheckBalance);
slEl('slSendBtn')?.addEventListener('click', slSendTx);
slEl('slConfirmBtn')?.addEventListener('click', slCheckConfirm);
slEl('slResetBtn')?.addEventListener('click', slReset);
slEl('slPrivReveal')?.addEventListener('click', slToggleKey);
slEl('slCopyBtn')?.addEventListener('click', async function(){
  try { await navigator.clipboard.writeText(slWalletState.addr); this.textContent = 'Copied!'; setTimeout(() => { this.textContent = 'Copy'; }, 1500); } catch(e){}
});
slRenderWallet();

// ── Transaction dissector (Step 5) ──
const SL_COLORS = {version:'#60a5fa', segwit:'#a78bfa', count:'#7878a0', outpoint:'#f59e0b', script:'#34d399', seq:'#fbbf24', value:'#4ade80', sig:'#f87171', pubkey:'#fb923c', locktime:'#94a3b8'};
function slParseRawTx(hex){
  // Bespoke parser for the lab's own shape: v2 segwit, all-P2WPKH, small counts
  let p = 0;
  const seg = [];
  function take(nChars, label, colorKey, note){
    const chunk = hex.substr(p, nChars);
    p += nChars;
    seg.push({label: label, hex: chunk, color: SL_COLORS[colorKey], note: note});
    return chunk;
  }
  take(8, 'Version', 'version', 'Little-endian 2. Version 2 transactions can use relative timelocks (BIP 68).');
  take(4, 'SegWit marker + flag', 'segwit', 'The bytes 00 01 announce: witnesses live in a separate section. Pre-2017 nodes still see a valid (unsigned-looking) transaction - that is how SegWit stayed backward compatible.');
  const nIn = parseInt(take(2, 'Input count', 'count', 'How many coins this transaction melts down.'), 16);
  for(let i = 0; i < nIn; i++){
    take(64, 'Input ' + (i+1) + ': previous txid', 'outpoint', 'The transaction that created the coin you are spending - stored byte-reversed, as Bitcoin displays txids backwards from how they are hashed.');
    take(8, 'Input ' + (i+1) + ': output index', 'count', 'Which output of that transaction is being spent (little-endian).');
    take(2, 'Input ' + (i+1) + ': scriptSig length', 'script', '00 - empty! For SegWit inputs the unlocking proof moved to the witness section below.');
    take(8, 'Input ' + (i+1) + ': sequence', 'seq', 'fdffffff signals opt-in Replace-By-Fee: you may rebroadcast with a higher fee while unconfirmed.');
  }
  const nOut = parseInt(take(2, 'Output count', 'count', 'How many brand-new coins this transaction mints.'), 16);
  for(let i = 0; i < nOut; i++){
    const valHex = take(16, 'Output ' + (i+1) + ': amount', 'value', '');
    let sats = 0n;
    for(let b = 7; b >= 0; b--) sats = (sats << 8n) | BigInt(parseInt(valHex.substr(b*2, 2), 16));
    seg[seg.length-1].note = 'Little-endian 8 bytes: ' + sats.toLocaleString() + ' satoshis, locked to the script that follows.';
    take(2, 'Output ' + (i+1) + ': script length', 'count', '16 hex = 22 bytes of locking script.');
    take(4, 'Output ' + (i+1) + ': script opcodes', 'script', 'OP_0 then push-20-bytes: "this is a version-0 witness program" - the P2WPKH pattern.');
    take(40, 'Output ' + (i+1) + ': pubkey hash', 'script', 'HASH160 of the recipient public key. The coin now belongs to whoever can present a key that hashes to exactly this, plus a valid signature.');
  }
  for(let i = 0; i < nIn; i++){
    take(2, 'Witness ' + (i+1) + ': item count', 'count', 'Two items unlock a P2WPKH coin: a signature and a public key.');
    const sigLen = parseInt(take(2, 'Witness ' + (i+1) + ': signature length', 'count', ''), 16);
    take(sigLen * 2, 'Witness ' + (i+1) + ': ECDSA signature', 'sig', 'DER-encoded (r, s) pair your private key produced, ending in 01 (SIGHASH_ALL: this signature commits to ALL inputs and outputs - change anything and it dies). This is the only place your authority appears, and it reveals nothing about the key itself.');
    take(2, 'Witness ' + (i+1) + ': pubkey length', 'count', '');
    take(66, 'Witness ' + (i+1) + ': public key', 'pubkey', '33-byte compressed public key (02/03 prefix + x-coordinate). Nodes hash it with SHA-256 then RIPEMD-160 and check it matches the pubkey hash the coin was locked to.');
  }
  take(8, 'Locktime', 'locktime', '00000000 - valid immediately. A nonzero value would forbid mining before a given block height or time.');
  if(p !== hex.length) throw new Error('parse mismatch');
  return seg;
}
function slFmtSats(n){ return Number(n).toLocaleString() + ' sats'; }
function slDissectRender(tx, hex, segs){
  const feeRate = (tx.fee / (tx.weight / 4)).toFixed(1);
  let h = '';
  // Overview
  h += '<div class="demo-plan" style="margin-bottom:12px;"><div style="color:var(--orange);font-weight:700;font-family:Syne,sans-serif;margin-bottom:8px;">Transaction overview</div><div style="display:grid;gap:5px;font-size:13px;">'
    + '<div><span style="color:var(--muted);">TXID:</span> <span style="font-family:Space Mono,monospace;word-break:break-all;">' + tx.txid + '</span><br/><span style="color:var(--muted);font-size:13px;">This is the double SHA-256 of the transaction (without witnesses) - its fingerprint, not a serial number nobody assigned it.</span></div>'
    + '<div><span style="color:var(--muted);">Size:</span> ' + tx.size + ' bytes raw, but only <strong style="color:#4ade80;">' + Math.ceil(tx.weight/4) + ' vbytes</strong> for fees - witnesses are 75% discounted. That discount is SegWit\'s fee cut in action.</div>'
    + '<div><span style="color:var(--muted);">Fee:</span> <strong style="color:#fbbf24;">' + slFmtSats(tx.fee) + '</strong> (' + feeRate + ' sat/vB) - the difference between what went in and what came out. Nobody set it; it is simply the remainder, claimed by the miner.</div>'
    + '</div></div>';
  // Inputs
  h += '<div class="demo-plan" style="margin-bottom:12px;border-color:rgba(245,158,11,0.35);"><div style="color:var(--orange);font-weight:700;font-family:Syne,sans-serif;margin-bottom:8px;">Inputs - the coins you melted down (' + tx.vin.length + ')</div>';
  tx.vin.forEach(function(vin, i){
    h += '<div style="font-size:13px;padding:10px 0;' + (i ? 'border-top:1px solid var(--glass-border);' : '') + '">'
      + '<div><span style="color:var(--muted);">Coin ' + (i+1) + ':</span> <strong style="color:var(--orange);">' + slFmtSats(vin.prevout.value) + '</strong> created by tx <span style="font-family:Space Mono,monospace;">' + vin.txid.substring(0,16) + '...</span> output #' + vin.vout + '</div>'
      + '<div style="color:var(--muted);font-size:13px;margin-top:4px;">This coin is now destroyed forever. Its full value flowed into this transaction, and the network marks it spent - the same coin can never fund two transactions. That single rule is what "solving double-spending" means.</div>'
      + '</div>';
  });
  h += '</div>';
  // Outputs
  h += '<div class="demo-plan" style="margin-bottom:12px;border-color:rgba(74,222,128,0.35);"><div style="color:#4ade80;font-weight:700;font-family:Syne,sans-serif;margin-bottom:8px;">Outputs - the brand-new coins you minted (' + tx.vout.length + ')</div>';
  tx.vout.forEach(function(vout, i){
    h += '<div style="font-size:13px;padding:10px 0;' + (i ? 'border-top:1px solid var(--glass-border);' : '') + '">'
      + '<div><strong style="color:#4ade80;">' + slFmtSats(vout.value) + '</strong> locked to <span style="font-family:Space Mono,monospace;word-break:break-all;">' + (vout.scriptpubkey_address || vout.scriptpubkey) + '</span></div>'
      + '<div style="color:var(--muted);font-size:13px;margin-top:4px;">Script: <span style="font-family:Space Mono,monospace;">' + vout.scriptpubkey + '</span> - OP_0 plus a 20-byte hash. Not "an account balance" - a padlock. Only a public key hashing to those exact 20 bytes, plus a valid signature, ever opens it.</div>'
      + '</div>';
  });
  h += '</div>';
  // Raw bytes
  if(segs){
    h += '<div class="demo-plan" style="margin-bottom:12px;"><div style="color:var(--orange);font-weight:700;font-family:Syne,sans-serif;margin-bottom:8px;">The raw bytes - all ' + (hex.length/2) + ' of them</div>'
      + '<div style="font-family:Space Mono,monospace;font-size:13px;word-break:break-all;line-height:1.8;background:rgba(0,0,0,0.45);padding:12px;border-radius:10px;">'
      + segs.map(function(g){ return '<span style="color:' + g.color + ';">' + g.hex + '</span>'; }).join('')
      + '</div>'
      + '<div style="margin-top:12px;display:grid;gap:8px;">'
      + segs.filter(function(g){ return g.note; }).map(function(g){
          return '<div style="font-size:13px;line-height:1.6;"><span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + g.color + ';margin-right:6px;"></span><strong style="color:' + g.color + ';">' + g.label + ':</strong> <span style="color:var(--text2);">' + g.note + '</span></div>';
        }).join('')
      + '</div></div>';
  }
  return h;
}
function slBlockRender(block, txIndex){
  let h = '<div class="demo-plan" style="border-color:rgba(96,165,250,0.4);"><div style="color:#60a5fa;font-weight:700;font-family:Syne,sans-serif;margin-bottom:8px;">The block that sealed it: #' + block.height.toLocaleString() + '</div>';
  h += '<div style="font-size:13px;color:var(--text2);line-height:1.7;margin-bottom:10px;">Your transaction is ' + (txIndex >= 0 ? 'number <strong style="color:#60a5fa;">' + (txIndex + 1) + ' of ' + block.tx_count + '</strong>' : 'one of ' + block.tx_count) + ' in this block. The 80-byte header below is what the miner actually hashed ' + '- everything else hangs off it.</div>';
  const rows = [
    ['Block hash', block.id, 'The double SHA-256 of the 80-byte header. Count the leading zeros - that IS the proof of work, the same game you played in the mining demo, at incomprehensible difficulty.'],
    ['1. Version', '0x' + (block.version >>> 0).toString(16), 'Header field one. Modern miners also use spare version bits to signal readiness for protocol upgrades (BIP 9).'],
    ['2. Previous block hash', block.previousblockhash, 'The chain link. This header commits to the entire history before it - alter any past block and this field stops matching, all the way to the tip.'],
    ['3. Merkle root', block.merkle_root, 'All ' + block.tx_count + ' transactions, pair-hashed repeatedly down to one 32-byte fingerprint. YOUR txid is one of the leaves - change one byte of your transaction and this root, and therefore the block hash, changes. That is how one hash protects thousands of transactions.'],
    ['4. Timestamp', new Date(block.timestamp * 1000).toUTCString(), 'When the miner claims to have built it. Nodes tolerate small drift but reject blocks from the future.'],
    ['5. Bits (target)', '0x' + block.bits.toString(16), 'The difficulty target in compact form - the block hash had to be below the number this encodes. Retuned every 2,016 blocks by the thermostat you played with.'],
    ['6. Nonce', block.nonce.toLocaleString(), 'The winning lottery ticket. The miner churned through nonces until the header hashed under the target - your Auto-Mine button, industrialized.']
  ];
  h += '<div style="display:grid;gap:9px;">' + rows.map(function(r){
    return '<div style="font-size:13px;line-height:1.6;"><strong style="color:#60a5fa;">' + r[0] + ':</strong> <span style="font-family:Space Mono,monospace;word-break:break-all;color:var(--text);">' + r[1] + '</span><br/><span style="color:var(--muted);">' + r[2] + '</span></div>';
  }).join('') + '</div></div>';
  return h;
}
async function slDissect(){
  const out = slEl('slDissectOut');
  if(!slWalletState || !slWalletState.lastTxid){
    out.innerHTML = '<div class="demo-desc" style="color:#fbbf24;">Broadcast a transaction in step 3 first - then there will be something to dissect.</div>';
    return;
  }
  out.innerHTML = '<div class="demo-desc">Pulling your transaction back off the blockchain...</div>';
  try {
    const txid = slWalletState.lastTxid;
    const [txRes, hexRes] = await Promise.all([
      fetch(SIGNET_API + '/tx/' + txid),
      fetch(SIGNET_API + '/tx/' + txid + '/hex')
    ]);
    if(!txRes.ok) throw new Error('tx lookup returned ' + txRes.status);
    const tx = await txRes.json();
    const hex = (await hexRes.text()).trim();
    let segs = null;
    try { segs = slParseRawTx(hex); } catch(e){ segs = null; }
    let html = slDissectRender(tx, hex, segs);
    if(tx.status && tx.status.confirmed){
      try {
        const blockRes = await fetch(SIGNET_API + '/block/' + tx.status.block_hash);
        const block = await blockRes.json();
        let txIndex = -1;
        try {
          const idsRes = await fetch(SIGNET_API + '/block/' + tx.status.block_hash + '/txids');
          const ids = await idsRes.json();
          txIndex = ids.indexOf(txid);
        } catch(e){}
        html += slBlockRender(block, txIndex);
      } catch(e){
        html += '<div class="demo-desc" style="color:#fbbf24;">Could not load the block details (' + e.message + ') - try again in a moment.</div>';
      }
    } else {
      html += '<div class="demo-plan" style="border-color:rgba(251,191,36,0.4);"><div style="font-size:13px;color:#fbbf24;line-height:1.7;">&#9203; Still unconfirmed - the block header dissection unlocks once a miner includes it. Check step 4, then pull it apart again.</div></div>';
    }
    out.innerHTML = html;
  } catch(e){
    out.innerHTML = '<div class="demo-desc" style="color:#f87171;">Could not fetch the transaction (' + e.message + '). Check your connection and try again.</div>';
  }
}
slEl('slDissectBtn')?.addEventListener('click', slDissect);

// ── Final Exam + Certificate ──
const EXAM_EXTRA = [
  {sec:'money', q:'What made gold win over shells, salt, and cattle as money for 5,000 years?', ok:'It best combined scarcity, durability, divisibility, and portability', wrong:['Governments declared it valuable','It was the prettiest metal']},
  {sec:'year1971', q:'What changed about the US dollar in 1971?', ok:'It lost its last link to gold, becoming purely faith-based money', wrong:['It became backed by oil instead','Paper bills were introduced for the first time']},
  {sec:'inflation', q:'Who benefits FIRST when new money is printed?', ok:'Whoever receives it earliest - banks and asset owners - before prices adjust', wrong:['Everyone equally at the same time','Savers, because their accounts grow']},
  {sec:'fiatgraveyard', q:'What has happened to every purely faith-based currency in history so far?', ok:'Each one eventually lost most or all of its value', wrong:['Most stabilized after a rough first century','They were all replaced by gold again']},
  {sec:'satoshi', q:'Why does Satoshi’s disappearance make Bitcoin STRONGER?', ok:'There is no leader to pressure, subpoena, or corrupt', wrong:['It created mystery that markets love','It let exchanges take over development']},
  {sec:'altcoins', q:'What is the decentralization test this course applies to any cryptocurrency?', ok:'Can anyone change the rules or halt the network? If yes, it fails', wrong:['Is it listed on major exchanges?','Does it have more than 1,000 developers?']},
  {sec:'mining', q:'Roughly how many bitcoin will ever exist?', ok:'21 million, enforced by every node', wrong:['100 million, set by miners','It grows 2% per year forever']},
  {sec:'blocks', q:'What does the halving do every four years?', ok:'Cuts the new bitcoin issued per block in half', wrong:['Doubles the block size','Halves transaction fees']},
  {sec:'wallets', q:'What does a Bitcoin wallet actually store?', ok:'Your keys - the coins themselves live on the blockchain', wrong:['Your actual bitcoin, like a digital purse','A copy of the whole blockchain']},
  {sec:'exchanges', q:'"Not your keys, not your coins" warns about what?', ok:'Bitcoin left on an exchange is an IOU that can vanish if the exchange fails', wrong:['Losing your password to the exchange','Buying at the wrong price']},
  {sec:'sending', q:'You sent bitcoin to the wrong address. What can be done?', ok:'Nothing - transactions are irreversible by design, so verify before sending', wrong:['Support can reverse it within 24 hours','Miners will refund it for a fee']},
  {sec:'privatekeys', q:'Where is the SAFEST place for the seed phrase protecting your savings?', ok:'Written physically, stored securely offline, never photographed or typed online', wrong:['A screenshot in your camera roll','A note in your email drafts']},
  {sec:'lightning', q:'What problem does the Lightning Network solve?', ok:'Instant, near-free payments by settling many transfers off-chain and anchoring to Bitcoin', wrong:['It increases the 21 million supply cap','It replaces miners with validators']},
  {sec:'caseagainst', q:'What is the honest response to "Bitcoin has crashed 75%+ four times"?', ok:'True - which is exactly why you only invest what you can watch drop without selling', wrong:['False - Bitcoin has never crashed','Crashes cannot happen after the ETFs']}
];
let examQs = [], examIdx = 0, examCorrect = 0, examMissed = [];
function examBuildPool(){
  const pool = [];
  Object.keys(quickChecks).forEach(function(k){
    const qc = quickChecks[k];
    pool.push({sec: k, q: qc.q, ok: qc.ok, wrong: qc.wrong});
  });
  EXAM_EXTRA.forEach(function(x){ pool.push(x); });
  pool.sort(function(){ return Math.random() - 0.5; });
  return pool.slice(0, 25);
}
function examRenderQ(){
  const item = examQs[examIdx];
  document.getElementById('examNum').textContent = examIdx + 1;
  document.getElementById('examProgress').style.width = (examIdx / 25 * 100) + '%';
  document.getElementById('examQ').textContent = item.q;
  const opts = [{t: item.ok, ok: true}].concat(item.wrong.map(function(w){ return {t: w, ok: false}; }));
  opts.sort(function(){ return Math.random() - 0.5; });
  const box = document.getElementById('examOpts');
  box.innerHTML = '';
  opts.forEach(function(o){
    const b = document.createElement('button');
    b.className = 'demo-btn demo-btn-ghost';
    b.style.cssText = 'font-size:14px;padding:14px 16px;text-align:left;justify-content:flex-start;line-height:1.5;';
    b.textContent = o.t;
    b.addEventListener('click', function(){
      if(box.dataset.locked) return;
      box.dataset.locked = '1';
      if(o.ok){ examCorrect++; } else { examMissed.push(item.sec); }
      b.style.borderColor = 'var(--orange)';
      setTimeout(function(){
        delete box.dataset.locked;
        examIdx++;
        if(examIdx < examQs.length) examRenderQ(); else examFinish();
      }, 250);
    });
    box.appendChild(b);
  });
}
function examFinish(){
  document.getElementById('examArea').classList.add('hidden');
  const r = document.getElementById('examResult');
  r.classList.remove('hidden');
  const passed = examCorrect >= 20;
  // A failed retake never takes away an earlier pass
  let had = null; try { had = JSON.parse(localStorage.getItem('abc_exam_v1') || 'null'); } catch(e){}
  if(passed || !(had && had.passed)) try { localStorage.setItem('abc_exam_v1', JSON.stringify({passed: passed, score: examCorrect, date: new Date().toISOString().slice(0,10)})); } catch(e){}
  if(passed){
    r.innerHTML = '<div class="demo-result demo-result-ok"><div class="demo-result-title">🎓 PASSED - ' + examCorrect + ' / 25</div><div class="demo-result-detail">You did not just read about Bitcoin. You understand it - and you proved it. Mint your certificate below.</div></div>';
    document.getElementById('certArea').classList.remove('hidden');
    renderFinish(); setTimeout(checkCompletion, 1800);
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) for(let k = 0; k < 20; k++) setTimeout(function(){ spawnCoin(); }, k * 80);
  } else {
    const secs = Array.from(new Set(examMissed));
    r.innerHTML = '<div class="demo-result demo-result-fail"><div class="demo-result-title">' + examCorrect + ' / 25 - not yet</div><div class="demo-result-detail">You need 20. This is a study plan, not a verdict. Revisit the lessons below, then try again - unlimited attempts.</div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:12px;">'
      + secs.map(function(sc){ return '<button class="demo-btn demo-btn-ghost" style="width:auto;font-size:13px;padding:8px 14px;" onclick="showSection(\'' + sc + '\')">' + (sectionNames[sc] || sc) + '</button>'; }).join('')
      + '</div><button class="demo-btn demo-btn-orange" style="margin-top:14px;" onclick="examStart()">Try again</button></div>';
  }
}
function examStart(){
  examQs = examBuildPool(); examIdx = 0; examCorrect = 0; examMissed = [];
  document.getElementById('examIntro').classList.add('hidden');
  document.getElementById('examResult').classList.add('hidden');
  document.getElementById('certArea').classList.add('hidden');
  document.getElementById('examArea').classList.remove('hidden');
  examRenderQ();
}
document.getElementById('examStartBtn')?.addEventListener('click', examStart);
(function(){
  try {
    const prev = JSON.parse(localStorage.getItem('abc_exam_v1') || 'null');
    if(prev && prev.passed){
      const el = document.getElementById('examPrevResult');
      if(el) el.innerHTML = 'You passed on ' + prev.date + ' with ' + prev.score + '/25. Retake any time, or scroll down to re-mint your certificate.';
      document.getElementById('certArea')?.classList.remove('hidden');
    }
  } catch(e){}
})();
// ── Certificate ──
async function certMint(){
  const name = (document.getElementById('certName').value || 'A Curious Student').trim().substring(0, 40);
  let score = 25, dateStr = new Date().toISOString().slice(0,10);
  try { const prev = JSON.parse(localStorage.getItem('abc_exam_v1') || 'null'); if(prev){ score = prev.score; dateStr = prev.date; } } catch(e){}
  let blockH = null;
  try {
    const res = await fetch('https://mempool.space/api/blocks/tip/height');
    blockH = Number(await res.json());
  } catch(e){
    const el = document.getElementById('blockHeight');
    if(el && /\d/.test(el.textContent)) blockH = parseInt(el.textContent.replace(/,/g,''), 10);
  }
  const pay = engage.journey, all = courseState();
  const certId = sha256Hex('a-bit-curious|' + name + '|' + dateStr + '|' + score + '/25|block:' + (blockH || 'unknown') + (pay.block ? '|payment:' + pay.txid + '|mined:' + (pay.blockHash || '') : ''));
  const cv = document.getElementById('certCanvas');
  const c = cv.getContext('2d');
  // Background
  c.fillStyle = '#0b0b18'; c.fillRect(0, 0, 1200, 850);
  const grad = c.createRadialGradient(600, 340, 60, 600, 400, 700);
  grad.addColorStop(0, 'rgba(245,158,11,0.14)'); grad.addColorStop(1, 'rgba(245,158,11,0)');
  c.fillStyle = grad; c.fillRect(0, 0, 1200, 850);
  c.strokeStyle = '#f59e0b'; c.lineWidth = 3; c.strokeRect(30, 30, 1140, 790);
  c.strokeStyle = 'rgba(245,158,11,0.3)'; c.lineWidth = 1; c.strokeRect(42, 42, 1116, 766);
  c.textAlign = 'center';
  c.fillStyle = '#f59e0b'; c.font = 'bold 90px Georgia, serif'; c.fillText('₿', 600, 155);
  c.fillStyle = '#7878a0'; c.font = '600 20px Syne, sans-serif'; c.fillText('A  B I T  C U R I O U S', 600, 205);
  c.fillStyle = '#f5f5fa'; c.font = 'bold 44px Syne, sans-serif'; c.fillText('Certificate of Completion', 600, 280);
  c.fillStyle = '#7878a0'; c.font = '18px Inter, sans-serif'; c.fillText('This certifies that', 600, 350);
  c.fillStyle = '#fcd34d'; c.font = 'bold 58px Syne, sans-serif'; c.fillText(name, 600, 425);
  c.fillStyle = '#b8b8d8'; c.font = '19px Inter, sans-serif';
  c.fillText(all.complete ? 'took a payment from a key to a block,' : 'passed the final exam of the interactive course', 600, 475);
  c.fillText(all.complete ? 'and passed the final exam on money and Bitcoin.' : 'on money and Bitcoin.', 600, 503);
  c.fillStyle = '#f59e0b'; c.font = 'bold 24px Space Mono, monospace';
  c.fillText('Final exam: ' + score + ' / 25', 600, 550);
  // The learner's own payment: key, payment and block, linked
  if(pay.address && pay.txid && pay.block){
    const part = [['YOUR KEY', short(pay.address, 7)], ['YOUR PAYMENT', short(pay.txid, 7)], ['YOUR BLOCK', pay.blockHash ? short(pay.blockHash, 7) : 'mined']];
    c.strokeStyle = 'rgba(245,158,11,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(395, 625); c.lineTo(435, 625); c.moveTo(765, 625); c.lineTo(805, 625); c.stroke();
    part.forEach(function(p, i){
      const x = 230 + i * 370;
      c.fillStyle = 'rgba(245,158,11,0.07)'; c.strokeStyle = 'rgba(245,158,11,0.45)'; c.lineWidth = 1.5; c.fillRect(x - 165, 580, 330, 90); c.strokeRect(x - 165, 580, 330, 90);
      const art = sha256Hex([pay.address, pay.txid, pay.blockHash || 'mined'][i]);
      for(let gy = 0; gy < 7; gy++) for(let gx = 0; gx < 4; gx++){
        const v = parseInt(art[gy * 4 + gx], 16); if(v < 8) continue;
        c.fillStyle = v > 12 ? '#fcd34d' : v > 10 ? '#d97706' : '#f59e0b';
        c.fillRect(x - 151 + gx * 9, 594 + gy * 9, 9, 9); c.fillRect(x - 151 + (6 - gx) * 9, 594 + gy * 9, 9, 9);
      }
      c.textAlign = 'left'; c.fillStyle = '#b8b8d8'; c.font = '14px Space Mono, monospace'; c.fillText(p[0], x - 72, 618);
      c.fillStyle = '#fcd34d'; c.font = 'bold 18px Space Mono, monospace'; c.fillText(p[1], x - 72, 645); c.textAlign = 'center';
    });
  }
  c.fillStyle = '#7878a0'; c.font = '17px Space Mono, monospace';
  c.fillText(dateStr + (blockH ? '  ·  issued at Bitcoin block ' + blockH.toLocaleString() : ''), 600, 712);
  c.fillStyle = '#4a4a6a'; c.font = '13px Space Mono, monospace';
  c.fillText('Certificate ID (SHA-256): ' + certId.substring(0, 40), 600, 740);
  c.fillText(certId.substring(40) + '  ·  www.a-bit-curious.com', 600, 762);
  document.getElementById('certOutput').classList.remove('hidden');
  document.getElementById('certHash').textContent = certId;
  document.getElementById('certBlockNote').textContent = blockH ? ' (issued at Bitcoin block ' + blockH.toLocaleString() + ').' : '.';
  cv.scrollIntoView({behavior: 'smooth', block: 'center'});
}
document.getElementById('certMintBtn')?.addEventListener('click', certMint);
document.getElementById('certDownloadBtn')?.addEventListener('click', function(){
  const a = document.createElement('a');
  a.download = 'a-bit-curious-certificate.png';
  a.href = document.getElementById('certCanvas').toDataURL('image/png');
  a.click();
});

// ── Wallet decision tree (Your First $10) ──
(function(){
  const tree = document.getElementById('wdTree');
  if(!tree) return;
  const QS = [
    {q:'How much bitcoin will this wallet eventually hold?', opts:[{t:'Pocket money (under $100)', v:'small'},{t:'Real savings ($100 - $5,000)', v:'mid'},{t:'Serious wealth (over $5,000)', v:'large'}]},
    {q:'How would you describe your comfort with technology?', opts:[{t:'Hold my hand, please', v:'easy'},{t:'I can follow instructions carefully', v:'ok'}]},
    {q:'How often will you send or spend from it?', opts:[{t:'Regularly', v:'often'},{t:'Rarely - mostly holding', v:'rarely'}]}
  ];
  const answers = [];
  function recommend(){
    const [amt, tech, freq] = answers;
    let title, body;
    if(amt === 'small'){
      title = 'A reputable custodial app (training wheels)';
      body = 'For pocket money, a major regulated exchange app or a Lightning wallet is fine - the convenience outweighs the custody risk at this size. Graduate to self-custody as the amount grows.';
    } else if(amt === 'large'){
      title = 'A hardware wallet (cold storage)';
      body = 'At this size, keys belong offline on a dedicated signing device from a well-known maker (Coldcard, Trezor, and similar - none of them sponsor this site). Above roughly $50k, research multisig or collaborative custody so no single mistake is fatal.';
    } else if(freq === 'rarely' || tech === 'ok'){
      title = 'A hardware wallet, or a well-known software wallet';
      body = 'Real savings deserve real keys. A hardware wallet is the gold standard; a long-established open-source software wallet on a clean phone is an acceptable step while you learn. Never a browser extension full of tokens.';
    } else {
      title = 'A well-known open-source software wallet';
      body = 'A mobile wallet with a strong reputation and years of history gives you true self-custody with an approachable interface. Write the seed on paper, and plan to add a hardware wallet as the balance grows.';
    }
    const r = document.getElementById('wdResult');
    r.classList.remove('hidden');
    r.className = 'demo-result demo-result-ok';
    r.innerHTML = '<div class="demo-result-title" style="font-size:17px;">Recommended: ' + title + '</div><div class="demo-result-detail">' + body + '</div>'
      + '<button class="demo-btn demo-btn-ghost" style="margin-top:12px;font-size:13px;" onclick="wdRestart()">Answer again</button>';
  }
  let step = 0;
  function render(){
    const q = QS[step];
    tree.innerHTML = '<div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:12px;">' + q.q + '</div>'
      + '<div style="display:grid;gap:8px;">' + q.opts.map(function(o, i){ return '<button class="demo-btn demo-btn-ghost wd-opt" data-i="' + i + '" style="font-size:13px;padding:12px 14px;text-align:left;justify-content:flex-start;">' + o.t + '</button>'; }).join('') + '</div>';
    tree.querySelectorAll('.wd-opt').forEach(function(b){
      b.addEventListener('click', function(){
        answers[step] = q.opts[parseInt(b.dataset.i)].v;
        step++;
        if(step < QS.length) render(); else { tree.innerHTML = ''; recommend(); }
      });
    });
  }
  window.wdRestart = function(){
    step = 0; answers.length = 0;
    document.getElementById('wdResult').classList.add('hidden');
    render();
  };
  render();
})();
// ── Withdrawal checklist ──
(function(){
  const box = document.getElementById('wdChecklist');
  if(!box) return;
  const items = [
    'Send a SMALL test amount first, always',
    'Verify the first 6 and last 6 characters of the address after pasting',
    'Seed phrase is on paper or metal - never photographed, never typed online',
    'One trusted person knows WHERE my backup lives (not what it says)',
    'I am not rushing. Nobody is pressuring me to move fast'
  ];
  let done = 0;
  items.forEach(function(t){
    const d = document.createElement('div');
    d.className = 'demo-coin';
    d.innerHTML = '<div style="font-size:18px;" class="wdc-mark">⬜</div><div style="flex:1;font-size:13px;color:var(--text2);line-height:1.5;">' + t + '</div>';
    d.addEventListener('click', function(){
      const m = d.querySelector('.wdc-mark');
      const checked = m.textContent === '✅';
      m.textContent = checked ? '⬜' : '✅';
      d.classList.toggle('selected', !checked);
      done += checked ? -1 : 1;
      document.getElementById('wdChecklistDone').textContent = done === items.length ? 'All five, every time, forever. That is the whole discipline.' : '';
    });
    box.appendChild(d);
  });
})();
// ── Scam drill ──
(function(){
  const game = document.getElementById('scamGame');
  if(!game) return;
  const MSGS = [
    {from:'SMS from +1 (838) 555-0147', msg:'Coinbase Alert: A withdrawal of 0.85 BTC has been initiated. If this was NOT you, call our fraud line immediately: +1-888-555-0122', scam:true, why:'Exchanges do not text phone numbers to call. The "fraud line" is the scammer, who will walk you into moving coins to a "safe" wallet they control. Urgency + phone number = scam.'},
    {from:'Popup after a wallet app update', msg:'Security update complete. Please re-validate your wallet by entering your 12-word recovery phrase below.', scam:true, why:'Nothing legitimate EVER asks for the seed phrase. Not updates, not support, not validation. This is rule number one, and it has no exceptions.'},
    {from:'Email from your exchange', msg:'New sign-in to your account from Chrome on Windows, Berlin, Germany. If this was you, no action is needed. If not, review your account security in the app.', scam:false, why:'Legitimate: purely informational, demands nothing, contains no link to click or number to call, and directs you to open the app YOURSELF. Still - go to the app directly, never through email links.'},
    {from:'YouTube live stream: "Tesla Event 2026"', msg:'LIVE GIVEAWAY: Elon is doubling all Bitcoin sent to the address below for the next 20 minutes. Send 0.1 BTC, receive 0.2 BTC back. Verified by Tesla.', scam:true, why:'The giveaway doubler is the single most profitable Bitcoin scam in history. Nobody doubles money. The countdown exists to stop you from thinking.'},
    {from:'X/Twitter DM', msg:'Hello, I am from Ledger Support. We detected an issue syncing your device. Please connect your wallet at ledger-sync-portal.com so we can resolve it for you.', scam:true, why:'Support never contacts you first, and wallet makers never need you to "connect" anywhere. The site harvests everything you enter.'},
    {from:'Your wallet app changelog', msg:'Version 2.4: improved fee estimation for high-congestion periods, two bug fixes, updated translations.', scam:false, why:'Legitimate: a boring changelog inside the app you installed, asking for nothing. Boring is what real software sounds like.'},
    {from:'Your own screen, mid-transaction', msg:'You copied bc1q7x2f...k9d4 from your exchange, but the address field shows bc1qm3rp...w2z8 after pasting.', scam:true, why:'Clipboard malware silently swaps addresses as you paste. This is why the checklist says verify first 6 and last 6 characters, every single time.'},
    {from:'WhatsApp, after two weeks of friendly chat', msg:'You are so easy to talk to! By the way, my aunt runs a private crypto trading desk - I have made 40% monthly. I could get you access if you want, minimum is only $2,000.', scam:true, why:'This is pig butchering: weeks of manufactured friendship, then an "exclusive platform" that shows fake profits until you try to withdraw. It steals more per victim than any other scam.'}
  ];
  let i = 0;
  const show = function(open){
    const m = MSGS[i], last = i === MSGS.length - 1;
    game.innerHTML = '<div class="lv"><p class="lv-go">Message ' + (i + 1) + ' of ' + MSGS.length + '. Decide what you would do, then look.</p>'
      + '<div class="sd-from">' + m.from + '</div><div class="sd-msg">' + m.msg + '</div>'
      + (open ? '<p class="lv-say ' + (m.scam ? 'bad' : 'good') + '" tabindex="-1"><b>' + (m.scam ? 'Scam.' : 'Genuine.') + '</b> ' + m.why.replace(/^Legitimate: /, '').replace(/^./, function(c){ return c.toUpperCase(); }) + '</p>' : '')
      + '<div class="lv-btns"><button type="button" class="lv-btn">' + (!open ? 'Show me' : last ? 'Back to the first' : 'Next message') + '</button></div></div>';
    game.querySelector('.lv-btn').addEventListener('click', function(){
      if(open) i = last ? 0 : i + 1;
      show(!open);
      const f = game.querySelector('.lv-say') || game.querySelector('.lv-btn'); f.focus({preventScroll: true});
    });
  };
  show(false);
})();

// ── Debt by administration chart (Full Faith & Credit) ──
(function(){
  const chart = document.getElementById('debtPartyChart');
  if(!chart) return;
  // Gross federal debt in $T at fiscal-year ends spanning each term (Treasury Historical Debt Outstanding)
  const PRES = [
    {name:'Reagan', party:'R', years:'1981-89', added: 1.86, pct: 186, crisis: 0},
    {name:'Bush Sr.', party:'R', years:'1989-93', added: 1.55, pct: 54, crisis: 0},
    {name:'Clinton', party:'D', years:'1993-01', added: 1.40, pct: 32, crisis: 0},
    {name:'Bush Jr.', party:'R', years:'2001-09', added: 6.10, pct: 105, crisis: 0.7, note:'2008 bank rescue'},
    {name:'Obama', party:'D', years:'2009-17', added: 8.33, pct: 70, crisis: 1.5, note:'GFC stimulus + response'},
    {name:'Trump', party:'R', years:'2017-21', added: 8.19, pct: 40, crisis: 3.5, note:'COVID relief bills'},
    {name:'Biden', party:'D', years:'2021-25', added: 7.79, pct: 27, crisis: 1.9, note:'COVID relief (ARPA)'}
  ];
  const COLORS = {R:'#f87171', D:'#60a5fa'};
  function render(adjusted){
    const vals = PRES.map(function(p){ return adjusted ? p.added - p.crisis : p.added; });
    const max = Math.max.apply(null, vals);
    chart.innerHTML = '';
    PRES.forEach(function(p, i){
      const v = vals[i];
      const row = document.createElement('div');
      row.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px;">'
        + '<span><strong style="color:' + COLORS[p.party] + ';">' + p.name + '</strong> <span style="color:var(--muted);font-size:13px;">(' + (p.party === 'R' ? 'Republican' : 'Democrat') + ', ' + p.years + ')</span></span>'
        + '<span style="font-family:Space Mono,monospace;color:' + COLORS[p.party] + ';font-weight:700;">+$' + v.toFixed(2) + 'T <span style="color:var(--muted);font-weight:400;font-size:13px;">(+' + p.pct + '%)</span></span></div>'
        + '<div style="height:14px;border-radius:7px;background:rgba(255,255,255,0.05);overflow:hidden;">'
        + '<div style="height:100%;border-radius:7px;width:' + (v / max * 100).toFixed(1) + '%;background:' + COLORS[p.party] + ';opacity:0.85;transition:width .5s cubic-bezier(.4,0,.2,1);"></div></div>'
        + (adjusted && p.crisis ? '<div style="font-size:13px;color:var(--muted);margin-top:2px;">excludes ~$' + p.crisis.toFixed(1) + 'T ' + p.note + '</div>' : '');
      chart.appendChild(row);
    });
    // In-progress term
    const cur = document.createElement('div');
    cur.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px;">'
      + '<span><strong style="color:' + COLORS.R + ';">Trump (2nd term)</strong> <span style="color:var(--muted);font-size:13px;">(Republican, 2025- )</span></span>'
      + '<span style="font-family:Space Mono,monospace;color:var(--muted);font-size:13px;">in progress - watch the clock above</span></div>'
      + '<div style="height:14px;border-radius:7px;background:rgba(255,255,255,0.05);border:1px dashed rgba(248,113,113,0.5);"></div>';
    chart.appendChild(cur);
    // Party tallies over completed terms since 1981 (24 years each)
    const rTotal = PRES.filter(function(p){ return p.party === 'R'; }).reduce(function(t, p){ return t + (adjusted ? p.added - p.crisis : p.added); }, 0);
    const dTotal = PRES.filter(function(p){ return p.party === 'D'; }).reduce(function(t, p){ return t + (adjusted ? p.added - p.crisis : p.added); }, 0);
    document.getElementById('debtPartyTally').innerHTML =
      '<div style="padding:14px;border-radius:12px;background:rgba(248,113,113,0.07);border:1px solid rgba(248,113,113,0.3);text-align:center;">'
      + '<div style="font-size:13px;color:var(--muted);">Republican presidents, 24 years</div>'
      + '<div style="font-family:Space Mono,monospace;font-size:22px;font-weight:700;color:#f87171;">+$' + rTotal.toFixed(1) + 'T</div></div>'
      + '<div style="padding:14px;border-radius:12px;background:rgba(96,165,250,0.07);border:1px solid rgba(96,165,250,0.3);text-align:center;">'
      + '<div style="font-size:13px;color:var(--muted);">Democratic presidents, 24 years</div>'
      + '<div style="font-family:Space Mono,monospace;font-size:22px;font-weight:700;color:#60a5fa;">+$' + dTotal.toFixed(1) + 'T</div></div>';
  }
  const allBtn = document.getElementById('debtAllBtn');
  const adjBtn = document.getElementById('debtAdjBtn');
  allBtn.addEventListener('click', function(){ allBtn.classList.add('active'); adjBtn.classList.remove('active'); render(false); });
  adjBtn.addEventListener('click', function(){ adjBtn.classList.add('active'); allBtn.classList.remove('active'); render(true); });
  render(false);
})();

// ═══════════════════════════════════════
//   INIT (deep link routing)
// ═══════════════════════════════════════
// Back/forward navigation: re-render the section the hash points at
window.addEventListener('popstate', function(){
  const sec = location.hash.slice(1);
  if(sectionOrder.includes(sec) && sec !== currentSection){
    abcRoutingInitial = true; // hash already matches target - don't push a duplicate history entry
    showSection(sec);
  }
});
// First render: URL hash wins, then last visited lesson, then welcome
(function(){
  const fromHash = location.hash.slice(1);
  const initial = sectionOrder.includes(fromHash) ? fromHash
    : (abcLastSection && sectionOrder.includes(abcLastSection) ? abcLastSection : 'welcome');
  currentSection = initial; // instant render, skip the transition animation on load
  showSection(initial);
})();

// ── Bibliography reference link handler ──
// Intercept clicks on [N] superscript links, switch to bibliography section, then scroll to ref
document.addEventListener('click', function(e){
  var link = e.target.closest('a[href^="#ref-"]');
  if(!link) return;
  e.preventDefault();
  var refId = link.getAttribute('href').slice(1); // "ref-1"
  showSection('bibliography');
  // Wait for section to become visible, then scroll to the reference
  requestAnimationFrame(function(){
    setTimeout(function(){
      var el = document.getElementById(refId);
      if(el){
        el.scrollIntoView({behavior:'smooth', block:'center'});
        // Flash highlight
        el.style.transition = 'background 0.3s, border-color 0.3s';
        el.style.background = 'rgba(245,158,11,0.15)';
        el.style.borderColor = 'var(--orange)';
        setTimeout(function(){
          el.style.background = '';
          el.style.borderColor = '';
        }, 2000);
      }
    }, 100);
  });
});

/* ═══ Am I Too Late? - Interactive Market Cap Calculator ═══ */
(function(){
  // Live values with dated fallbacks (see liveBtc in js/engage.js)
  function live(){ return window.liveBtc ? window.liveBtc() : {price: 74000, supply: 20112500}; }
  const ASSETS = {gold:18_000_000_000_000, realEstate:100_000_000_000_000, bonds:130_000_000_000_000, art:6_000_000_000_000};

  function fmt$(n){
    if(n>=1e12) return '$'+(n/1e12).toFixed(1)+'T';
    if(n>=1e9) return '$'+(n/1e9).toFixed(0)+'B';
    return '$'+n.toLocaleString('en-US');
  }

  function updateCalc(){
    var gp=+document.getElementById('goldCapture').value;
    var rp=+document.getElementById('realEstateCapture').value;
    var bp=+document.getElementById('bondsCapture').value;
    var ap=+document.getElementById('artCapture').value;
    document.getElementById('goldPctLabel').textContent=gp+'%';
    document.getElementById('realEstatePctLabel').textContent=rp+'%';
    document.getElementById('bondsPctLabel').textContent=bp+'%';
    document.getElementById('artPctLabel').textContent=ap+'%';
    var captured=ASSETS.gold*(gp/100)+ASSETS.realEstate*(rp/100)+ASSETS.bonds*(bp/100)+ASSETS.art*(ap/100);
    var lv=live();
    var impliedMcap=lv.price*lv.supply+captured;
    var impliedPrice=Math.round(impliedMcap/lv.supply);
    var multiple=(impliedPrice/lv.price).toFixed(1);
    document.getElementById('impliedMarketCap').textContent=fmt$(impliedMcap);
    document.getElementById('impliedPrice').textContent='$'+impliedPrice.toLocaleString('en-US');
    document.getElementById('impliedMultiple').textContent=multiple+'x';
    var multEl=document.getElementById('impliedMultiple');
    if(parseFloat(multiple)>=5) multEl.style.color='#4ade80';
    else if(parseFloat(multiple)>=2) multEl.style.color='var(--orange-bright)';
    else multEl.style.color='var(--orange)';
  }

  window.setScenario=function(g,r,b,a){
    document.getElementById('goldCapture').value=g;
    document.getElementById('realEstateCapture').value=r;
    document.getElementById('bondsCapture').value=b;
    document.getElementById('artCapture').value=a;
    updateCalc();
  };

  window.updateCaptureCalc = updateCalc;
  ['goldCapture','realEstateCapture','bondsCapture','artCapture'].forEach(function(id){
    var el=document.getElementById(id);
    if(el) el.addEventListener('input',updateCalc);
  });
})();

// ═══════════════════════════════════════
//   OFFLINE SUPPORT
// ═══════════════════════════════════════
if('serviceWorker' in navigator && location.protocol === 'https:'){
  window.addEventListener('load', function(){ navigator.serviceWorker.register('/sw.js').catch(function(){}); });
}
