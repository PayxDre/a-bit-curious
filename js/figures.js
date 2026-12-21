// Phone versions of the wide lesson pictures. The desktop SVGs are 800 units
// across, so their labels shrink to a few pixels on a phone. Below 640px the
// CSS hides the SVG and shows one of these instead.
(function(){
  // Box: 'text', ['text', 'small print'] or ['text', 'small print', 'good' | 'bad']
  const flow = function(title, boxes, note){ return {kind: 'flow', title: title, boxes: boxes, note: note}; };
  const vs = function(title, boxes, note){ return {kind: 'vs', title: title, boxes: boxes, note: note}; };
  const grid = function(title, boxes, note){ return {kind: 'grid', title: title, boxes: boxes, note: note}; };
  const big = function(title, value, note){ return {kind: 'big', title: title, value: value, note: note}; };

  const FIGURES = {
    money: flow('The evolution of money', ['Shells', 'Coins', 'Gold', 'Paper', ['?', 'what is next']]),
    inflation: big('Purchasing power of the 1913 dollar lost so far', '97%', '$1 from 1913 buys about 3 cents of goods today.'),
    faithcredit: vs('US budget, fiscal 2024', [['$4.9T', 'collected in taxes', 'good'], ['$6.7T', 'spent', 'bad']], 'The $1.8T gap was borrowed, on top of a debt that now exceeds $40 trillion.'),
    year1971: vs('Since the gold window closed in 1971', [['Productivity', 'kept climbing', 'good'], ['Hourly pay', 'fell far behind', 'bad']]),
    deflation: vs('The invisible war', [['Technology', 'pushes prices down', 'good'], ['Money printing', 'pushes prices up', 'bad']]),
    fiatgraveyard: flow('How a currency dies', ['Trusted', 'Printed', 'Debased', ['Abandoned', '', 'bad']], 'Weimar Germany, Hungary, Zimbabwe and Venezuela all walked this path.'),
    pizza: flow('Cutting is not baking', ['2 slices', '4 slices', '8 slices', ['Same pizza', '', 'good']], '1 bitcoin divides into 100,000,000 satoshis.'),
    digimoney: grid('The road to Bitcoin', [['DigiCash', '1989, went bankrupt', 'bad'], ['e-gold', '1996, prosecuted', 'bad'], ['Hashcash', '1997, spam filter only'], ['b-money', '1998, never built'], ['Bit Gold', '1998, never built'], ['Bitcoin', '2009, still running', 'good']]),
    satoshi: grid('What we know about Satoshi', [['~1.1M BTC', 'never moved'], ['April 2011', 'last known message'], ['0', 'confirmed identities'], ['0', 'special powers', 'good']]),
    altcoins: grid('Who can change the rules?', [['Bitcoin', 'no one alone', 'good'], ['Ethereum', 'reversed a hack in 2016', 'bad'], ['XRP', 'pre-mined by founders', 'bad'], ['USDT', 'issuer can freeze', 'bad']]),
    powvpos: vs('Two ways to secure a network', [['Proof of work', 'Spend energy. Holding coins gives no vote.'], ['Proof of stake', 'Lock up coins. More coins, more say.']]),
    myths: grid('Six claims to test', ['No value', 'Only criminals', 'Wastes energy', 'Too volatile', 'Will be banned', 'No yield']),
    quantum: vs('Quantum computers', [['Today', 'about 1,000 noisy qubits'], ['Needed', 'around 1,500 near-perfect logical qubits']], 'Each logical qubit needs many physical ones, so the gap is very large.'),
    goldvsbtc: vs('Old hard money, new hard money', [['Gold', '5,000 years of history'], ['Bitcoin', '17 years of history']]),
    adoption: flow('Who joined, in order', ['Individuals', 'Merchants', ['El Salvador', '2021'], ['Companies', ''], ['Spot ETFs', '2024']]),
    wallets: grid('Where your keys can live', [['Hardware', 'most secure', 'good'], ['Software', 'most convenient'], ['Paper', 'offline backup'], ['Exchange', 'not your keys', 'bad']]),
    exchanges: flow('What an exchange does', ['Dollars', 'Exchange', 'Bitcoin', ['Your wallet', 'do not skip this', 'good']]),
    sending: flow('A payment', ['You', ['Network', 'minutes, not days'], 'Anyone'], 'Any amount, to any country, on any day.'),
    security: grid('What you are up against', [['Phishing', '', 'bad'], ['Scams', '', 'bad'], ['Seed on paper', '', 'good'], ['Two-factor login', '', 'good']]),
    network: grid('Every node is equal', [['No server', 'to switch off'], ['No office', 'to raid'], ['No boss', 'to pressure'], ['Many nodes', 'in 100+ countries', 'good']]),
    node: flow('What a node does', ['New block', 'Check every rule', ['Accept', 'or reject', 'good']], 'Every node repeats this check for itself.'),
    mining: flow('Trillions of guesses', [['a4f8c2...', 'no', 'bad'], ['7b3e91...', 'no', 'bad'], ['0000000...', 'yes', 'good']], 'The winner earns 3.125 BTC plus fees.'),
    blockchain: flow('Each block holds the last one\'s fingerprint', ['Block 1', 'Block 2', 'Block 3', 'Block 4'], 'Change block 1 and every block after it breaks.'),
    blocks: grid('Inside a block', [['Header', '80 bytes, links to the last block'], ['Merkle root', 'fingerprint of all payments'], ['Coinbase', 'the miner\'s reward'], ['Payments', 'usually thousands']]),
    difficulty: vs('Every 2,016 blocks', [['Too fast?', 'puzzle gets harder'], ['Too slow?', 'puzzle gets easier']], 'The target is one block every 10 minutes.'),
    attackvectors: grid('Four ways to attack', [['51% attack', 'costs billions'], ['Fake nodes', 'gain no power'], ['Software bug', 'happened in 2010, fixed'], ['Government', 'miners relocate']]),
    transactions: flow('Life of a payment', ['Sign', ['Wait', 'in the mempool'], ['Block', 'a miner picks it'], ['Final', 'after about 6 blocks', 'good']]),
    outputs: flow('Spending works like cash', [['1.2 BTC', 'one coin, spent whole'], ['0.8 + 0.4 BTC', 'payment + your change', 'good']], 'The miner\'s fee is left out here to keep it simple.'),
    locks: flow('Unlocking a coin', [['Lock', 'whose key fits?'], ['Signature', 'your proof'], ['Spent', '', 'good']]),
    keys: flow('One direction only', ['Random number', ['Private key', 'never share', 'bad'], ['Public key', ''], ['Address', 'share freely', 'good']]),
    privatekeys: big('Possible private keys', '2<sup>256</sup>', 'More than the atoms in our galaxy.'),
    publickeys: flow('Easy forward, not feasible back', [['Private key', 'secret', 'bad'], 'Curve math', ['Public key', 'safe to share', 'good']]),
    signatures: flow('Sign, then check', [['Payment + private key', 'you'], 'Signature', ['Valid', 'checked with your public key', 'good']], 'The private key is never revealed.'),
    consensus: vs('Two kinds of upgrade', [['Soft fork', 'old nodes still work', 'good'], ['Hard fork', 'splits off a new chain', 'bad']]),
    lightning: vs('Two layers', [['Main chain', 'slow, final, very secure'], ['Lightning', 'instant, tiny fees']], 'Lightning channels open and close on the main chain.'),
    toolate: vs('Share of the world\'s stored wealth', [['Under 0.2%', 'bitcoin'], ['~$900T', 'property, bonds, stocks and gold']]),
    perspective: vs('Two kinds of money', [['Inflating', 'savings shrink each year', 'bad'], ['Fixed supply', 'savings can keep their value', 'good']]),
    lore: flow('Milestones', [['2009', 'genesis'], ['2010', 'pizza'], ['2012', 'first halving'], ['2017', 'SegWit'], ['2021', 'El Salvador'], ['2024', 'ETFs']]),
    bibliography: flow('The rule for this page', ['Do not trust', ['Verify', '', 'good']])
  };

  const box = function(b){
    const p = Array.isArray(b) ? b : [b];
    return '<div class="fig-b' + (p[2] ? ' fig-' + p[2] : '') + '">' + p[0] + (p[1] ? '<small>' + p[1] + '</small>' : '') + '</div>';
  };
  Object.keys(FIGURES).forEach(function(id){
    const sec = document.getElementById('sec-' + id);
    const svg = sec && sec.querySelector('svg[viewBox^="0 0 800 "]');
    if(!svg) return;
    const f = FIGURES[id];
    const body = f.kind === 'big' ? '<div class="fig-big">' + f.value + '</div>'
      : '<div class="fig-' + f.kind + '">' + f.boxes.map(box).join(f.kind === 'flow' ? '<span class="fig-a" aria-hidden="true">&rarr;</span>' : '') + '</div>';
    const el = document.createElement('div');
    el.className = 'fig-m';
    el.innerHTML = '<div class="fig-t">' + f.title + '</div>' + body + (f.note ? '<div class="fig-n">' + f.note + '</div>' : '');
    svg.parentElement.classList.add('fig-d');
    svg.parentElement.insertAdjacentElement('afterend', el);
  });
})();
