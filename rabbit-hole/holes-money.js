// Down the Rabbit Hole: money, what makes it good, and who gets to print it.
// Loads first, so it also defines the two helpers the other files use.
//
// hole(id, pull, question, text, next, extra)
//   pull   1 to 100, a first guess at how many people chase the thought; it sets the width
//   text   paragraphs split by blank lines; a paragraph starting with ## is a subheading
//   next   ids this hole opens onto
//   extra  {lesson: 'slug'} and/or {further: [url, label]}
// deeper(id, parent, question, text, sideways, extra)
//   one narrower question under a parent. Its pull is 0.62 of the parent's, and it is
//   added to the parent's next list for you.
'use strict';
const HOLES = {};
const LATER = [];
function hole(id, pull, q, text, next, extra){
  if(HOLES[id]) throw new Error('Two holes share the id ' + id);
  HOLES[id] = Object.assign({ id: id, pull: pull, q: q, text: text.trim(), next: (next || '').split(' ').filter(Boolean) }, extra);
}
function deeper(id, parent, q, text, sideways, extra){
  hole(id, 0, q, text, sideways, extra);
  LATER.push([id, parent]);
}

hole('what-is-money', 100, 'What is money?', `
Money is the thing people accept when they do not want the thing itself. You take dollars for a day of work because you expect a grocer to take them tomorrow, and the grocer takes them because the farmer will. The chain of expectation is what makes it money.

That sounds flimsy, but it has a hard rule underneath. Whatever people pass along has to still be worth something when they pass it. So over time they drift toward goods that are difficult to produce, that do not rot, and that can be split and checked. Shells, salt, silver and gold all had a turn.

## What it does for you

Money lets you finish a trade in two halves. You sell now, and you buy later, from a stranger, somewhere else. The gap between the halves is where your savings live, and it is where a bad money robs you.

## What it is made of

Anything. The material matters only because it decides who can make more. A gold coin asks a miner to dig. A dollar asks a committee to vote. A bitcoin asks for a place in a schedule that was fixed in 2009.
`, 'why-money three-jobs good-money used-as-money bitcoin-money inflation dollar', { lesson: 'money' });
deeper('state-or-commodity', 'what-is-money', 'Did a state invent money, or did a commodity win?', `
There are two old stories. In the first, told by Carl Menger in 1892, nobody invents money. Traders notice that some goods are easier to resell than others, they start accepting those goods even when they have no use for them, and one good wins.

In the second, associated with Georg Friedrich Knapp and later with the chartalists, money starts as a debt to a ruler. The king demands a tax in a certain token, so everyone needs the token.

The evidence supports pieces of both. Mesopotamian temples kept accounts in silver and barley long before coins existed. Gold and silver also crossed borders where no single ruler could tax anyone. A state can make a token circulate at home. It has a much harder time making a foreigner want it.
`, 'legal-tender why-money used-as-money');

hole('why-money', 70, 'Why does money exist?', `
Because trading without it takes too much luck. If you make shoes and want bread, you need a baker who happens to need shoes, in your size of order, today. Add a third good and the search gets worse.

Money removes the search. You sell shoes to whoever wants shoes, and you hold something every baker accepts. One price per good replaces a price for every pair of goods.

It also lets people specialize. Nobody becomes a full-time heart surgeon if the surgeon has to find a farmer who needs heart surgery before dinner. Most of the work people do now exists only because a stranger can pay for it with something that is good everywhere.
`, 'coincidence barter three-jobs stored-time medium');
deeper('barter-math', 'why-money', 'How fast does barter matching fall apart?', `
Count the prices. With 10 goods and no money, every pair of goods needs its own exchange rate, and there are 45 pairs. With 100 goods there are 4,950. With 1,000 goods there are 499,500. The formula is n times (n minus 1), divided by 2.

With money, 1,000 goods need 999 prices, each quoted in the money.

Matching people is worse than matching prices. If one person in a hundred wants what you have, and one in a hundred has what you want, then about one in ten thousand is both. Every extra condition, such as today, or in this town, multiplies the odds down again. A market does not have to be large before the match you need is simply not there.
`, 'coincidence unit');

hole('coincidence', 46, 'What is the double coincidence of wants?', `
It is the condition barter needs: I want what you have at the same moment that you want what I have. Both halves have to be true, for the same amount, in the same place.

Either half alone is common. Together they are rare, and they get rarer as people specialize. A village where everyone farms can swap grain for eggs. A city of violin makers, plumbers and dentists cannot.

Money splits the coincidence in two. You need one person who wants what you sell, and later a different person who sells what you want. Neither has to know about the other.
`, 'barter why-money medium');
deeper('jevons', 'coincidence', 'Who named the double coincidence?', `
The English economist William Stanley Jevons, in Money and the Mechanism of Exchange, published in 1875. He opened with a story about a French singer, Mademoiselle Zelie, who gave a concert in the Society Islands and was paid a third of the takings: pigs, turkeys, chickens, coconuts, and a great deal of fruit.

In Paris the haul would have been worth thousands of francs. On the island she could not eat it all or sell it, and she ended up feeding the fruit to the pigs.

She had been paid in full, in goods of real value, and she was no better off. Every good she held was worth something to somebody, and none of those people were standing in front of her.
`, 'barter salability');

hole('barter', 44, 'How did barter work?', `
You swap one good for another at a rate the two of you agree on. It works well when both sides know each other, meet often, and trade a short list of things. It still happens between neighbors, and between countries under sanctions.

It breaks on three problems. The match has to exist. The goods have to divide, and half a cow is a different product from a cow. And value has to survive the wait, which milk does not.

People got around these long before coins. They kept tabs, gave gifts that everyone understood would be returned, and used a few goods, such as grain or cattle, as a common yardstick even when no grain changed hands.
`, 'coincidence used-as-money why-money rai');
deeper('barter-history', 'barter', 'Was barter actually how early trade worked?', `
Probably far less than the textbooks say. The anthropologist Caroline Humphrey wrote in 1985 that no example of a pure barter economy had ever been described, let alone the emergence of money from one. David Graeber built much of his book Debt on that point.

Inside a village, people who know each other do not need to settle on the spot. They remember. You help with my roof, I owe you, and the whole village keeps the ledger in its head.

Barter shows up at the edges, between strangers who may never meet again and so cannot extend credit. That is also where hard money shows up. A memory-based ledger works up to the size of a group that can remember. Past that, you need something that settles the debt on its own.
`, 'rai-ledger coincidence state-or-commodity');

hole('three-jobs', 60, 'What are the three jobs of money?', `
Money is asked to do three things. It is a medium of exchange, which you hand over to buy. It is a unit of account, which prices are written in. And it is a store of value, which you hold until later.

The jobs can come apart. In a country with a failing currency, a shop may write prices in dollars, take local notes at the day's rate, and its owner may save in gold. Three jobs, three different things.

A money that does all three has a large advantage, because nobody has to convert between them. That is why the jobs tend to pull back together around whatever works best, and why a failing money loses them one at a time.
`, 'medium unit store good-money bitcoin-money');
deeper('first-job-lost', 'three-jobs', 'Which job does a failing money lose first?', `
Saving goes first. Once people expect a money to lose value, they still spend it, but they stop keeping it. They buy dollars, bricks, or a used car on payday.

Pricing goes second. When the numbers on the menu change every week, merchants start quoting in a steadier unit and converting at the till. Argentine property has been priced in US dollars for decades.

Payment goes last, because the law and the tax office prop it up, and because everyone is glad to hand off a note they do not want to hold. A currency can look busy in the shops long after everyone has stopped trusting it at home. Heavy use can even be a symptom, since notes that lose value every hour move very fast.
`, 'hyperinflation gresham store');

hole('medium', 40, 'What is a medium of exchange?', `
It is what changes hands. You accept it because you expect to pass it on, and you have no plan to eat it or wear it.

The quality that matters is how easily it can be sold again, to anyone, without taking a loss. Cigarettes did the job in prisoner of war camps. In 1945 the economist R. A. Radford described prices in his own camp rising when a cigarette shipment arrived and falling as the stock was smoked.

Those camps are a useful miniature. A good became money because everyone could resell it, and the price level moved with how much of it there was.
`, 'network-effect three-jobs portable fungible sending');
deeper('network-effect', 'medium', 'Why does the money people already take pull in the rest?', `
A telephone is useless if you own the only one, and more useful with each person who joins. Money works the same way. The best money to hold is the one the next person accepts, so each new user makes it a better choice for everyone else.

That has two effects. The leading money is very hard to dislodge, even when it is mediocre, because leaving it alone costs you every trade with everyone who stayed. And once people do start leaving, the same force runs in reverse, and it can run fast.

A newcomer therefore has to win somewhere first. Gold did it at borders, where no king's coin was trusted. Bitcoin did it among people who could not get a payment through any other way, or who had already watched their savings melt.
`, 'salability gresham bitcoin-money');

hole('unit', 38, 'What is a unit of account?', `
It is the measuring stick. A price, a salary, a loan and a tax bill are all written in some unit, and the unit lets you compare them.

You would not build a house with a ruler that shrank 3 percent a year. Businesses do the equivalent all the time. A profit of 5 percent in a year when the money lost 6 percent was a loss, and the books will still call it a profit, and the tax office will still tax it.

The unit is the last thing people notice, because everything they look at is already expressed in it. When the grocery bill goes up, it feels as though the groceries moved.
`, 'cpi broken-ruler three-jobs sats inflation');
deeper('gresham', 'unit', 'Why does bad money drive out good?', `
Only when the law says the two are equal. That condition is the part people forget. The rule is named after Sir Thomas Gresham, an adviser to Elizabeth I, though others had written it down before him, Copernicus among them.

Suppose an old silver coin and a new, thinner one must both be accepted as one shilling. You pay with the thin one and keep the heavy one. So does everyone else, and within a few years the good coins are in drawers, melted, or abroad.

Take away the fixed rate and it flips. If sellers may refuse the thin coin, or ask for more of them, the good money wins, because everyone wants to be paid in it. Good money loses its place in circulation when a law sets its price too low.
`, 'legal-tender clipping network-effect');

hole('store', 55, 'What is a store of value?', `
Something you can put away and come back to. A store of value has to survive two things: its own decay, and other people making more of it.

Food fails the first test. Most things fail the second. If an object becomes a popular way to save, its price rises, and the higher price pays people to produce more until the savers are diluted. A good store of value is one where the higher price does not bring much new supply.

When the money itself fails at this, people turn other things into savings accounts. They buy a second house, or shares, or art. The house then costs more than a place to live should, because part of the price is paying for the job money stopped doing.
`, 'monetary-premium scarce saving gold stock-flow shelter-screens');
deeper('monetary-premium', 'store', 'What is a monetary premium?', `
It is the part of a price that comes from people holding a thing as savings, on top of what it is worth to use. Gold has uses in jewelry and electronics. If those were the only reasons to own it, it would trade for far less than it does.

The premium can attach to anything scarce enough. City apartments carry some of it, which is why some stand empty and still rise in price.

A premium is not a trick, but it can move. If savers find a better place, the premium leaves the old one, and what remains is the price for use. Bitcoin's price is close to all premium. It pays no rent and you cannot wear it. What you are buying is the ability to hold and move something nobody can make more of.
`, 'why-value gold bubble');

hole('used-as-money', 42, 'What have people used as money?', `
Cowrie shells in Africa and Asia. Salt bars in Ethiopia. Squirrel pelts in Russia and Finland, tobacco in colonial Virginia, cacao beans in Mexico, tea bricks in Mongolia, and stone wheels on the island of Yap. Then copper, silver and gold, over most of the world.

Each one made sense where it was used. It was hard to get more of, at that time and with those tools, and people there already valued it.

Most of them died the same way. Someone arrived with a cheaper way to produce them. The money did not change. The cost of making it did.
`, 'shells salt rai gold easy-money');
deeper('why-metal', 'used-as-money', 'Why did places that never met pick metal?', `
Because they were running the same test. A good money has to last, divide, carry a lot of value in a small weight, look the same everywhere, and be hard to produce. Grain rots. Cattle do not divide. Stones do not travel. Shells depend on how far you are from the beach.

Metals pass most of the list. They melt down and recombine without loss, so a pound of silver in ten pieces is still a pound of silver. A touchstone and a balance can check them.

Among metals, the rare ones win, and the rare ones that do not corrode win again. China, Lydia, India and Rome reached for bronze, silver or gold without anyone coordinating them. The chemistry was the same everywhere.
`, 'gold-chemistry good-money salability');

hole('shells', 26, 'Why were shells money?', `
A cowrie is small, tough, hard to fake, and pleasant to count. For people living far from the warm waters where it grows, it was also genuinely scarce. Cowries passed as money in parts of China, India and Africa over several thousand years. The Chinese character for shell still sits inside characters for wealth and trade.

On the North American coast, tribes drilled clam shells into beads called wampum. It took skilled hours to make a string. Dutch and English settlers, short of coin, accepted it too.

Then steel drills arrived. The hours fell, the strings multiplied, and by the 1660s the New England colonies had stopped accepting wampum as legal tender.
`, 'ships-cowrie easy-money used-as-money');
deeper('ships-cowrie', 'shells', 'How did ships break cowrie money?', `
By carrying more of them than anyone had before. European traders loaded cowries from the Maldives as ballast, sold them in West Africa, and bought goods and enslaved people with them. That trade alone moved shells by the thousands of tons.

In the 1800s merchants found a larger, cheaper cowrie near Zanzibar and shipped that as well. Prices in shells climbed for decades. A payment that once took a handful came to need sacks.

People who had saved in cowries had done nothing wrong. They had saved in the thing their parents trusted. The shell was scarce only as long as nobody with a large ship thought it was worth the trip.
`, 'cantillon easy-money costliness');

hole('salt', 24, 'Did people really use salt as money?', `
In some places, yes. In Ethiopia, cut bars of salt called amole circulated into the twentieth century, and their value rose the farther you carried them from the salt flats. Salt preserved food, everybody needed it, and it could be cut.

The word salary does come from the Latin for salt, salarium. The popular story that Roman soldiers were paid in salt has no good ancient source behind it. They were paid in coin. The word may have referred to an allowance connected to salt, and nobody is sure.

It is a fine example of how a good story outlives its evidence, which is worth remembering whenever somebody tells you where money came from.
`, 'used-as-money divisible useful-bad');
deeper('useful-bad', 'salt', 'Why is a useful good a bad long-term money?', `
Because the two uses fight. If salt is money, then every pinch in the soup is money destroyed, and every rise in the value of money makes food harder to preserve. When people save it, cooks go short. When people cook with it, the money supply shrinks.

Usefulness also invites production. A thing the world needs by the ton gets better mines, better roads and better machines, and the supply grows.

Gold does well partly because it has little use for its price. Nobody burns it for heat. What was mined in antiquity is mostly still here, in one form or another. A money does its job best when people have no reason to consume it.
`, 'gold-stock durable intrinsic');

hole('rai', 28, 'What are the rai stones of Yap?', `
Large limestone discs with a hole in the middle, some of them taller than a person. The islanders of Yap quarried them on Palau, about 250 miles away, and brought them home by canoe. The stone does not exist on Yap, so each one stood for a dangerous trip.

The biggest were too heavy to move. When one changed hands, it stayed where it was, and people simply knew who owned it now.

In the 1870s a shipwrecked captain, David O'Keefe, started bringing stones over with a Western ship and iron tools. The islanders used them, but valued his stones less than the older ones that had cost lives. They were pricing the difficulty.
`, 'rai-ledger costliness blockchain used-as-money');
deeper('rai-ledger', 'rai', 'Can a story be a ledger?', `
On Yap it was. The traveler William Furness reported in 1910 that one family's wealth rested on a stone lying at the bottom of the sea. It had been lost in a storm on the way home. Everyone agreed it had been a fine stone and that losing it was nobody's fault, so it was still money.

That works because the island is small, the stones are few, and everybody hears the same stories. Ownership is just what the whole community remembers.

Scale it up and memory fails. Strangers disagree, or lie. A larger group needs a written record, and then somebody has to hold the pen. Bitcoin is an attempt at the island's version for millions of strangers: everyone keeps the whole story, and there is a rule for deciding which story is the true one.
`, 'blockchain consensus double-spend barter-history');

hole('gold', 62, 'Why was gold money?', `
Gold does not rust, tarnish or rot. It is dense, so a fortune fits in a pocket. It melts and recombines without loss. It has a color and a weight that are hard to fake. And it is rare in the ground everywhere, so nobody could flood the market from a lucky province for long.

The last point carries the most weight. Because gold lasts, almost all of it ever mined is still around. One year of mining adds only a sliver to that pile. Even when the price doubles and every mine digs harder, savers are barely diluted.

That is what people were really choosing, for a few thousand years, whether or not anyone wrote it down.
`, 'gold-won gold-weak stock-flow btc-gold receipts', { lesson: 'goldvsbtc' });
deeper('gold-stock', 'gold', 'How much gold is already above ground?', `
The World Gold Council's estimate is a little over 200,000 tonnes. Melted together it would form a cube about 22 meters on each side, which would fit inside a baseball infield. Roughly two thirds of it was mined after 1950.

Mines add around 3,600 tonnes a year, or somewhat under 2 percent of the pile. That growth rate has been fairly steady for a long time, through wars, new continents and cyanide leaching.

Nobody can audit the total. It is an estimate built from production records, guesses about antiquity, and what central banks report about themselves. For most of history a rough estimate was the best anyone could do for any money.
`, 'audit-supply stock-flow gold-weak');

hole('dollar', 58, 'What is a US dollar?', `
Today it is a liability of the Federal Reserve or, more often, of your bank. The notes in your wallet are a small part. Most dollars are numbers in bank accounts, and most of those numbers appeared when a bank made a loan.

The word used to name a thing. From 1792 a dollar was a defined weight of silver, and later of gold. From 1934 it was one thirty-fifth of an ounce of gold for foreign governments, though Americans themselves were no longer allowed to hold the coins. In August 1971 that last link was cut.

What holds it up now is demand. Taxes and debts are owed in it, oil and trade are largely priced in it, and US law and courts stand behind it. What wears it down is that the people who can create more often have a reason to.
`, 'y1971 fiat central-banks full-faith inflation', { lesson: 'faithcredit' });
deeper('reserve-created', 'dollar', 'How does a reserve get created?', `
By typing. When the Federal Reserve buys a Treasury bond from a bank, it credits that bank's account at the Fed. The account balance is called a reserve. Nothing was moved from elsewhere to fund it. The Fed's balance sheet got longer on both sides: one more bond, one more reserve.

Reserves stay among banks and the Fed. The money you spend is mostly created one step further out, when a commercial bank approves a loan and credits the borrower's account. The loan is the bank's asset and the deposit is its debt to you.

Since March 2020 the reserve requirement in the United States has been zero. What limits lending is capital rules, regulation, and whether anyone creditworthy wants to borrow.
`, 'open-market who-creates which-supply', { lesson: 'inflation' });

hole('bitcoin-money', 85, 'Is Bitcoin money?', `
Run it through the tests. It is scarce by rule, with a limit of 21 million. It divides into 100 million pieces per coin. It crosses the world in about the time it takes to make coffee, and anyone with an ordinary computer can check that a payment is real.

Then the honest part. Few prices are written in it, and its value in dollars can halve within a year. By the textbook list of three jobs it does one reasonably well, another in some places, and the third hardly at all.

Money has always been adopted in stages. A thing becomes collectible, then a way to save, then a way to pay, then the thing prices are quoted in. Gold took centuries over it. Bitcoin is somewhere in the early part of that road, and nothing guarantees it gets to the end.
`, 'how-bitcoin good-money cap21 why-value which-job btc-gold bubble', { lesson: 'toolate' });
deeper('which-job', 'bitcoin-money', 'Which job is Bitcoin doing this year?', `
Mostly saving. The bulk of the coins sit still for a long time, and most people who buy it do so to hold it. Companies, funds and a few governments now hold some for the same reason.

As a payment tool it is real but narrow. It is most used where the alternatives are worst: across borders, under capital controls, and for people a bank will not serve. Lightning made small payments practical, and they remain a small share of commerce.

As a unit of account it is close to absent. Even people who accept bitcoin tend to set the price in dollars and convert. That is the job that comes last, because a yardstick has to stop swinging before anyone measures with it.
`, 'store lightning sats-ruler', { lesson: 'adoption' });

hole('good-money', 64, 'What makes money good?', `
Six qualities come up again and again. It should be scarce, so nobody can water it down. Durable, so it survives being kept. Divisible, so it can pay for a house or a coffee. Portable, so it can go where you go. Verifiable, so you can tell real from fake. And fungible, so any unit is as good as any other.

Every money trades some of these against others. Gold is superb at lasting and poor at traveling. A bank balance travels instantly and can be created at will.

You can score anything against the list, and it explains a lot of history. When a money dies, you can usually point at the quality that failed. Most of the time it was scarcity.
`, 'scarce durable divisible portable verifiable fungible gold bitcoin-money', { lesson: 'money' });
deeper('salability', 'good-money', 'What is salability?', `
It is how easily you can sell a thing, whenever you want, without having to accept a worse price. Carl Menger built his account of money on it in the 1890s. The most salable good in a market drifts into being that market's money.

He split it along a few directions. Salable across space means it is worth carrying: gold is, gravel is not. Salable across scales means it divides and combines: grain does, houses do not. Salable across time means it will still find a buyer in ten years.

The third is the hardest, because it depends on what producers do in the meantime. A good may be perfectly preserved in your cellar and worthless anyway, because somebody learned to make it by the shipload.
`, 'store network-effect easy-money', { further: ['https://cdn.mises.org/On%20the%20Origins%20of%20Money_5.pdf', 'Carl Menger, On the Origins of Money (1892)'] });

hole('scarce', 48, 'Why does money have to be scarce?', `
Because its value comes from other people's effort, and anyone who can make it for free can collect that effort for free. If leaves were money, nobody would work for leaves.

Rare is not enough. Plenty of things are rare and could be produced in quantity once the price justified it. Aluminum was once more precious than gold. Napoleon III is said to have kept aluminum cutlery for his best guests. Then a cheap process was found in 1886, and now we throw it away.

What a saver needs is a supply that does not respond much to demand. If the price goes up tenfold and the quantity barely moves, the gain goes to the people already holding it.
`, 'costliness easy-money cap21 stock-flow');
deeper('costliness', 'scarce', 'What is unforgeable costliness?', `
Nick Szabo's phrase. Some objects cost a great deal to make, and the cost shows. You can look at a string of shell beads, or a gold ring, and be confident that someone really spent the effort, because there is no cheap way to produce the same thing.

That makes it a kind of proof. You do not have to know the maker or trust the seller. The object carries its own evidence.

Digital files are the opposite. A copy costs nothing and looks identical. Proof of work was the first good way to give a string of digits the same quality: the digits themselves show that a certain amount of computing was done, and checking takes an instant.
`, 'pow hashcash bitgold', { further: ['https://nakamotoinstitute.org/library/shelling-out/', 'Nick Szabo, Shelling Out: The Origins of Money'] });

hole('durable', 24, 'Why does money have to last?', `
Savings are a promise to yourself. If the thing you put away rots, burns or fades, the promise breaks on its own, without anyone stealing anything.

Gold is about as durable as matter gets. Paper lasts a few years in circulation, and a dollar bill typically wears out in six or seven. A bank balance lasts as long as the bank, the records, and the government that stands behind both.

Bitcoin has no body to rot. What has to last is the record of who can spend what, and the ability to keep adding to it. That moves the question from chemistry to people: will enough of them keep running it?
`, 'lose-chain good-money store lost-coins');
deeper('lose-chain', 'durable', 'What would it take to lose the chain?', `
You would have to destroy every full copy. Tens of thousands of reachable computers hold the ledger, in most countries, and more run quietly behind home routers. The complete history fits on an ordinary drive. At least one company has broadcast it by satellite.

A single surviving copy is enough to rebuild from, because a copy proves itself. Anyone can recheck every block and every signature from the first day, and a tampered copy fails.

The likelier way to lose it is boring. If running a node became so expensive that only a few firms did it, the chain would still exist and the protection would be gone. That is why so many arguments about Bitcoin come back to keeping blocks small.
`, 'network nodes audit-supply');

hole('divisible', 24, 'Why does money have to divide?', `
Because prices come in all sizes. A cow is a fine store of wealth and a terrible way to buy onions. If the smallest piece of your money is worth more than a loaf of bread, you need a second money for bread, and a rate between the two.

Metal coins ran into this for centuries. Gold was too valuable for small change, so ordinary people lived on copper and debased silver while the rich saved in gold.

A bitcoin splits into 100 million units, called satoshis. At a price of $100,000 a coin, one satoshi is a tenth of a cent. There are 2.1 quadrillion of them in total, so running out of small change is a problem for a much later century.
`, 'sats pizza good-money tiny-sat');
deeper('tiny-sat', 'divisible', 'Why is one satoshi hard to spend?', `
Because the envelope costs more than the letter. Every payment on the main chain takes up space in a block, and the miner charges for the space, whatever the amount inside. Spending a simple coin takes roughly 68 virtual bytes for the input alone. Even at one satoshi per byte, that is 68 satoshis to move one.

Nodes also decline to pass along payments with outputs smaller than their own spending cost. They call it dust. The usual limit is a few hundred satoshis, depending on the type of address. This is a policy that nodes choose, and a miner could still include one.

Lightning gets around it. Inside a channel the parties adjust a running balance, so single satoshis can move, and the fee can be smaller still.
`, 'block-space vbyte lightning');

hole('portable', 24, 'Why does money have to travel?', `
Trade happens between places, and people sometimes have to leave in a hurry. A money you cannot take with you is worth less on the day you need it most.

Gold does well by weight, and badly by risk. Moving a ton of it takes an armored truck, insurance, and permission. That is exactly why gold ended up sitting in vaults while paper claims on it did the traveling.

A bitcoin can be held as twelve words in your head and sent across the world while you wait. Whether you call that portable or something stranger, it removes the need for the vault keeper who made the paper necessary.
`, 'what-moves twelve-words receipts sending');
deeper('what-moves', 'portable', 'What moves when the coins move?', `
Nothing does, in the usual sense. No file leaves your phone and arrives on another. What you send out is a signed statement of a couple hundred bytes: this earlier output is now locked to that new key.

The statement goes to everyone. Each computer checks it and updates its own list of who can spend what. The coin was an entry on that list before, and it is a different entry after.

So it makes no difference how far apart you are or how large the amount is. A billion dollars and ten dollars take up the same space. What crosses the border is a sentence.
`, 'utxos signatures transactions');

hole('verifiable', 26, 'How do you know money is real?', `
By testing it, or by trusting somebody who did. Merchants bit coins, rang them on a counter, weighed them, and rubbed them on a touchstone. Stamped coins were an early shortcut, since the ruler's face said the weighing had already been done. Whether that was true depended on the ruler.

With a bank balance you test nothing. You believe the screen.

With bitcoin, the test is arithmetic. Your own computer checks the signature, checks that the coin exists and has not been spent, and checks that the total supply follows the schedule. It takes a cheap machine, some disk space, and no one's word.
`, 'nodes light-client fake-gold audit-supply');
deeper('light-client', 'verifiable', 'What does a light client fail to check?', `
Quite a lot. The whitepaper describes a light way to verify payments, in section 8. Your phone downloads only the block headers, about 80 bytes every ten minutes, and asks for a short proof that your payment is inside one of those blocks.

That shows the payment was buried under real work. It does not show that the scripts were valid, that the miner's reward was the right size, or that every other payment in the block was legal. The light client assumes that miners would not build on a broken block.

Most of the time that assumption holds. It rests on other people running full nodes and rejecting bad blocks, so a world of nothing but light clients would be trusting the miners completely.
`, 'merkle nodes first-check');

hole('fungible', 24, 'What does fungible mean?', `
That any unit can stand in for any other. If you lend a friend $20, you do not ask for the same note back. A painting is the opposite: a replacement would not do.

It matters for money because you should not have to look into the history of every coin you are handed. If some units are accepted and others are refused, there are really two monies with one name.

Gold is close to perfect, since it can be melted and its past is gone. Bitcoin is weaker here. The ledger is public, every coin has a visible trail, and some exchanges do refuse coins with a past they dislike. The protocol treats all of them alike, and people do not always.
`, 'anonymous glue good-money');
deeper('glue', 'fungible', 'How do analysts glue addresses together?', `
With guesses that are usually right. The best known one is in the whitepaper itself. If a payment spends from several addresses at once, all of their keys had to sign, so they probably belong to the same person.

A second guess finds the change. If one output is a round number and the other is not, the odd one is likely going back to the sender. Address types and wallet habits add more hints.

Then one address in the group gets a name, because it was used at an exchange that keeps identity records, and the whole group inherits it. None of this breaks any encryption. It is bookkeeping on a public ledger. Using a new address each time and being careful about which coins you combine makes it harder.
`, 'anonymous cluster utxos');

hole('easy-money', 44, 'Why does easy-to-make money fail?', `
Because someone will make it. When people start saving in a thing, its price rises above what it costs to produce. That gap is a paycheck for anyone who can produce more. They do, until the gap closes, and what closed it was the savers' purchasing power.

This happened to shells, to glass beads, to iron bars, and to copper. No villain is required. It is what a high price is supposed to do.

It leaves you with a simple question for anything you plan to save in: if a million people wanted this tomorrow, how much more of it would exist in a year? Houses, more. Company shares, more. Gold, a little more. Bitcoin, exactly the amount already scheduled.
`, 'who-creates scarce shells inflation cantillon');
deeper('cantillon', 'easy-money', 'Who receives new money first?', `
Someone always does, and it matters who. Richard Cantillon, a banker writing in the 1720s and 30s, traced it for a gold mine. The mine owners and their workers spend first, at the old prices. Their spending pushes up the price of meat and wine. By the time the extra coins reach people on fixed rents or wages, everything already costs more.

So new money is a transfer. The first to touch it gain and the last to touch it pay, and nobody sends a bill.

In a modern system the entry point is credit markets. Governments, banks, and large borrowers with good collateral stand nearest the tap. Assets rise early and wages move late. If you hold little and earn a salary, you are standing at the far end of the pipe.
`, 'wages-lag seigniorage saving officials');

hole('who-creates', 50, 'Who gets to create money?', `
For most of history, whoever could dig it up or strike it. Rulers claimed a monopoly on the striking, because it paid.

Today there are two layers. A central bank creates the base: reserves for banks, and notes. Commercial banks create most of what you use, by lending. When a bank gives you a mortgage, it does not hand over some other customer's savings. It writes a new deposit into your account and a new debt beside it.

That means the supply of money depends on how much people borrow and on the terms the central bank sets. It is steered by a small number of people, some of them very able, who cannot see the future any better than you can.
`, 'central-banks reserve-created seigniorage clipping miners-create', { lesson: 'inflation' });
deeper('seigniorage', 'who-creates', 'What is seigniorage?', `
It is the profit from issuing money. If it costs a few cents to print a $100 note that buys $100 of goods, the issuer keeps the difference. The word comes from the lord's right, the seigneur's cut taken at the mint.

A modern central bank collects it more quietly. It holds bonds that pay interest, and the money it issued to buy them costs it little or nothing, at least while rates are low. The surplus usually goes to the treasury.

In a hard-up country it becomes the main tax. No law has to pass, and nobody has to collect it. Everyone who holds the currency pays, in proportion to how much they hold and for how long.
`, 'cantillon clipping hyperinflation');

hole('clipping', 32, 'What was coin clipping?', `
Shaving metal off the edge of a coin and spending the coin at full value. Do it to enough of them and you have a bar of silver. It was treated as treason in England, and people were executed for it.

Rulers did the same thing with better tools. They called in the coins, melted them down with copper, and struck more of them with the same face. The Roman denarius was almost pure silver under Augustus. By the 260s it, or its successor coin, had only a few percent left.

The ridges on the edge of a quarter come from this. If the ridges are missing, someone has been at it. No such mark was ever invented for the ruler's version.
`, 'henry gresham inflation who-creates');
deeper('henry', 'clipping', 'What did a king actually clip?', `
In the 1540s Henry VIII needed money for wars with France and Scotland. In what is now called the Great Debasement, the silver in English coins was cut from over 90 percent to about a third, and briefly to a quarter. The coins kept their names and their value by law.

The thin silver wash wore off the king's nose first, and people called him Old Coppernose.

Prices roughly doubled over the following years. Merchants abroad weighed the coins and marked them down at once. English wage earners had no such option. It took until 1560 and 1561 for Elizabeth I to call the bad coins in and restore the standard, with Gresham advising.
`, 'gresham wages-lag seigniorage');

hole('central-banks', 45, 'What does a central bank do?', `
It runs the base layer of a currency. It sets the short-term interest rate, holds the reserves of commercial banks, and creates more reserves when it buys assets. It lends to banks in a panic, when no one else will.

The Federal Reserve was founded in 1913 after a run of bank failures. Congress later gave it the job of keeping employment high and prices stable. It has defined stable as rising about 2 percent a year.

At 2 percent, money loses about half its value in 35 years. That is the plan working as intended. The case for it is that a little inflation keeps credit flowing and leaves room to cut rates. The case against is that a working lifetime is longer than 35 years.
`, 'open-market who-creates inflation cpi full-faith officials');
deeper('open-market', 'central-banks', 'What is an open market operation?', `
The central bank buys or sells bonds. When it buys, it pays with reserves it creates on the spot, so banks end up with more of them and short-term rates drift down. When it sells, reserves disappear.

For decades these trades were small and steered one overnight rate. After 2008 the purchases became the policy. The Fed's balance sheet went from under $1 trillion to about $9 trillion at its peak in 2022, mostly in Treasury bonds and mortgage bonds.

A large, reliable buyer raises the price of whatever it buys, and a higher bond price is a lower interest rate. Asset owners feel it first. That route from bond desk to house price is much shorter than the route to a paycheck.
`, 'reserve-created cantillon shelter-screens');

hole('stored-time', 46, 'Is money stored time?', `
In a practical sense. You gave up hours, and money is the receipt. When you spend it, you get hours of someone else's work back. A money that holds its value keeps the exchange fair across years.

If the receipt fades, some of those hours are gone. Lose 3 percent a year for 24 years and you can buy half as much with what you saved. Half the overtime you worked at 30 has quietly gone to somebody else.

The metaphor has a limit. Nobody guarantees that an hour of your work will be worth an hour of anyone's in the future. A good money makes a smaller promise: it will not be the thing that shrinks.
`, 'saving wages-lag money-clock productivity-who steady');
deeper('wages-lag', 'stored-time', 'Why do wages move after prices?', `
Because prices are posted daily and wages are negotiated yearly, if that. A gas station can change its sign this afternoon. You have to wait for a review, make a case, and hope that your employer has already raised its own prices.

There is also a gap in information. The seller knows its costs went up. The worker finds out at the checkout, a little at a time, and usually blames the store.

By the time a raise arrives it is catching up with last year. In a slow inflation the gap is an annoyance. In a fast one, unions in several countries have demanded pay twice a day, so that people could run to the shops at lunch.
`, 'cantillon hyperinflation cpi', { lesson: 'year1971' });

hole('saving', 50, 'What does inflation do to saving?', `
It charges you for waiting. Money in a drawer loses value on a schedule, and most savings accounts pay less than the loss, after tax.

So people stop saving in money. They are pushed into stocks, property and funds, and told that this is prudence. A nurse should not need an opinion on bond duration to keep what a night shift earned. Under a shrinking money, everyone has to become an investor or accept the loss.

It also changes how far ahead people look. If waiting is punished, you spend sooner and borrow more. Whole economies lean toward consuming now, and that is close to what the policy is for.
`, 'borrower inflation stored-time steady store booth', { lesson: 'inflation' });
deeper('borrower', 'saving', 'Why does inflation reward the borrower?', `
A loan is a fixed number of dollars. If each dollar is worth less when you repay, you repay less than you borrowed. A 30-year mortgage at 3 percent, through a decade of 5 percent inflation, had the lender paying the homeowner.

Lenders know this and add expected inflation to the rate. The borrower wins when inflation comes in higher than expected, and the lender loses the same amount.

The largest borrower of all is usually the government that issues the currency. It owes a fixed number of units, and it has influence over what a unit is worth. You do not need bad intentions to see which way that leans.
`, 'debt-heavier full-faith who-protected');

hole('inflation', 72, 'What is inflation?', `
The word has two meanings, and mixing them up hides the cause. In the older sense, inflation is an expansion of the money supply. More units are created. In the newspaper sense, it is a rise in prices. The second is mostly what the first looks like at the store.

Picture an auction where the bidders are all handed twice as much cash. The furniture has not improved. The bids go up.

It is not perfectly tidy. Prices can jump because a harvest failed or a war shut a port. Those are real shortages, and they pass. A steady rise in nearly everything, for a hundred years, in good harvests and bad, needs a cause that has also been steady for a hundred years.

## Why it does not feel like anyone's decision

New money arrives through lending and bond purchases, enters asset markets first, and reaches groceries late. By then the link is hard to see. People blame the store, the store blames its supplier, and the supplier is telling the truth when it blames its own costs.
`, 'cpi saving which-supply cantillon deflation fiat y1971', { lesson: 'inflation' });
deeper('which-supply', 'inflation', 'Which money supply is the one that matters?', `
There are several, and each counts a different ring. The monetary base is notes plus bank reserves. M1 adds checking accounts and, since 2020, savings accounts. M2 adds small time deposits and retail money market funds.

The base can explode without groceries moving, because reserves sit between banks. That is much of what happened after 2008, and assets rose far more than milk did. In 2020 the government also sent money straight to households, M2 grew by about a quarter in a year, and consumer prices followed in 2021 and 2022.

No single measure predicts the price of eggs. For someone saving for a house, the one to watch is whichever money reaches houses first.
`, 'reserve-created cpi open-market');

hole('cpi', 44, 'Is inflation the CPI or the money supply?', `
The Consumer Price Index tracks the cost of a basket of goods. The money supply counts the money. They measure different things, and the gap between them is worth your attention.

Suppose factories get 4 percent better at making things in a year in which money grows 6 percent. Prices might rise 2 percent. The CPI reports 2. You also missed out on the 4 percent drop you would have had.

The index leaves things out by design. House prices enter through an estimate of what owners would pay to rent their own homes. Stocks are not in it at all. If you are trying to buy a first home and build a retirement, the two largest things you need are the ones the number sees worst.
`, 'basket inflation unit two-deflations life-not-cheaper', { lesson: 'inflation' });
deeper('basket', 'cpi', 'How does the basket change under you?', `
In three documented ways. Weights are updated, so the index follows what people buy now. If beef gets expensive and shoppers move to chicken, the basket moves toward chicken as well.

Within many categories, since 1999, the formula itself assumes that people substitute between similar items when one gets dearer, which lowers the reading a little.

And quality is adjusted. If a laptop costs the same and is twice as fast, the index can record that as a price cut. You still paid the same amount.

Each choice has a sensible argument behind it, and the methods are published. Together they turn the question from what does it cost to live the way I lived into what does it cost to be about as satisfied. Those are two different numbers.
`, 'which-supply life-not-cheaper unit');

hole('full-faith', 36, 'What does full faith and credit mean?', `
It is a promise that a government will pay its debts using its power to tax. It is what stands behind US Treasury bonds, and because those bonds stand behind much of the dollar system, it stands behind that as well.

Taken literally, a country that borrows in its own currency can always pay. It can create the units. So the risk moves. You will get the number of dollars on the bond. What each will buy is a different question, and the promise says nothing about it.

US federal debt passed $38 trillion in late 2025, and interest on it now costs more per year than defense. The promise has been kept every time. The way it is kept is what matters.
`, 'promise dollar fiat borrower central-banks', { lesson: 'faithcredit' });
deeper('promise', 'full-faith', 'What carries the promise?', `
Future taxpayers, first of all. A government bond is a claim on income that people have not earned yet, including some who are not born.

There are three ways to honor it. Grow fast enough that the debt becomes small beside the economy. Raise taxes or cut spending, which means losing elections. Or let the currency lose value, so the same number is easier to pay.

The third needs no vote and arrives slowly. After the Second World War the United States held interest rates below inflation for years, and debt fell sharply as a share of the economy. Bondholders were paid in full, in dollars that bought much less. Economists call it financial repression.
`, 'borrower debt-heavier legal-tender');

hole('fiat', 48, 'What does fiat mean?', `
It is Latin for let it be done. Fiat money is money because an authority says so. It cannot be exchanged with the issuer for a fixed amount of anything else.

That does not make it worthless. A dollar buys lunch, pays taxes, and settles debts in any US court. Those are real reasons to want one.

It does change what limits the supply. Under a gold standard, too many notes brought people to the door asking for metal, and the issuer had to stop. Under fiat the only limits are the judgment of the issuer and the patience of the people holding the notes. Every major currency has worked this way since 1971, so our experience with it is about one lifetime long.
`, 'elastic legal-tender graveyard y1971 full-faith', { lesson: 'fiatgraveyard' });
deeper('elastic', 'fiat', 'Why is an elastic supply a feature?', `
Because of panics. When everyone wants cash at once, sound banks fail along with rotten ones, and shops close for lack of payment rather than lack of customers. An issuer who can create money can stop the run by lending freely. The Panic of 1907 is a large part of why the Fed exists.

The argument is a serious one, and most economists accept it.

The trouble is what happens on ordinary days. A supply that can stretch in an emergency can stretch at any time, and there is always someone who thinks today qualifies. It also changes behavior beforehand. Lenders who expect a rescue take larger risks, and the next emergency is larger too.
`, 'central-banks credit-cant-fall officials');

hole('legal-tender', 28, 'What is legal tender?', `
Money that a creditor has to accept for a debt. If you owe $500 and offer $500 in cash, the law treats the debt as offered to be paid.

It covers less than people think. In the United States no federal law forces a private shop to take cash for a sandwich. It applies to debts, and local rules vary.

What legal tender laws do is give the official unit a head start. Courts award damages in it, contracts default to it, and taxes are owed in it. In normal times nobody notices. When a currency fails, governments often reach for stricter versions, such as banning foreign money or fixing the exchange rate, and people find ways around them.
`, 'tax-demand gresham fiat state-or-commodity');
deeper('tax-demand', 'legal-tender', 'Does a tax create demand for the unit?', `
Yes, some. If you must hand over 1,000 crowns in April, you will work for crowns in March. Colonial governments used this deliberately. In parts of British Africa, a hut tax payable only in the colonial currency pushed people into paid labor to earn it.

The demand has a size, though. You need enough to pay the bill, and then you can put the rest of your savings anywhere you like. Tax explains why a currency circulates. It does not explain why anyone would hold it for thirty years.

History agrees. Zimbabwe and Weimar Germany both collected taxes in their own money the whole way down. People paid them, and saved in something else.
`, 'hyperinflation state-or-commodity first-job-lost');

hole('graveyard', 40, 'What is the fiat graveyard?', `
The long list of paper monies that are no longer with us. China issued the first state paper in the eleventh century, and later dynasties inflated theirs until it was abandoned. France tried twice in the eighteenth century, with John Law's bank and with the revolutionary assignats. The American Continental collapsed during the Revolution and left a saying behind: not worth a Continental.

The twentieth century added Germany, Hungary, Yugoslavia, Zimbabwe and Venezuela, among many others.

Most currencies die more quietly. They are replaced, merged into another like the franc into the euro, or have some zeros removed. The pound sterling is the oldest still in use. It once meant a pound weight of silver, and today it buys a tiny fraction of one.
`, 'hyperinflation fiat easy-money clipping', { lesson: 'fiatgraveyard' });
deeper('hyperinflation', 'graveyard', 'What breaks in a hyperinflation?', `
Time breaks first. The economist Phillip Cagan set the usual threshold at 50 percent a month. At that speed no one can plan, lend, or stock a shelf, because the price of replacing the goods is unknown.

The cause is nearly always the same. A government cannot tax or borrow enough to cover its spending, so it prints. Tax bills are fixed when they are issued and paid months later, so inflation eats the revenue, and it prints more.

In Hungary in July 1946, prices doubled about every fifteen hours. Shops closed, then the farms stopped sending food to cities, since no one wanted to be paid in paper. It ended the way most do: with a new currency, a limit on printing, and everyone's old savings at zero.
`, 'first-job-lost seigniorage tax-demand');

hole('y1971', 54, 'What happened in 1971?', `
On August 15, 1971, President Nixon announced that the United States would no longer exchange dollars for gold. He called the step temporary.

Under the Bretton Woods system set up in 1944, other countries tied their currencies to the dollar, and the dollar was tied to gold at $35 an ounce. By the late 1960s there were far more dollars abroad than gold to back them. France and others had been sending dollars in and taking gold out.

After that, no major currency was anchored to anything. You can line up many charts that bend around that year: the money supply, house prices against incomes, wages against productivity. Some of that has other causes, including the oil shocks, trade, and falling union membership. The change in the money is the one that touches all of them.
`, 'gold-window fiat gold dollar inflation', { lesson: 'year1971' });
deeper('gold-window', 'y1971', 'Who was allowed through the gold window?', `
Foreign governments and their central banks. Nobody else. An ordinary American had not been able to redeem dollars for gold since 1933, when Roosevelt ordered citizens to hand in most of their coins and bullion at $20.67 an ounce. The price was then reset to $35.

So the discipline on the dollar rested on a few dozen officials abroad. Most were asked politely by Washington to leave the gold where it was, and most agreed. France did not, and by many accounts Britain's request for cover in August 1971 helped force the decision.

Americans were allowed to own gold bars again from the last day of 1974. By then the metal was no longer the money.
`, 'receipts receipts-break gold-weak');

hole('gold-won', 34, 'Why did gold beat everything else?', `
It lost the fewest arguments. Copper is too common. Iron rusts. Lead is soft and dull and poisonous. Silver came close, and served as everyday money for longer than gold did. Its weakness was that new mines could swell the supply, as Spain found out after Potosi in Bolivia opened in 1545.

Gold's stock is large and its yearly production small, so no discovery ever diluted it by much. Even the rushes in California and South Africa added a few percent a year for a while.

Once telegraphs and banks could move paper claims, small change no longer had to be metal, and silver lost its best reason to exist as money. By 1900 most trading nations were on gold.
`, 'gold-chemistry gold stock-flow gold-weak');
deeper('gold-chemistry', 'gold-won', 'Why does chemistry matter for money?', `
Look at the periodic table as if you were hiring. Gases are out, and so are liquids. Anything that burns, corrodes, or gives off radiation is out. That leaves a few dozen metals. Most of those are too common to be worth much, and some are too rare to go around, or melt at temperatures no ancient furnace could reach.

You are left with about five: rhodium, palladium, silver, platinum and gold. The first two were unknown until the 1800s. Platinum was hard to work. Silver tarnishes.

Gold does not react with air or water. It has a color no other cheap metal shares. The atoms do not care who is king, and that is most of the appeal.
`, 'why-metal durable useful-bad');

hole('gold-weak', 32, 'What is wrong with gold?', `
It is heavy, and it cannot be sent through a wire. For a village market that is fine. For trade across oceans it means someone has to store it and issue claims, and the person with the vault slowly becomes the one with the power.

Verifying it properly takes equipment. Dividing it for small purchases is awkward. Moving it across a border can be stopped by one official with a scale.

None of this is a flaw in the metal. It is the reason a sound metal kept ending up inside unsound arrangements. Gold did not fail in 1971. The custodian stopped honoring the receipts.
`, 'fake-gold receipts btc-gold portable');
deeper('fake-gold', 'gold-weak', 'How do you know a bar is gold?', `
Weigh it, and weigh it again in water. Gold is about 19.3 times as dense as water, and most fakes are too light. The known exception is tungsten, which has almost the same density. Bars with tungsten inside a gold shell have turned up.

So serious buyers go further. They use X-ray readings for the surface, ultrasound to find a core, and sometimes drill or melt the bar. Refiners stamp serial numbers, and vaults keep bars inside a closed chain of custody so nobody has to check again.

That last part is the cost. Checking is expensive, so people avoid it by never letting the bar leave the vault. The gold stays pure, and you own an entry in the vault's books.
`, 'verifiable receipts audit-supply');

hole('receipts', 34, 'How did banks turn gold into paper?', `
Goldsmiths had strong safes. People left gold with them and took a receipt. Soon it was easier to hand over the receipt than to fetch the metal, and the receipts became money.

The goldsmith noticed that most of the gold never left. He could write extra receipts and lend them at interest, and nobody would know as long as they did not all come at once.

That is fractional reserve banking, and it is not automatically fraud. It funds real businesses. It does mean that more people believe they have gold than there is gold, and that the system works only while they do not check.
`, 'receipts-break exchanges who-creates gold-weak');
deeper('receipts-break', 'receipts', 'When does a receipt system break?', `
When enough holders ask at once. It does not need a scandal. A rumor will do, because if you think others are about to withdraw, the sensible move is to get there first.

Three details decide how bad it is. How many claims exist per unit in the vault. How quickly the other assets can be sold. And whether somebody larger will step in.

The same thing happened at the scale of nations in the 1960s, with dollars as the receipts, and it happens to crypto exchanges. Mt. Gox stopped withdrawals in February 2014, and FTX in November 2022. In both cases the screens showed full balances to the end. The number on the screen was the receipt.
`, 'exchanges reserve-proof gold-window');

hole('btc-gold', 46, 'Is Bitcoin better than gold?', `
Better at some things. It moves in minutes instead of by truck, divides without a furnace, and can be verified completely by a cheap computer. Its supply is fixed, while gold grows by a bit under 2 percent a year.

Gold is better at others. It has a record of thousands of years, against less than two decades. It needs no electricity or network. Nobody can lose it by mistyping, and central banks already hold it. Its price moves far less.

If your worry is a long power cut, hold metal. If your worry is a border, a freeze, or a slow leak in the money, bitcoin answers more of it. Plenty of people own both and do not feel they have to settle the argument.
`, 'audit-supply gold cap21 why-value stock-flow', { lesson: 'goldvsbtc' });
deeper('audit-supply', 'btc-gold', 'What does it cost to audit the whole supply?', `
For gold it cannot be done. The total is an estimate, and the stock held by governments is mostly reported by the governments. The gold in Fort Knox was checked in stages from the 1950s to the 1980s and has been sealed since, and people still argue about whether that was thorough enough.

For bitcoin it costs a modest computer and some patience. A full node downloads every block, applies every rule, and adds up the unspent coins. One command prints the total. If any miner had ever paid itself a single extra satoshi, your node would have rejected that block.

You can run the check at home, repeat it whenever you like, and get the same answer as a stranger in another country. No money had that property before.
`, 'nodes cap21 utxos');
