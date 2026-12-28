// Down the Rabbit Hole: governments, companies, crime, energy, privacy, and the other coins.
'use strict';

hole('ban', 58, 'Can governments ban Bitcoin?', `
They can ban using it openly, and some have. China shut down its exchanges in 2017 and its miners in 2021, and declared all dealings in it illegal. A handful of other countries have similar laws.

What they cannot do is switch it off. There is no office to raid. The ledger is on tens of thousands of machines in other places, and a payment can travel by any route that carries a few hundred bytes.

A ban works by cutting the bridge to banks and frightening people. That matters a great deal. It makes it harder to buy, pushes the price down, and drives use underground. Miners kept working in China after the ban, on a smaller scale and more quietly.
`, 'ban-china gold-ban internet-off reserve-us legal-where who-controls', { lesson: 'caseagainst', from: 'who-controls go-to-zero' });
deeper('ban-china', 'ban', 'What happened after China banned it?', `
The machines moved. Around half of the world's mining left China within weeks in 2021, and most of it turned up again in the United States, Kazakhstan, Canada and Russia. Blocks were slow for a month or so. By the end of the year the total was back.

It may have been the hardest test the network has had. The country with the most miners made a serious effort to end it, and the result was that no single country has had such a large share since.

People in China still own a good deal of bitcoin. Courts there have even had to decide who gets it in a divorce, and several have called it property. A ban on paper and a ban in practice turned out to be different things.
`, 'drop-2021 gold-ban miners-bid');

hole('gold-ban', 34, 'Did the US really ban gold?', `
Yes. In April 1933 Franklin Roosevelt signed Executive Order 6102. Americans had to hand in most of their gold coins and bars to the Federal Reserve at $20.67 an ounce, with exceptions for jewelry, dentists and collectors. The penalty was up to ten years in prison.

The next year the price was set at $35. Everyone who had obeyed had lost about 40 percent of its value in gold terms, overnight and by law.

Few were prosecuted, and a lot of people simply kept quiet. Private ownership was not legal again until the end of 1974. It is the story that people reach for when they wonder what a government might do to a money that competes with its own.
`, 'could-6102 y1971 gold-window ban', { lesson: 'goldvsbtc', from: 'gold y1971' });
deeper('could-6102', 'gold-ban', 'Could the same be done to bitcoin?', `
To part of it, easily. Coins held by exchanges and funds are at a few known companies with offices and lawyers. One order would do. That is a real difference between holding a coin and holding a claim to one.

Coins that people hold themselves are a different job. In 1933 the gold was in bank vaults and the banks had lists. Twelve words on a sheet of paper look like nothing, and leave no weight in a suitcase.

But the exchange has a record of who withdrew what. A government that really wanted to could ask. How far that goes depends on courts and voters more than on cryptography. At present the American government is holding bitcoin of its own, which would make it an odd time to outlaw it.
`, 'reserve-us who-holds-etf id-why');

hole('reserve-us', 40, 'Does the US government own bitcoin?', `
Yes, a couple of hundred thousand coins or more, nearly all of it taken from criminals. In March 2025 an executive order set up a Strategic Bitcoin Reserve and said that these coins should be kept, not auctioned off as before.

As of our last check, late in 2026, it had not bought any. The order allows buying only in ways that cost the taxpayer nothing extra, and turning the reserve into law would take Congress.

Supporters compare it to the gold in Fort Knox. Critics say that a state has no business holding something so jumpy, or that it helps those who already own it. There is some irony in a money designed to need no government ending up in a government's vault.
`, 'state-holders gold-ban ban wall-street', { lesson: 'adoption', from: 'dollar' });
deeper('state-holders', 'reserve-us', 'Which other countries hold bitcoin?', `
El Salvador buys it on purpose. Bhutan mines it with hydropower, through a state company, and has used some of the proceeds at home. Others came by it through seizures, among them the United Kingdom, China and, for a while, Germany.

Germany is a nice cautionary tale. In mid 2024 the state of Saxony sold about 50,000 coins taken from a film piracy site, for around $57,000 each. Within six months the price was much higher.

Central banks have mostly stayed away. The Czech one bought a small test portfolio in 2025 to learn how it is done. If a large one ever starts in earnest, expect others to feel that they cannot be the last.
`, 'el-salvador network-effect gold-stock');

hole('el-salvador', 38, 'How did Bitcoin work out in El Salvador?', `
It was a mixed experiment. In September 2021 it became the first country to make bitcoin legal tender. The government gave every adult $30 in a state wallet called Chivo. Most people spent it and did not come back. Surveys found that only a small share used bitcoin regularly.

In January 2025, as part of a loan deal with the IMF, shops no longer had to accept it. The state wound down its part in the wallet, and has kept its reserve.

What worked was not planned by the state. In a surf town called El Zonte, a project later known as Bitcoin Beach had started small in 2019, with people who wanted it. Tourism is up, and so is the sense that you cannot order a money to be popular.
`, 'legal-forced legal-tender lightning state-holders remittance', { lesson: 'adoption', from: 'legal-tender' });
deeper('legal-forced', 'el-salvador', 'Should a government force people to accept it?', `
We think it was a mistake. Bitcoin's whole claim is that people can choose it. A law that says you must take it turns it into one more thing that comes from the capital.

It also puts the risk on the wrong people. A street vendor who earns $15 a day cannot carry a fall of 10 percent before supper, however good the long-term story is.

There is an argument for the other side. Legal tender status removed the tax on spending it and made banks deal with it. You could do both without forcing anybody. The law did have an exception for those without the technology, and most shops just ignored it.
`, 'coffee-tax tax-demand which-job');

hole('legal-where', 28, 'Is Bitcoin legal where I live?', `
In most places, yes. In the United States, Canada, the European Union, the United Kingdom, Japan, Australia and most of Latin America you may own it, buy it and sell it, and the companies that help you are licensed.

A small group of countries forbid it, such as China, Algeria and Nepal. A larger group lies in between: it is legal to own, but banks are told to keep away, or the rules are so vague that nobody is sure.

Things change, in both directions, and quickly. Look for your own country's financial regulator, and check the date on whatever you read. If you are traveling, it matters where you are, and not only where you are from.
`, 'taxes ban id-why coffee-tax');
deeper('mica', 'legal-where', 'Why do countries regulate it so differently?', `
Because it does not fit a drawer. Is it a currency, a commodity, a security, or property? In the United States the tax office says property, the commodities regulator says commodity, and that has been the settled view for bitcoin for years. The European Union wrote a new set of rules, called MiCA, in force in full since the end of 2024.

It also depends on what a country has to lose. If your currency is weak and people are trying to get out of it, a simple exit looks like a threat. If your currency is strong and you want the business, it looks like an industry.

You can learn something about a government from how nervous it is.
`, 'capital-controls ban legal-tender');

hole('internet-off', 40, 'What happens to Bitcoin if the internet goes down?', `
If it goes down where you are, you cannot send until it is back, and your coins are not affected. The rest of the world carries on.

If a whole country is cut off, miners there would build a small branch of their own. When the link returned, that branch would lose to the bigger one, and payments made inside it would need to be made again. Blockstream has beamed the chain from satellites, so receiving, at least, needs only a dish.

If the internet went down everywhere for good, so would banks, cards, fuel pumps and food deliveries. Your first problem would not be your savings. For the week after that, own some cash and some tins.
`, 'radio dead-end power-out nodes lose-chain', { from: 'network' });
deeper('radio', 'internet-off', 'Can you send bitcoin by radio?', `
Yes, and people have. A signed payment is a couple of hundred bytes, about as long as a text message. Hobbyists have sent one over ham radio across the Canadian border, by text message, and over small mesh radios that need no phone company.

It does not matter who carries it. The payment is already signed, so a messenger can drop it but cannot change it. You could print it as a QR code, post it, and have a stranger scan it in.

At the far end somebody needs a connection to the network. That is the weak spot, and it is a small one. One link anywhere is enough for everyone behind it.
`, 'what-moves signatures spread');

hole('power-out', 24, 'What good is Bitcoin in a power cut?', `
None, for as long as it lasts. You cannot spend it with a dead phone. In that hour a banknote is better, and a candle is better still.

That is why nobody sensible tells you to keep only bitcoin. Different monies are good against different troubles. Cash is for a storm. Gold is for a century. Bitcoin is for a bad government, a failing bank, or a border.

Your coins are unharmed. When the lights come on they are where they were. What you want is not one perfect thing, but a few that do not all fail on the same day.
`, 'internet-off btc-gold cash-war');
deeper('cash-war', 'power-out', 'Is cash disappearing?', `
In shops, slowly. In Sweden it is used for about one purchase in ten. Some places in the United States do not take it, and some states have made that illegal.

Cash has a quality we rarely name: it works without anyone's permission. No company is told about it and no one can decline it. When it goes, every payment you make passes through a firm that can see it, keep a record, and say no.

People often look at bitcoin and see something new and suspicious. In one way it is old-fashioned. It is an attempt to keep what cash can do, person to person and with nobody in between, in a world where everything happens on a screen.
`, 'cbdc surveillance frozen-accounts');

hole('frozen-accounts', 42, 'Can someone freeze my money?', `
In a bank, yes, and it does not take a dictator. A computer flags a strange payment and your card stops working on a Friday night. A court order does it. So does a bank that decides that your line of business is not worth the trouble.

Whole countries have done it at once. Cyprus took part of the larger deposits in 2013. Greece limited withdrawals to 60 euros a day in 2015. Lebanon's banks shut people out of their dollars in 2019, and some depositors went in with weapons to demand their own savings.

Coins that you hold yourself cannot be frozen, because no one stands between you and the ledger. Coins on an exchange can be, just like the bank account.
`, 'canada bail-in freedom-money keys-door cbdc', { from: 'saving keys-door central-banks' });
deeper('canada', 'frozen-accounts', 'What happened in Canada in 2022?', `
Truck drivers and supporters blocked parts of Ottawa for weeks to protest against pandemic rules. In February the government used emergency powers for the first time. Banks were told to freeze the accounts of people involved, without a court order. Around 200 accounts were frozen, for a short time.

People disagree strongly about the protest. The point for money does not depend on that. In a stable democracy, access to one's own bank account was switched off by decree, within days, for political activity.

In 2024 a federal judge found that using the emergency powers had not been justified. By then it had long been over. Some donations had been sent in bitcoin, and those proved harder to stop, though not entirely.
`, 'freedom-money anonymous cash-war');

hole('freedom-money', 38, 'Who needs money that nobody can stop?', `
People for whom the bank is on the other side. In Nigeria in 2020 a women's group was raising money for protests against police brutality, and its bank accounts were shut. It switched to bitcoin. In Belarus a fund paid striking workers with it. In Afghanistan, Roya Mahboob had begun paying women in it years earlier, because many were not allowed an account, or had to hand their wages to a male relative.

WikiLeaks was an early case. In late 2010 Visa, Mastercard and PayPal cut it off, although it had not been charged with anything.

You may dislike some of the people on such a list. Everyone would draw it differently, which is the best argument for a money that has no list.
`, 'activist-risk frozen-accounts remittance anonymous capital-controls', { lesson: 'adoption', from: 'why-value' });
deeper('activist-risk', 'freedom-money', 'Is it safe for activists to use a public ledger?', `
Only with care. The ledger is open to the secret police too. A donation address posted on a website lets anyone see what came in and where it went.

So groups that help activists teach a few habits. Use a new address for each donor. Do not combine coins from different sources. Get coins from people and not from an exchange with your passport on file. Use Lightning for small sums, since those payments are not written to the public ledger. Newer tools let you post one address that turns into a different one for every payment.

It takes some learning, and mistakes last forever. Cash is safer in the same city. It is no help when the money has to cross a border.
`, 'silent-payments glue surveillance');

hole('capital-controls', 28, 'Why do countries stop money from leaving?', `
Because it is fleeing. When people expect the currency to fall, they swap it for dollars, and the swap makes it fall. So the government limits how much each person may exchange or send abroad.

That buys time. It also locks savers in a burning room. Those with connections usually get out first.

Argentina had limits on and off for much of this century. In 2022 it allowed most people $200 a month at the official rate. China allows $50,000 a year. A person with twelve words in their head can walk through the airport with any sum, which is just what the rule was meant to prevent, and is the main reason why such governments dislike bitcoin.
`, 'blue-dollar mica hyperinflation freedom-money', { from: 'portable' });
deeper('blue-dollar', 'capital-controls', 'What is a blue dollar?', `
The street price in Argentina. There was an official rate, at which you could buy very little, and another in back rooms and on street corners in Buenos Aires, where men called arbolitos, little trees, stood and called out "cambio".

At times the street rate was double the official one. The gap told you how much people believed the government.

Everyone knew it. Newspapers printed it daily. Exporters were paid at the bad rate and buyers of imports got the good one, so the gap was also a quiet tax on whoever could not get around it. When you see two prices for the same money, one of them is a wish.
`, 'two-prices gresham first-job-lost');

hole('remittance', 36, 'Can Bitcoin make sending money home cheaper?', `
It can. Migrant workers send home around $700 billion a year. The World Bank puts the average cost at over 6 percent, and it is much more on some routes, so someone who sends $200 loses a day's pay.

Over Lightning the transfer itself costs less than a cent and takes seconds. Some apps now turn dollars into bitcoin, send it, and turn it into local money at the other end, so neither person needs to know.

The hard part is the last mile. Grandma needs cash in a village. Somebody has to swap it, and that costs something. In many countries dollar tokens have grown faster than bitcoin for this, since nobody wants the price to move while the money is on its way.
`, 'last-mile lightning stablecoins sending el-salvador', { lesson: 'lightning', from: 'lightning' });
deeper('last-mile', 'remittance', 'Why is Western Union still in business?', `
Because it has a counter in the village. It has half a million places around the world where you can walk in with a code and leave with banknotes. Building that took more than a century.

You pay for the cash, the staff, the rent, the checks that the law demands, and a poor exchange rate that the leaflet does not mention.

New ways win where people already have phones and shops take digital money. In Kenya that happened in 2007 with M-Pesa, without any bitcoin. In places like that, cheap transfers are nearly solved. Where they are not, moving the money was never the main problem. Turning it into lunch was.
`, 'fees-buying merchant network-effect');

hole('crime', 48, 'Is Bitcoin used by criminals?', `
Yes, as cash is, and cars, and phones. The firms that trace it for the police put known criminal use of all cryptocurrencies at roughly 1 percent of the volume or less, and say that dollar tokens have overtaken bitcoin there.

These figures miss what nobody has found. They also do not include crimes in which the money was made elsewhere and turned into bitcoin later.

For a criminal it has a large drawback. Every move is on record forever, and one slip years later can undo it all. Ransomware gangs like it because the victim can pay from anywhere. Many of them have found out since that the police can read as well.
`, 'silk-road ransomware anonymous cluster stablecoins myths', { lesson: 'myths', from: 'anonymous myths' });
deeper('ransomware', 'crime', 'How did police get the pipeline ransom back?', `
In May 2021 a gang locked the computers of Colonial Pipeline, which carries much of the fuel for the American East Coast. There were lines at gas stations for days. The company paid 75 bitcoin.

A month later the Justice Department announced that it had taken back 63.7 of them. Investigators had followed the coins from address to address and got hold of the private key for the place where most had stopped. They did not say how.

They had not broken anything. If they could, they would have no need for a key. Someone had left it on a server that the FBI could reach. The gang had made the most common mistake there is, and stored it badly.
`, 'keys-door recovery-scam glue');

hole('silk-road', 38, 'What was the Silk Road?', `
A website where you could buy drugs, paid for in bitcoin. Ross Ulbricht started it in early 2011, hidden behind the Tor network. Buyers left reviews, as on any shopping site. For two years it was the main thing that bitcoin was known for.

The FBI arrested him in a San Francisco library in October 2013, with his laptop open. In 2015 he was sentenced to life without parole, a punishment that many thought far too harsh. President Trump pardoned him in January 2025.

It did two things for Bitcoin. It gave it a bad name that took a decade to fade. And it proved, in the ugliest way, that the payments worked when every company in the world would have refused.
`, 'agents-stole crime anonymous freedom-money ordering', { from: 'satoshi' });
deeper('agents-stole', 'silk-road', 'Did the investigators steal from it?', `
Two of them did. Carl Force of the Drug Enforcement Administration, working undercover, extorted and sold information to the very man he was investigating. Shaun Bridges of the Secret Service used a captured administrator's login to help himself to about 20,000 bitcoin. Both went to prison.

They were caught partly because of the ledger. Prosecutors could lay out where each coin had gone, and when, and match it to accounts in the agents' names.

It is a good story to keep in mind when someone says that public records only serve the authorities. The record does not know who is wearing the badge.
`, 'cluster glue bitfinex');

hole('surveillance', 30, 'Can the government see my bitcoin?', `
It can see all the bitcoin there is, as you can. Whether it knows which is yours depends on how you got it. If you bought at a regulated exchange, a record links your name to the withdrawal, and in many countries it now goes to the tax office each year.

After that, software follows the trail. It is good and it is not perfect.

There is nothing wrong in wanting privacy here. You would not hang your bank statement on the front door. Anyone you pay can look up what else that coin was connected to, and that includes your landlord, your employer, and whoever sold you a sofa.
`, 'coinjoin anonymous id-why cluster silent-payments', { from: 'anonymous' });
deeper('coinjoin', 'surveillance', 'What is a coinjoin?', `
Several people make one payment together. Fifty of them each put in a coin and each get an equal amount back at a new address. An outsider sees fifty coins go in and fifty identical ones come out, and cannot say which belongs to whom.

Nobody has to trust the others. Everyone signs only if their own output is there.

It has had a rough time in court. The makers of a well-known wallet that offered this, Samourai, were arrested in 2024 and later sentenced to prison. The dispute is over whether writing such software means running a money business. Some exchanges question coins that have been through one, so it can cost you convenience.
`, 'glue whole-output cypherpunks');

hole('silent-payments', 22, 'Can one address give me privacy?', `
A newer design tries to. With silent payments you publish a single code, on a website or a business card. Each person who pays you uses it to work out a different, fresh address that only you can find. Someone who watches the chain sees nothing that links them.

It solves an old annoyance. The advice is to use each address once, and you cannot print a new one on every poster.

The price is work for your wallet. It has to check each new payment on the chain to see whether it is meant for you, and that is heavy for a phone. It is described in BIP 352, and wallets are adding it one by one.
`, 'shared-secret public-keys anonymous surveillance', { from: 'public-keys' });
deeper('shared-secret', 'silent-payments', 'How can two strangers agree on a secret in public?', `
With one of the loveliest tricks in mathematics. In 1976 Whitfield Diffie and Martin Hellman showed how two people can shout numbers at each other across a crowded room and end up with a secret that nobody else knows.

Picture mixing paint. You both start with the same yellow. Each adds a private color and hands the mixture over. Each adds their own private color to what they received. Now both have the same shade, and those who saw only the mixtures cannot separate them.

With curves, the mixing is multiplication and the unmixing is what nobody knows how to do. Your browser did this a moment ago in order to load this page.
`, 'secp public-keys break-curve');

hole('wall-street', 40, 'Is Wall Street taking over Bitcoin?', `
It has bought a lot. American funds hold about 1.2 million coins, close to 6 percent of all there will be. BlackRock's alone has around 800,000. One company, Strategy, holds about 850,000. These people did not come for the revolution.

It cuts both ways. They bring money, attention, and lawyers who know their way around Washington. They also gather coins in a few hands, and they like customers who never withdraw.

They cannot change the rules by owning coins. Holding does not give votes. The risk is softer: that nearly everyone ends up with an account and hardly anyone with a key, and then what the big custodians want is what Bitcoin is, for most people.
`, 'strategy who-holds-etf who-can-stop etf-or-coin receipts', { lesson: 'adoption', from: 'who-controls' });
deeper('hard-fork-etf', 'wall-street', 'Who picks the winner if Bitcoin splits?', `
Each person, by choosing what to run and what to buy. After a split there are two coins, everyone who held one before has both, and the market puts a price on each.

Large holders matter there, because they can sell one side. The papers of the American funds say that in case of a split the sponsor will decide which one counts as bitcoin for the fund. Holders of the fund will not be asked.

In 2017 it was settled within weeks, by users and markets together. It might be harder next time, with a million coins under one roof. It is one of the better reasons to hold at least some of your own.
`, 'block-war who-can-stop bitcoin-cash');

hole('strategy', 36, 'Why does Strategy keep buying bitcoin?', `
Its chairman, Michael Saylor, decided in 2020 that holding cash was a slow loss. The company, then called MicroStrategy, sold software. It started putting its spare cash into bitcoin, then borrowed to buy more, then issued shares and other papers to buy more still. By November 2026 it had about 850,000 coins.

While the shares trade for more than the bitcoin behind them, it can sell new shares, buy coins, and end up with more bitcoin per share. It is clever and it is legal.

It also depends on people paying that extra. When the price falls and the extra disappears, the machine stalls, and the interest and dividends still have to be paid. It has been through deep falls before. It has not been through one at this size.
`, 'treasury-copy wall-street borrower liquidation', { lesson: 'adoption' });
deeper('treasury-copy', 'strategy', 'What happens to the companies that copied it?', `
Some will be fine and some will not. Dozens of small firms put bitcoin on their books, often with borrowed money and little else to their name. As long as the price rose, investors paid more for the wrapper than for what was in it.

In a fall, that flips. A company with $100 million in bitcoin may trade for $70 million, and owe $50 million that is due next year. Then it has to sell coins at a bad moment. In October 2026 the miner MARA sold over 13,000 to pay off a loan.

If you want bitcoin, a company that holds it adds a boss, debts and running costs. Sometimes that is worth paying for. Ask what you are getting for it.
`, 'liquidation monetary-premium etf-or-coin');

hole('stablecoins', 46, 'What is a stablecoin?', `
A token that is meant to be worth one dollar. A company takes your dollar, puts it mainly in short-term government debt, and gives you a token that you can send at any hour to anyone with a phone. The company keeps the interest.

They are hugely popular, above all where local money is bad. For someone in Lagos or Istanbul, a digital dollar is a big step up.

They are the opposite of Bitcoin in most ways that count. There is an issuer, who can freeze your tokens and has done so many times. You trust that the reserves are there. And it is a dollar, so it melts along with all the others.
`, 'tether depeg stable-law cbdc remittance dollar', { lesson: 'altcoins', from: 'dollar bitcoin-money' });
deeper('tether', 'stablecoins', 'Is Tether really backed?', `
It says so, and publishes a report each quarter. The report lists mostly US government debt, along with some gold, bitcoin and loans. It is a snapshot confirmed by an accounting firm. When we last checked, the company had not completed a full independent audit.

It has a history. In 2021 an American regulator fined it $41 million, having found that it had held enough dollars to back its tokens only about a quarter of the time in the period it looked at.

Today the company is one of the bigger holders of American debt and earns billions a year. It has met every wave of withdrawals so far. The honest summary is that it probably has the money, and that probably is a strange word to use about a dollar.
`, 'reserve-proof depeg receipts');

hole('depeg', 28, 'Can a stablecoin fail?', `
Yes. The worst case was Terra in May 2022. Its dollar token was not backed by dollars. It was held up by a second token and a promise that you could always swap one for the other. When confidence went, both spiraled down, and around $40 billion was gone within a week. Its founder, Do Kwon, later pleaded guilty to fraud.

The backed ones are sturdier, but have wobbled. In March 2023 USDC fell to 87 cents for a weekend, because part of its reserve was in Silicon Valley Bank when it failed. It recovered once the government guaranteed the deposits.

A peg is a promise with a price tag on it. It looks like a fact until the day everyone checks.
`, 'terra receipts-break stablecoins bank-run', { lesson: 'altcoins' });
deeper('terra', 'depeg', 'Why did Terra pay 20 percent interest?', `
To get people in. Its savings scheme, Anchor, paid nearly 20 percent a year on something that was supposed to be a dollar. Hardly any borrowers paid that much. The difference came out of a reserve that the founders kept topping up.

It worked as advertising. Most of the tokens in existence sat in that one scheme, and people who had never bought a cryptocurrency put in their savings, because it was "stable".

When the subsidy looked like running out, large holders left first. The design turned each exit into newly made tokens of the second kind, whose price fell, so that more had to be made. If you want to see a hyperinflation in five days, the data is all there.
`, 'yield hyperinflation ponzi');

hole('stable-law', 24, 'Why did the US pass a law on stablecoins?', `
Partly to protect people, and partly because it helps to sell government debt. The GENIUS Act, signed in July 2025, says that issuers must hold a dollar in cash or short-term Treasury bonds for each token, publish their reserves, and freeze tokens when ordered to.

Each token that is sold in Buenos Aires or Lagos then puts another dollar into American bonds. Foreigners end up lending to Washington without quite meaning to.

So a technology that began as a way around the state has turned into a pipe that carries the dollar further than any bank could. Bitcoin people argue about whether that is a stepping stone or a detour.
`, 'exorbitant stablecoins full-faith cbdc');
deeper('exorbitant', 'stable-law', 'What is the exorbitant privilege?', `
A phrase from France in the 1960s, usually credited to its finance minister at the time, Valery Giscard d'Estaing. Other countries must sell goods to earn dollars. America can make them.

Because the world wants dollars for trade and savings, the United States can borrow more cheaply and for longer than others, and buy more than it sells. It pays in something that it prints, and much of it never comes back.

There is a cost at home. Steady demand for dollars keeps the currency strong, which makes American goods dear and hollowed out some of its industry. Economists disagree about how much of each. People who lost a factory job and those who own bonds see it differently.
`, 'petrodollar seigniorage gold-window');

hole('cbdc', 38, 'What is a CBDC?', `
A digital currency issued straight by a central bank. Today your bank balance is a claim on your bank. With a CBDC you, or more likely your bank on your behalf, would hold money on the central bank's own system.

The Bahamas, Jamaica and Nigeria have launched one, and few people use them. China has run large trials. The European Central Bank is preparing a digital euro. In the United States an executive order in January 2025 stopped work on one.

It would make payments cheap and quick. It would also make it possible to see each payment, set limits, or give money an expiry date. Its designers promise not to. The question is whether you trust everyone who will ever hold that office.
`, 'expiry-money cash-war surveillance stablecoins central-banks', { from: 'central-banks fiat' });
deeper('expiry-money', 'cbdc', 'Can money be programmed to expire?', `
It has been tried. In some of China's trials, digital money was handed out by lottery and had to be spent within days, or it vanished. The aim was to get shops going again after the pandemic, and it did.

The idea is older than computers. In 1932, in the Austrian town of Woergl, the mayor issued notes that lost 1 percent a month unless you stuck a stamp on them. People spent them fast, unemployment fell, and the central bank had it banned a year later.

Look at what it shows. Money that rots gets spent, and is no good for saving. Ordinary inflation does the same more slowly, and nobody has to stick on a stamp.
`, 'stored-time freeze-spending saving');

hole('altcoins', 50, 'What is the difference between Bitcoin and crypto?', `
Bitcoin has no founder in charge, no company, no marketing budget, and a supply that has not changed since the start. Nobody got any before the public could.

Nearly everything else was launched by people you can name, who kept a share for themselves, and who can still change the rules. Many are more like shares in a start-up without the legal protection. Some are run by honest people with real ideas, and many were made to be sold.

There have been well over 20,000. Most are dead. If someone uses the word crypto to talk about bitcoin, or the other way around, ask which one they mean. It is the first thing that people selling tokens would like you to mix up.
`, 'premine ethereum memecoins stablecoins zcash network-effect fork-own', { lesson: 'altcoins', from: 'how-bitcoin bubble myths' });
deeper('premine', 'altcoins', 'What is a premine?', `
Coins that the founders make for themselves before anyone else can take part. For Ethereum it was about 72 million coins, most of them sold in advance to raise money. For XRP it was all 100 billion.

It is not always wicked. Someone has to pay the developers. But it means that the project has owners, and owners have interests. When they sell, you are the one they are selling to.

Satoshi announced the software, published it, and mined alongside whoever turned up. The first block carries a newspaper headline, which shows that it was not made much earlier than claimed. It had an advantage that nobody can repeat: in 2009 no one knew that this was worth cheating for.
`, 'genesis-headline early-unfair living-founder');

hole('ethereum', 42, 'What is Ethereum, and is it better than Bitcoin?', `
It is trying to do something else. Bitcoin is a money that does little and changes slowly. Ethereum, launched in 2015, is a shared computer on which people can run programs: exchanges, loans, games, tokens.

That gives it more uses and more ways to break. Bugs in programs that run on it have cost users billions. Its rules change often. It moved from mining to staking in 2022, and its money supply policy has been altered several times. It has a well-known founder whose opinion carries weight.

If you want a platform to build on, those are fair trades. If you want something to save in for thirty years, a thing that keeps being improved is a thing that keeps being changed.
`, 'dao pos no-loops altcoins consensus', { lesson: 'altcoins' });
deeper('dao', 'ethereum', 'What was the DAO hack?', `
In 2016 people put about $150 million into a program on Ethereum that was to act as an investment fund with no managers. Its motto was that the code is the law. In June somebody found a flaw and drew out around a third of the money. By the code's own rules it was allowed.

The community had a problem. After weeks of argument, the developers put out a change that moved the money back, as if it had not happened. Most people followed. Those who refused kept the old chain, which still exists as Ethereum Classic.

It was kind to the victims. It also answered the question of whether the history can be edited, if enough of the right people want it.
`, 'overflow who-can-stop order-free');

hole('memecoins', 28, 'Why do people buy memecoins?', `
For fun, for company, and because somebody they have heard of got rich. They cost nothing to make. You can have your own token in a few minutes, with a picture of a dog.

There is no pretense of value, which some find refreshing. The game is to buy before the others and sell before the others. Since each gain is someone else's loss, minus fees, most players lose. Studies of the big launch sites found that only a tiny share of wallets ever made a serious profit.

If you treat it as a lottery ticket, there is no harm. The harm comes when the maker holds most of the supply, gets a celebrity to post about it, and sells.
`, 'rug altcoins bubble giveaway', { lesson: 'altcoins' });
deeper('rug', 'memecoins', 'What is a rug pull?', `
The makers disappear with the money. They launch a token, put some real value in a pool so that it can be traded, and whip up interest. When enough people have bought, they pull out the pool. What you own is still there, and no one can buy it from you.

A slower version is more common. The team holds half the supply through dozens of wallets that look unrelated, and sells a little each day while telling everyone to hold.

Some tokens are written so that you can buy and cannot sell. In all of these, you only find out by reading code that few people can read. If the plan is that somebody will buy it from you for more, ask who that somebody will be, and why they have not been told.
`, 'ponzi premine scam-spot');

hole('zcash', 26, 'Could coins be counterfeited without anyone noticing?', `
In a coin that hides its amounts, yes, and in 2026 it nearly happened. In late May a researcher found a flaw in Zcash's private pool that had been there for four years. Anyone who had spotted it could have made unlimited coins without a trace.

The team fixed it in days. No one can say for sure whether it had been used, because the amounts are hidden by design.

It is a hard trade. Privacy for amounts is a good thing to want. But in Bitcoin, every node adds up the coins, so extra ones would stand out at once. Bitcoin chose to have a supply that anyone can check, and pays for it with less privacy.
`, 'hide-amounts audit-supply bug-2018 anonymous', { lesson: 'altcoins', from: 'altcoins' });
deeper('hide-amounts', 'zcash', 'How can you prove something without showing it?', `
Imagine a friend who cannot tell red from green. You have two balls, one of each, and claim that they differ. He hides them behind his back, swaps them or not, and shows you one again. You say whether he swapped. If you are right twenty times running, he is convinced, and he still does not know which is red.

That is a zero-knowledge proof. In a coin, it can show that the inputs and outputs balance and that nobody made money, without giving the amounts.

It is remarkable, and it is complicated. A mistake in the mathematics is invisible in the same way that the amounts are. The simplest check in Bitcoin is an addition that you could do on paper.
`, 'silent-payments zcash taproot');

hole('fork-own', 28, 'Why can\u2019t someone just copy Bitcoin?', `
They can, and thousands have. The code is free. You can download it, change the name, and have your own coin with 21 million units this afternoon.

What you cannot copy is everyone else. Your coin has no miners, so it is easy to attack. It has no shops, no exchanges and no history. And if you could make one, so could your neighbor, so why would anyone hold yours?

It is a bit like copying the rules of English and inviting people to come and speak it with you. The scarce thing is the agreement. People have agreed once on a digital money that nobody controls, and each copy is evidence of which one they agreed on.
`, 'bitcoin-cash network-effect altcoins scarce block-war', { from: 'scarce cap21' });
deeper('bitcoin-cash', 'fork-own', 'What happened to Bitcoin Cash?', `
It split off on August 1, 2017, with bigger blocks. Everyone who held bitcoin got the same number of the new coins. It had famous backers, a large miner behind it, and a good argument: payments should be cheap for ordinary people.

In late 2017 one coin was worth over a fifth of a bitcoin for a short time. Since then it has fallen to well under a hundredth. In 2018 it split again, after a quarrel among its leaders.

Its blocks are mostly close to empty. Cheap space was not what people were short of. They wanted the money that the most other people held and that was hardest to change, and a coin born from changing the rules had already shown which it was.
`, 'block-war network-effect gresham');

hole('nft', 24, 'What happened to NFTs?', `
In 2021 people paid millions for tokens linked to digital pictures. One by the artist Beeple went for $69 million at Christie's. Cartoon apes cost as much as a house.

Then it stopped. A study in 2023 looked at over 70,000 collections and found that most of them had a market value of zero.

What was sold was usually an entry on a chain that pointed at a file kept somewhere else. The entry was scarce and the picture was not. The idea of owning a digital thing is not silly, and will probably come back in a duller form such as tickets. It is a handy example of how scarcity alone does not make something worth having.
`, 'ordinals bubble scarce memecoins', { from: 'altcoins' });
deeper('ordinals', 'nft', 'Why are there pictures in the Bitcoin blockchain?', `
Because space in a block is for sale and the rules do not ask what you put there. In January 2023 a developer named Casey Rodarmor released a way to number individual satoshis and attach files to them. Within months there were millions: pictures, text, an entire small video game.

It made people cross. It drove up fees for ordinary payments, and every node has to store the stuff. Others said that whoever pays the fee may use the space, and that a network that starts judging what is a proper payment has given up something.

There is no clean way to stop it. If you block one method, people hide the data in another that does more harm. For now, high fees do the policing.
`, 'vbyte filter-war order-free');

hole('ai-money', 34, 'Will AI use Bitcoin?', `
It might. A program cannot open a bank account. It has no passport and no face to show. It can hold a key and pay for something in a second, and that is all Bitcoin asks for.

People are already building this. One approach has a website answer a request with a small Lightning bill, which the software pays before it gets the data. Amounts of a tenth of a cent are possible, which no card network can handle.

Dollar tokens can do much of the same and do not jump in price, and the large firms are backing those. So what an AI would pay with is open. That machines will pay each other for things seems a safe bet.
`, 'ai-tokens lightning stablecoins cheap-intelligence', { lesson: 'deflation', from: 'lightning cheap-intelligence' });
deeper('ai-tokens', 'ai-money', 'Does AI compete with miners for power?', `
Yes, and it is outbidding them in places. Both want cheap electricity, land, cooling and a connection to the grid, and that takes years to get. A site that already has all of it is worth more to an AI company than the bitcoin it could mine.

Several large miners have signed long contracts to host AI machines, and some hardly mine now. The market has rewarded them for it.

There is a difference that leaves room for both. A data center for AI wants to run every minute of the year. A miner can shut off in seconds and live on what is left over. If this goes on, mining will move further toward power that nobody else can use, which is where it does the least harm.
`, 'trapped-power miners-bid energy');

hole('green', 36, 'Is Bitcoin bad for the climate?', `
It uses power, and some of that power comes from coal and gas, so yes, it has a footprint. Estimates of the electricity run from about 100 to 180 terawatt hours a year, which is less than one percent of the world's. Studies of how much of it is clean come out at around half, and vary with who paid for them.

It is an odd customer. It can go anywhere, stop at once, and does not care what time it is. That can help a wind farm get built. It can also keep an old fossil fuel plant running, as happened in New York and Montana.

If you think that the thing is worthless, any amount is too much. If you think it is useful, you would compare it with other useful things.
`, 'flare energy trapped-power heat-reuse ai-tokens', { lesson: 'caseagainst', from: 'energy' });
deeper('flare', 'green', 'Can mining cut methane?', `
In some cases. Oil wells give off gas, and where there is no pipeline it is burned on the spot, or simply let out. Methane that escapes warms the planet around eighty times as much as carbon dioxide over twenty years. The flames in the desert miss some of it.

Put a generator and a container of miners next to the well and the gas is burned more completely, and pays for itself. The same works on landfills, which leak methane for decades.

The amount is small beside the oil industry's total, and there is a fair objection: it makes the well a bit more profitable. As ways to use electricity go, turning a leak into money is one of the better ones.
`, 'trapped-power miners-bid green');

hole('heat-reuse', 20, 'Can a miner heat my house?', `
Yes. Every bit of electricity that goes into a mining machine comes out as heat, exactly as it would from an electric heater of the same size. The machine just does sums on the way.

So if you heat with electricity anyway, you might as well get some bitcoin for it. People warm greenhouses, swimming pools and garages. In Finland, a mining company supplies heat to the pipes that warm thousands of homes.

It does not beat a heat pump, which moves three or four times as much warmth for the same power. And machines are noisy and dear. It makes sense where you need heat for much of the year and have no better way to get it.
`, 'earn-mining energy flare', { from: 'earn-mining' });
deeper('heat-end', 'heat-reuse', 'Where does the energy go in the end?', `
Into the air. The electricity becomes heat in the chips, the fans blow it out, and it spreads until it cannot be told from the weather. Nothing is stored in the coin. You cannot turn a bitcoin back into power.

People say that bitcoin is stored energy. It is a nice line, and it is wrong in the plain sense. What is stored is evidence. The hash shows that a certain amount of work was very probably done, and nothing can undo that.

A better picture is a stone wall. The effort that went into it is gone, and you cannot get it back. The wall is still there, and anyone who wants to be on the other side has to deal with it.
`, 'electricity-price pow costliness');

hole('concentration', 32, 'Do a few whales own all the bitcoin?', `
The biggest addresses hold a lot, and most of those belong to exchanges and funds that look after coins for millions of people. The largest single private owner is almost certainly Satoshi, with around a million coins that have never moved.

If you count people rather than addresses, it is still uneven, as wealth usually is. It has been getting more even over time as early owners sold.

What matters is what owning a lot allows you to do. You can move the price. You cannot change the rules, print more, or take anyone else's. In most systems, those who have the most money get to write the laws about it. Here they are just rich.
`, 'whale-move wall-street satoshi early-unfair who-controls', { lesson: 'caseagainst', from: 'who-controls' });
deeper('whale-move', 'concentration', 'Can a whale crash the price?', `
For a while. Someone who dumps ten thousand coins at once on one exchange will push it down hard, set off forced sales, and perhaps buy back lower. It takes a big stake and strong nerves, and it is illegal in some places if done to mislead.

More often a whale wants to sell without anyone noticing. Dumping gets a bad price. So they go through dealers who find a buyer and settle quietly. In July 2025 a dealer sold more than 80,000 coins for a single early owner, over $9 billion worth, and the price barely moved.

When you see an alert that an old wallet has woken up, remember that moving is not selling. Often somebody is just tidying up.
`, 'liquidation two-prices mark-lost');

hole('bank-vs', 30, 'Will Bitcoin replace banks?', `
Not most of what they do. People will still want a loan for a house, someone to look after things for them, and a person to shout at. None of that needs a new kind of bank or goes away with a new kind of money.

What it changes is that you have a choice. Until now, holding money electronically meant having an account with somebody. Now you can hold it yourself, and use a bank only for the services you want.

Many people will be glad to pay a firm to hold their coins, and there will be banks for it. The difference is that you can leave with your money in ten minutes. That tends to improve the service.
`, 'narrow-bank bank-run receipts keys-door frozen-accounts', { from: 'who-creates' });
deeper('narrow-bank', 'bank-vs', 'Could a bank simply keep all of my money?', `
You would think so. A bank that just held your deposits, with no lending, could never have a run. It would have to charge you a small fee, since it would earn nothing from your money.

Somebody tried. In 2017 a firm called TNB wanted to take deposits and leave them all at the Federal Reserve. The Fed held up its account for years. It argued, among other things, that money might flee to it from ordinary banks in a crisis.

Think about what that says. A completely safe bank was a problem because people might prefer it. The system needs you to lend it your money, and most people do not know that they are doing so.
`, 'receipts who-creates bank-run');

hole('bank-run', 32, 'What caused the bank failures of 2023?', `
Silicon Valley Bank had taken in a flood of deposits when rates were near zero, and bought long-term government bonds with them. Then rates rose quickly and the bonds lost value. On paper the bank was close to empty.

Its customers were start-ups who all talked to each other. On March 9 they tried to take out $42 billion in a day, most of it by phone. The next morning it was closed. Signature and First Republic followed within weeks.

The government covered every deposit, even above the insured limit of $250,000. The bonds were the safest assets in the world, and that was the point. They would pay in full, in thirty years. The customers wanted their money on Friday.
`, 'fdic receipts-break elastic depeg', { from: 'receipts central-banks' });
deeper('fdic', 'bank-run', 'Is my bank deposit really insured?', `
In the United States, up to $250,000 per person, per bank. No one has lost a cent of insured money since 1933. It is one of the more successful things a government has done.

The fund behind it holds a bit over 1 percent of what it insures. That is plenty for one bank, or ten. If they all went at once, the money would have to come from the Treasury, and in the end from the Federal Reserve, which can create it.

So your number is safe. That is a promise they can always keep. What the number would buy after a rescue on that scale is not covered, and there is no fund for it.
`, 'elastic promise inflation');
deeper('bail-in', 'bank-run', 'What is a bail-in?', `
The opposite of a rescue from outside. When a bank fails, those who are owed money by it take the loss: first the shareholders, then the bond holders, and then, if that is not enough, depositors above the insured limit.

It was done in Cyprus in March 2013. The banks were shut for almost two weeks. When they opened, people with more than 100,000 euros in the Bank of Cyprus had lost 47.5 percent of what was above that line, and got shares in the bank for it.

Many countries wrote this into law afterward. It is arguably fairer than making taxpayers pay. It is also a good reminder that a deposit is a loan you have made, and that the bank wrote the contract.
`, 'frozen-accounts narrow-bank receipts');

hole('quantum-threat', 46, 'Will quantum computers break Bitcoin?', `
A big enough one could work out a private key from a public key. None exists. The machines of today have too few parts and make too many errors.

The distance is shrinking. In March 2026 researchers at Google lowered their estimate of what it would take, to roughly 1,200 near-perfect qubits, which might mean several hundred thousand real ones. Nobody has built anything close.

The coins at risk first are those whose public key can already be seen. Mining is much less affected. New signatures that hold up exist, and work on putting them into Bitcoin has begun. The hard part is getting everyone to agree and to move in time, since that would take years.
`, 'quantum-lost break-curve key-hashed faster-computers bank-quantum', { lesson: 'quantum', from: 'go-to-zero secp faster-computers' });
deeper('quantum-lost', 'quantum-threat', 'What would happen to Satoshi\u2019s coins?', `
They would be among the easiest to take. The oldest coins were paid straight to public keys, which are there for all to see. Their owner would have to move them to safety, and may be dead.

So there is an awkward choice ahead. Leave them, and one day whoever has the first good machine helps themselves to a million coins and more. Or agree on a date after which old-style coins cannot be spent, which means taking them out of the owner's hands without asking.

One breaks the promise that your coins are yours. The other hands a fortune to a thief or a government. Proposals for both are on the table, and people who agree about everything else are on opposite sides.
`, 'mark-lost satoshi who-can-stop');
deeper('bank-quantum', 'quantum-threat', 'Would quantum computers break banks first?', `
They would threaten the same mathematics that protects websites, messages and payments. In that sense everyone has the problem.

Banks and browsers have an easier job, though. A company can update its servers in a weekend, and many have already started. If something goes wrong, a bank can reverse it. Bitcoin has no one to press the button, and no way to undo.

So "everything else would break first" is a comfortable answer and only half of one. Secret messages recorded today could be read later, which is the more pressing worry for governments. For Bitcoin, the point to watch is whether the upgrade is agreed on long before it is needed.
`, 'covenants break-hash who-maintains');

hole('scale', 40, 'Can Bitcoin handle the whole world?', `
Not directly. The main chain fits somewhere around five to ten payments a second. If all eight billion of us wanted to make just one each, it would take decades.

That was chosen. Every node checks every payment, so more payments mean more work for each of them, and fewer people who can take part.

So the load has to go on top. Lightning moves payments off the chain. Companies can settle among themselves. Other designs let groups share one coin. Gold worked like that too, with bars in the cellar and paper in the street. The question is how much of the freedom at the bottom reaches the people at the top. That is not solved yet.
`, 'layers lightning blocks block-war bank-vs', { lesson: 'lightning', from: 'how-bitcoin lightning blocks' });
deeper('layers', 'scale', 'What is a layer 2?', `
A system built on top that leans on the one below to settle disputes. You make your payments up there, fast and cheap, and go down to the chain only to get in, to get out, or if someone cheats.

The test is that last part. If the company or your partner vanishes, can you still get your coins without asking anyone? With Lightning you can, as long as you are online now and then. With many other things that call themselves layer 2, you cannot. A small group holds the coins and you have a claim.

That is not always bad. For pocket money it may be fine. Just know which one you are using. The word "layer" is on both labels.
`, 'exchanges hashed-timelock covenants');

hole('digital-gold', 44, 'Why is Bitcoin called digital gold?', `
Because it is used in a similar way. People hold it for a long time, it is hard to make more of, no government issues it, and it pays no interest. The process of making new coins was even called mining.

The comparison helps to explain it at a party. It can also mislead. Gold is calm by comparison, and tends to hold up when shares crash. Bitcoin has mostly fallen along with them, at least at first. So far it acts more like a young technology company in a panic.

It also undersells it. You cannot send gold by phone or check a bar with a free program. Think of it as something that would like to grow into the job, and is still on probation.
`, 'risk-asset btc-gold monetary-premium volatility store', { lesson: 'goldvsbtc', from: 'btc-gold bitcoin-money' });
deeper('risk-asset', 'digital-gold', 'Why does bitcoin fall when the stock market falls?', `
In a panic, people sell what they can. Bitcoin trades day and night, there is always a buyer at some price, and those who borrowed to own it have no choice. So it goes early and it goes far. In March 2020 it lost half its value within two days.

It is also owned more and more by the same people who own shares, and their computers sell both when they get nervous.

Over longer stretches it has gone its own way. After that crash it was at a new high within nine months. If you need something that will be up in the week when everything else is down, this has not been it. If you can wait some years, it is a different question.
`, 'liquidation wall-street four-year');

hole('backed', 48, 'What is Bitcoin backed by?', `
Nothing that you could collect. There is no gold in a vault and no company with earnings. If you ask to exchange it for something at the door, there is no door.

The dollar has none either. What it has is a state that demands taxes in it and an army of lawyers who enforce contracts in it. That is real support, and it is a different thing from backing.

Bitcoin has the rules, the energy that makes the past expensive to change, and tens of thousands of people who refuse to accept any other version. You could call that backing, and some do. We think it is more honest to say that it does not have any, that gold never had any, and that a thing you hold yourself does not need any.
`, 'why-value intrinsic full-faith pow', { lesson: 'myths', from: 'why-value fiat dollar' });
deeper('counterparty', 'backed', 'What does it mean to have no counterparty?', `
That nobody has to keep a promise for you to have your money. A bank balance is worth something if the bank is good for it. A bond needs a borrower who pays. A share needs a company that survives. Behind each of them is somebody who could let you down.

A gold coin in your drawer is not like that, and nor is a banknote, up to a point, or a bitcoin with your own key. They are things, and the others are claims.

In normal times claims are better. They pay interest, and somebody looks after them. The difference shows about once in a generation, all at once, when it turns out that the people who made the promises had been relying on each other.
`, 'receipts-break bail-in keys-door');

hole('bitcoin-symbol', 22, 'Why is it called Bitcoin?', `
A bit is the smallest piece of information, a yes or a no, and a coin is a coin. Satoshi registered the name bitcoin.org in August 2008. Before that the working title seems to have been Electronic Cash, or Netcoin.

People write Bitcoin with a capital for the network and bitcoin with a small letter for the money, and nobody keeps to it.

The first logo was a gold coin with the letters BC. Satoshi drew a better one with a B and two strokes in 2010. The orange circle that is now everywhere was posted on the forum later that year by someone who used the name Bitboy and wanted nothing for it. We still do not know who that was.
`, 'sats satoshi early-days whitepaper', { lesson: 'lore', from: 'satoshi' });
deeper('ticker', 'bitcoin-symbol', 'Why is it BTC in some places and XBT in others?', `
There is an international list of codes for currencies. The first two letters stand for the country, so USD is the United States and its dollar. By that rule BTC would belong to Bhutan, whose code is BT.

Things without a country start with an X. Gold is XAU, silver is XAG. So some trading firms used XBT to be correct. It never became official, and by now most people have gone back to BTC.

It is a small thing and quite telling. The people who keep the list had to work out where to put a money that comes from nowhere. The drawer that it fits into best is the one with the metals.
`, 'digital-gold mica gold-won');

hole('religion', 26, 'Is Bitcoin a cult?', `
It has some of the furniture. A founder who vanished, a sacred text of nine pages, a set of phrases, days that are celebrated, and people who will not speak to you any more if you buy the wrong coin.

Any group that forms around something new and unpopular looks a bit like that. It holds together when others laugh, and it has trouble hearing criticism.

The useful difference is that nobody can throw you out. You can use it and think that the people are unbearable. The software does not ask what you believe, and it lets you check every claim about itself. A cult would rather that you did not. If you meet someone who gets angry at a question, that tells you about the person.
`, 'orange-pill skeptic-best myths cypherpunks', { from: 'myths' });
deeper('change-mind', 'religion', 'What would prove that Bitcoin has failed?', `
Anyone who believes in something ought to be able to answer that. Here is our list.

If the limit of 21 million were raised. If ordinary people could no longer afford to run a node. If payments were blocked for months because of who sent them, and nobody could get around it. If the fees never came and the security ran down. If ten years from now it were used only for betting on its price.

The first would finish it in a day. The others would be slow, and people would find excuses for each. None of them has happened. The last is the one that we think about most, and what is on this site is partly an attempt to do something about it.
`, 'pay-miners who-controls which-job lindy');
