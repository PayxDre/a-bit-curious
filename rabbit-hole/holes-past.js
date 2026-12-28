// Down the Rabbit Hole: how Bitcoin got here, and what money did to people before and after 1971.
'use strict';

/* ── Bitcoin's own history ── */

hole('early-days', 46, 'What was Bitcoin like at the beginning?', `
Quiet. In January 2009 Satoshi released the software to a mailing list, and most who read it shrugged. For days the network may have been one or two computers.

There was no price. People ran it overnight, picked up fifty coins at a time, and often deleted them to make space. In October 2009 someone worked out a rate from his electricity bill: 1,309 coins to the dollar. A website gave away five coins to anyone who solved a simple puzzle.

Those who stayed were programmers with an interest in money, or the reverse. They argued, fixed bugs, and teased each other. It is worth reading the old forum. It does not sound like people who knew what they had.
`, 'hal genesis-headline overflow pizza satoshi cypherpunks howells', { lesson: 'lore', from: 'satoshi blockchain' });
deeper('hal', 'early-days', 'Who was Hal Finney?', `
The first person besides Satoshi to run the software, and the first to be sent coins, ten of them, on January 12, 2009. The day before, he had posted two words on Twitter: "Running bitcoin".

He was a cryptographer who had worked on PGP and had built a proof of work token of his own in 2004. While others on the mailing list found holes, he asked good questions.

In the same year he was diagnosed with ALS. As his body failed he went on programming, using software that followed his eyes. He sold some of his coins to pay for care. He died in 2014 and his body is kept frozen, as he had wished. Many people think he was Satoshi. He always said that he was not.
`, 'hashcash finney cypherpunks living-founder');

hole('genesis-headline', 34, 'What is the hidden message in the first block?', `
A newspaper headline: "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks". Satoshi typed it into the free space of the first block's coinbase.

It has a practical use. Nobody could have known that headline before that day, so it shows that the chain was not started in secret earlier.

And it is hard to read it as chance. The British finance minister was about to rescue the banks for the second time in three months, with public money. Satoshi never explained the choice. But of all the headlines on all the front pages that morning, that is the one that is now stored on tens of thousands of computers.
`, 'crisis-2008 genesis-coin coinbase-tx timestamp-server', { lesson: 'satoshi' });
deeper('crisis-2008', 'genesis-headline', 'What went wrong in 2008?', `
Banks had lent money to people who could not pay it back, bundled the loans, and sold the bundles as safe. Everyone had borrowed to buy more of them. When house prices turned, nobody knew who was holding the bad ones, so nobody would lend to anyone.

Lehman Brothers failed on September 15. Within weeks governments had put in hundreds of billions. In the United States close to ten million homes went to foreclosure or forced sale in the years after.

The part that people remember is who was rescued. The gains had been private and the losses were shared out. Six weeks after Lehman, somebody using a false name sent nine pages about a money without banks to a mailing list.
`, 'elastic open-market moral-hazard whitepaper');

hole('cypherpunks', 34, 'Who were the cypherpunks?', `
A loose crowd of programmers in the 1990s who thought that privacy would have to be built, since nobody was going to grant it. They met in the Bay Area and argued on a mailing list.

Eric Hughes wrote their manifesto in 1993. It opens: "Privacy is necessary for an open society in the electronic age." And later: "Cypherpunks write code."

The list reads like a guest book for what came after. Adam Back, Nick Szabo, Wei Dai and Hal Finney were around it, as was Julian Assange. Digital cash was one of their favorite problems, and they had been failing at it for more than fifteen years when somebody turned up with a paper that dealt with the part they were stuck on.
`, 'crypto-wars before-bitcoin hal silent-payments surveillance', { from: 'before-bitcoin whitepaper' });
deeper('crypto-wars', 'cypherpunks', 'Was encryption once illegal to export?', `
Yes. In the United States strong encryption was on the same list as weapons until the late 1990s. Phil Zimmermann released PGP, a free tool for private email, in 1991. It spread abroad, and he was under criminal investigation for three years.

People found ways to make the rule look silly. The entire program was printed as a book, since books are protected speech, and scanned in again in Europe. Others wore a short piece of forbidden code on a T-shirt.

The government dropped the case in 1996, and later most of the rules. Online shopping would not exist otherwise. When someone says that a piece of mathematics should be banned, it is useful to know that this has been tried.
`, 'cypherpunks ban shared-secret');

hole('overflow', 30, 'Has Bitcoin ever been hacked?', `
The coins of careless people and companies, constantly. The network itself had one true disaster. On August 15, 2010, somebody used a bug in the adding of amounts to create 184 billion bitcoin.

It was noticed within a couple of hours. Satoshi released a fix the same day. Miners dropped the bad block and built a new chain without it, which overtook the old one by the next morning. The extra coins exist nowhere now.

It was tiny then, with a few hundred people. It shows two things that are both true. The rules were restored because everyone wanted them. And the software was written by human beings, and there may be another one in there.
`, 'bug-2018 fork-2013 cap21 what-kills nodes', { from: 'myths go-to-zero nodes' });
deeper('bug-2018', 'overflow', 'What was the bug of 2018?', `
A change made in late 2016 to speed up the checking of blocks had left out a test. Under the right conditions a miner could have spent the same coin twice inside one payment and made money from nothing.

It sat there for almost two years, in the software that nearly everyone ran. A developer from the Bitcoin Cash project, Awemany, found it in September 2018 and reported it privately. The fix was out within a day or so. The team first described it as a smaller problem, so that people could update before anyone tried the larger one.

No one had used it. He could have. It is worth remembering that on the day it mattered, it came down to one person with good manners.
`, 'zcash who-maintains assumevalid');

hole('fork-2013', 22, 'Has the Bitcoin chain ever split by accident?', `
Yes, on March 11, 2013. A new version of the software used a different database. It accepted a large block that the old version choked on. For about six hours there were two chains, each believed by part of the network.

The new one had more mining behind it. By the plain rule it should have won, and everybody with old software would have been stuck.

Instead, developers and the largest pools talked it over in a chat room, and the miners on the longer chain gave up their blocks and went back to the old one. They lost money by it. It worked because they could be reached and because they agreed. It makes both supporters and critics a little uncomfortable, for good reasons.
`, 'who-maintains dead-end soft-fork consensus');
deeper('rule-is-code', 'fork-2013', 'What are the rules of Bitcoin, if nobody wrote them down?', `
The rules are whatever the software does. There is no official document. If the most-used program has a quirk, the quirk is a rule, because a node that behaves differently will one day find itself on a chain of its own.

That is why developers are nervous about cleaning up old code. A tidy fix for something ugly could split the network.

Most nodes have long run the same program, Bitcoin Core, with some using a close relative called Knots. Having several independent programs sounds healthier, and it adds the risk that they disagree. Neither answer is comfortable. A group of developers has spent years separating the rules into a small library that everyone could share.
`, 'who-maintains quirk-unfixed filter-war');

hole('who-maintains', 36, 'Who writes the Bitcoin software?', `
Volunteers, and people paid by sponsors to work on it. Several dozen are active at a time on the main program, and well over a thousand have contributed something since 2009. Companies, non-profits and a few universities pay some of them.

Anyone can suggest a change. Others test it, pick at it, and often turn it down. About five people have the keys to merge what has been accepted. They act as caretakers. If one of them slipped something in, it would be public, and nobody has to install it.

It is a small number for something worth more than a trillion dollars. Pay is modest, the arguments are tiring, and some have been dragged into court. If you want to worry about something, this is a good choice.
`, 'dev-pay who-can-stop filter-war satoshi soft-fork', { lesson: 'consensus', from: 'who-controls' });
deeper('dev-pay', 'who-maintains', 'Why would anyone work on Bitcoin for free?', `
Some enjoy the problem. There are few places where a small mistake costs billions and where you can discuss it in public with the best people in the field.

Some own bitcoin, and are looking after their own house. Others get a grant from groups such as Brink, OpenSats or Spiral, or from an exchange that makes a living from it.

It is less strange than it sounds. Most of the software that runs the internet is made this way. The weakness is the same as well: the people who benefit most tend to assume that somebody else is paying. If you ever have a spare hundred dollars and like what you have found here, that is a better home for it than any token.
`, 'pay-miners bug-2018 not-everyone');

hole('block-war', 34, 'What was the block size war?', `
A quarrel from 2015 to 2017 about one number. Blocks were filling up. One side wanted to make them bigger, so that payments stayed cheap. The other said that bigger blocks would price ordinary people out of running a node, and that then a few companies would be in charge.

It became nasty. Forums were censored, services attacked, friendships ended. Most big companies and miners were for a larger size. Users set their nodes to reject blocks from miners who refused an upgrade called SegWit, on a fixed date.

The miners gave way. The group that wanted bigger blocks left and started Bitcoin Cash. It settled a question that the whitepaper does not cover: when they disagree, who decides?
`, 'uasf bitcoin-cash blocks miners-nodes who-can-stop', { lesson: 'consensus', from: 'blocks consensus' });
deeper('uasf', 'block-war', 'How did users force the miners\u2019 hand?', `
By threatening to ignore them. In 2017 an anonymous developer, Shaolinfry, proposed that from August 1, nodes should refuse any block that did not signal support for SegWit. It was called a user activated soft fork. People wore hats with the letters UASF.

Only a small part of the nodes took it up. But a miner whose blocks are refused by even some of the shops and exchanges has a problem: the coins from them might not sell. A split was in nobody's interest, and least of all in that of those with the largest electricity bills.

So the miners activated it themselves, days before the date. Nobody can prove what would have happened. It stands as the day the customers showed the factory who was boss.
`, 'soft-fork nodes hard-fork-etf');

hole('filter-war', 24, 'Why did people fight about data in blocks?', `
In 2025 the developers of Bitcoin Core decided to loosen a limit. By default, nodes had declined to pass on payments that carry more than about 80 bytes of other data. It did not stop anyone who asked a miner directly, and people were using worse methods to get around it.

Others were furious. To them it looked like opening the door to junk, and like a small group ignoring its users. Many switched to another program, Bitcoin Knots, which filters more strictly.

Under it lies an old question. Is Bitcoin a money, to be kept clean of other uses? Or a neutral system that takes whoever pays? Both camps run their nodes, and nobody can force the other. That is the part that works.
`, 'policy-rule ordinals rule-is-code who-maintains', { from: 'block-space' });
deeper('policy-rule', 'filter-war', 'What is the difference between policy and consensus?', `
Consensus rules decide what may be in a block at all. If a block breaks one, every node rejects it. No new coins beyond the schedule is one of those.

Policy is what your own node chooses to pass along before it is in a block. It is like a doorman at a private club. You can set it as you like, and when the same payment arrives inside a valid block, your node accepts it all the same.

So policy can slow a thing down, make it cost more, or send it by another road. It cannot forbid it. When you hear that nodes will "block" something, ask which of the two is meant. Half the arguments on the subject are about this.
`, 'nodes tiny-sat soft-fork');

hole('covenants', 20, 'What are covenants?', `
Rules about where a coin may go next. Today a lock can say who may spend it and when. It has nothing to say about the destination. With a covenant you could write: this coin may only move to my vault or, after a week, to my wallet.

People want them for theft-proof storage, for letting many users share one output, and for cheaper ways to leave Lightning in a rush. There are several proposals with names like CTV and CAT.

The worry is what else they could be used for, such as coins that may only be sent to approved addresses. Supporters answer that a government could demand that today with a multisig. After years of discussion there is no agreement, so nothing has changed.
`, 'who-can-stop script no-loops time-vault', { from: 'script locks-door' });
deeper('ossify', 'covenants', 'Should Bitcoin stop changing?', `
There is a strong case. Every change is a chance to break something that works, or to let someone bend it. Money should be boring. The internet's basic rules hardly change either, because everything is built on top.

The other side has a case too. If quantum computers come, signatures will have to be replaced. If it can only ever serve a few people directly, the rest will be customers of someone else.

It is slowing by itself. Between 2012 and 2017 there were several changes to the rules. Since then there has been one, in 2021. The more people hold it, the harder it is to agree. One day it will just turn out that the last change has already happened.
`, 'break-curve who-can-stop living-founder');

hole('mtgox', 38, 'What was Mt. Gox?', `
For a while, the place where most bitcoin was traded. The site had been set up to swap cards from the game Magic: The Gathering, which is where the name comes from. By 2013 it handled around 70 percent of all trades, run by a Frenchman in Tokyo, Mark Karpeles.

In February 2014 it stopped withdrawals and then went bankrupt. About 850,000 coins were missing. They had been leaking out for years while the balances on the screens stayed the same. Some 200,000 turned up later in an old wallet.

Customers began to get coins back in July 2024, after ten years. They received a fraction of the number they had, and because of the price it was worth far more than what they had lost.
`, 'gox-lesson exchanges receipts-break reserve-proof early-days', { lesson: 'exchanges', from: 'exchanges' });
deeper('gox-lesson', 'mtgox', 'Why do exchanges keep failing?', `
They are easy to start and hard to run. One set of keys guards everything. The owner is often a programmer, or a salesman, and not a banker. Until recently hardly anyone checked.

There are two ways it goes wrong. A thief gets in, and the company hides it and hopes to earn the loss back. Or the owner starts to see the customers' money as his own. FTX in 2022 was the second. Its founder, Sam Bankman-Fried, had lent billions of customer funds to his own trading firm. He got 25 years.

In both cases there is a stretch, sometimes of years, in which the company is already broke and still looks fine. It is always during that stretch that people decide it must be safe.
`, 'reserve-proof ponzi yield');

hole('howells', 28, 'Did someone really throw away a fortune in bitcoin?', `
Yes. In 2013 James Howells, of Newport in Wales, cleared out his office. A hard drive with the keys to about 8,000 bitcoin went to the dump. He noticed when the price rose.

He has asked the council for permission to dig ever since. He offered them a share. He found investors, and planned robot dogs and scanners. The council said that it would harm the environment, and in January 2025 a judge threw out his case.

There are thousands of smaller versions of it. A paper that went through the wash, a laptop sold at a garage sale. The ledger keeps his coins for him in perfect order. They are probably under about ten meters of rubbish.
`, 'password-guess lost-coins mark-lost regret-pizza', { lesson: 'lore', from: 'lost-coins' });
deeper('password-guess', 'howells', 'Can a forgotten wallet password be cracked?', `
Sometimes. If you remember most of it, a computer can try the rest. There are honest firms that do this for a share. If it was random and long, no one can.

A programmer in San Francisco, Stefan Thomas, had 7,002 bitcoin on an encrypted drive that wipes itself after ten wrong tries. He had used eight when the papers wrote about him in 2021. In 2023 a company said it had found a way to read that type of drive. As far as we know he had not taken them up on it.

If you have an old wallet, do not throw anything out and do not send the file to a stranger. Try to remember what you were like at the time, and which passwords that person used.
`, 'bad-random recovery-scam inheritance');

hole('obituaries', 26, 'How many times has Bitcoin been declared dead?', `
More than 400 times, by a website that has collected the headlines since 2010. The Washington Post, Forbes, several professors, a few central bankers, and lots of people who had just sold.

Most of these came after a big fall, and each was reasonable at the time. In 2011 it dropped by 93 percent. In 2014 the largest exchange went under. If you had known only that, you would have written the same.

It does not follow that the next one will be wrong. The famous investor Warren Buffett called it "probably rat poison squared" in 2018 and has not changed his mind. He may turn out to be right in the end. It has been a costly thing to be early about.
`, 'go-to-zero lindy bubble skeptic-best', { lesson: 'myths', from: 'bubble' });
deeper('lindy', 'obituaries', 'Does surviving make survival more likely?', `
For some things. A book that has been read for a hundred years will probably be read for many more, while most of last year's will not. People call it the Lindy effect, after a New York deli where actors guessed how long a show would run.

It works for ideas and tools, which do not age in the way that a person does. Each year is another test passed. Bitcoin has now passed nearly eighteen, among them thefts, bans, bugs, crashes and a war among its own supporters.

It is a rule of thumb. Horses were a fine technology for five thousand years. It says something about what has already been tried against a thing, and nothing about what has not.
`, 'what-kills adoption-curve gold-won');

hole('pool', 30, 'What is a mining pool?', `
A club that shares the luck. A small miner might wait thousands of years for a block. In a pool, thousands of them guess together, and whoever wins, the reward is split by how much each one did.

How does the pool know? Members send in near misses: hashes that are not good enough for a block but would take real effort to find. It is a proof of work inside the proof of work.

There is a catch. The pool usually chooses which payments go in the block. Two of them, Foundry and AntPool, often make more than half of all blocks between them. Their members can leave within minutes, and have. Newer methods let each miner choose the contents and keep only the sharing.
`, 'selfish mining earn-mining order-free concentration', { lesson: 'mining', from: 'mining' });
deeper('selfish', 'pool', 'What is selfish mining?', `
Finding a block and keeping quiet. In theory, a large miner could hold back a block, work on the next in secret, and publish at the right moment to make others' work useless. A paper by Ittay Eyal and Emin Gun Sirer in 2013 showed that this could pay off for someone with about a third of the mining, or less if they are well connected.

It means that half is not quite the magic line people think. A third should already make you pay attention.

No one has been caught doing it for long on Bitcoin. It costs money at first, it would show up in the statistics, and a pool whose members noticed might be empty by the evening.
`, 'hash-horizon dead-end miners-lie');

hole('testnet', 20, 'Can I practice without risking real money?', `
Yes. There are copies of Bitcoin that work in the same way and whose coins are worth nothing on purpose. You get some from a website for free, send them around, make mistakes, and learn.

One of them is called signet. Its blocks come at a steady pace, because a few known people sign them. That makes it a poor money and a very good classroom.

Our own lab uses it. You make a key in your browser, receive coins, build a payment, and send it to a live network. Then you take it apart, piece by piece. It takes about ten minutes, and everything you do there works the same with the real thing.
`, 'run-node sending transactions wallets', { lesson: 'signetlab', from: 'sending' });
deeper('run-node', 'testnet', 'Is it hard to run my own node?', `
Less than it sounds. Download Bitcoin Core, install it like any other program, and leave it on. An ordinary computer from the last ten years and a one-terabyte drive will do. The first run takes from a day to a week while it checks everything since 2009.

If the drive is too small, tell it to keep only the recent part. It still checks it all.

There are also small boxes that do it for you, at around the price of a phone. When it is done, connect your wallet to it. From then on, nobody else learns which addresses are yours when you look up your balance, and no one can tell you that you have been paid when you have not.
`, 'audit-supply light-client set-and-chain');

/* ── Money and people ── */

hole('house', 46, 'Why are houses so expensive?', `
Several reasons are piled on top of each other. We build too few where the jobs are, partly because those who already own a home vote against new ones. Low interest rates let buyers borrow more, and they bid the price up with it.

And when money loses value, people look for something that does not. A house became a savings account with a roof. Investors want one for the same reason, and all of that is added to what a family would pay to live there.

In 1971 a typical American house cost about $25,000. Now it is over $400,000. In gold, the old one cost about 600 ounces, and the new one costs less than 150. Seen that way, the house did not move.
`, 'house-gold shelter-screens store rent-buy wages-1971', { lesson: 'year1971', from: 'y1971 inflation life-not-cheaper' });
deeper('house-gold', 'house', 'Is it fair to price a house in gold?', `
It is fair if you know what it shows. Gold has had an enormous run, above all in the last few years. In 2000, when nobody wanted gold, the same sum says that a house cost about as many ounces as in 1971. So nearly all of the fall comes from gold's climb since then. The dates you pick do a lot of the work.

What it does show is that the answer depends on the ruler. In dollars, houses rose sixteenfold. In hours of the average wage they rose too, though much less. In ounces they fell.

Each is true. If someone shows you only one of them, they have a point to make, and that includes us. The one that counts for a young couple is hours of work, and it has gone the wrong way.
`, 'broken-ruler wages-1971 basket');
deeper('rent-buy', 'house', 'Is a house a good investment?', `
It can be, though less than people think. They remember that they paid $200,000 and sold for $500,000. They forget twenty years of repairs, property tax, insurance and interest. Robert Shiller, who collected prices back to 1890, found that American homes barely beat inflation over most of that time.

What helps is the loan. It is one of the few ways for an ordinary person to borrow a large sum at a fixed rate, and then inflation shrinks it for them.

So part of the gain comes from the house and part from being in debt in a money that melts. Under a money that held its value, a home would be a good place to live, which is what it was meant to be.
`, 'borrower monetary-premium shelter-screens');

hole('wages-1971', 40, 'Did wages really stop growing in 1971?', `
Pay for typical American workers rose together with output from the war until the early 1970s. Then the lines on the best known chart part. Output per hour went on rising, and typical pay rose far less.

Economists quarrel about the size of the gap. If you count health insurance and use a different price index, it shrinks by a good deal. If you look at average pay and not the middle, it shrinks more, because the top did well.

What is left still needs explaining. Trade, weaker unions, machines and the money all have their supporters. We think that the money is discussed too little. We would not claim that it explains the lot.
`, 'two-incomes productivity-who wages-lag y1971 ceo', { lesson: 'year1971', from: 'y1971' });
deeper('two-incomes', 'wages-1971', 'Why does it take two incomes now?', `
Some of it is good news. Many women wanted to work and had been kept out. A second wage bought things that people wanted.

But a family that bids for a house with two salaries sets the price for everyone, and soon two are needed for what one used to get. The second income then pays for the house, the childcare that it makes necessary, and the second car.

Elizabeth Warren, then a law professor, described this in 2003 in a book called The Two-Income Trap. Compared with the 1970s, families earned far more and had less left over once the fixed bills were paid. They had also lost their reserve. When one parent lost a job in 1970, the other could go out and find one.
`, 'house less-work life-not-cheaper');
deeper('ceo', 'wages-1971', 'Why did bosses\u2019 pay rise so much?', `
Because they are paid in shares, and shares rose. In 1965 the head of a large American company earned about 21 times what a typical worker did. In recent years it has been between 200 and 400 times, depending on how you count and on the stock market.

Tax rules in the 1990s nudged companies toward paying in stock options. Then interest rates fell for decades, and new money went into assets first. An executive can do an average job in a rising market and end up rich.

The worker is paid in dollars, and is last in line when dollars are created. The boss is paid in the things that dollars run toward. You do not need to think that anybody is wicked to see how that ends.
`, 'cantillon open-market shelter-screens');

hole('debt-big', 44, 'Will the US ever pay off its debt?', `
No, and nobody plans to. When a bond comes due it is paid with the money from a new one. The debt has gone up under both parties, in good years and bad. The last time that it fell in any lasting way was around the year 2000.

A country is not a household. It does not retire, and it can owe money for as long as people are willing to lend. The question is whether it grows faster than the economy that has to carry it. It has.

So the realistic ways out are growth, higher taxes, lower spending, or money that is worth less. The first is luck and the next two lose elections. Our lesson has the chart by president, if you would like to be annoyed by both sides.
`, 'debt-owed debt-interest promise borrower debt-less-growth', { lesson: 'faithcredit', from: 'full-faith' });
deeper('debt-owed', 'debt-big', 'Who do we owe the debt to?', `
Mostly to ourselves. Pension funds, banks, insurance firms and ordinary savers in America hold the largest part. The Federal Reserve has several trillion dollars' worth. The Social Security fund has some too, which is one part of the government owing another.

About a quarter is held abroad, with Japan, the United Kingdom and China at the top.

"To ourselves" sounds comforting and hides something. The people who own the bonds and the people who will pay the taxes are not the same people. On the whole the owners are older and richer. If it is paid in weaker dollars, the savers lose. If it is paid in full, the young pay. Either way, someone does.
`, 'who-protected fixed-income fiscal-dominance');
deeper('debt-interest', 'debt-big', 'What happens when interest eats the budget?', `
Something else gets crowded out. The United States now pays around a trillion dollars a year in interest, more than it spends on its military. That money buys no roads and no soldiers. It pays for things done long ago.

If the rate rises by one point on more than $38 trillion, it comes to some $380 billion a year, once the old bonds have been replaced.

And it feeds itself. The interest is paid by borrowing, which adds to the debt, which adds to the interest. The historian Niall Ferguson has a rule of thumb: a great power that spends more on interest than on defense will not stay one for long. It is only a rule of thumb. Spain, France and Britain are on his list.
`, 'fiscal-dominance promise debt-less-growth');

hole('fiscal-dominance', 24, 'What is fiscal dominance?', `
When a central bank can no longer do its job because the government owes too much. To stop inflation it should raise rates. If it does, the interest bill of the state explodes. So it holds back, and inflation stays.

No one announces it. The bank goes on saying that it is independent, and may believe it. You have to look at what it does when the two aims collide.

It has happened. In the 1940s the Federal Reserve held down the government's borrowing costs by agreement, while prices jumped by as much as 19 percent in a year. It got its freedom back in 1951. The debt had been cut down in the meantime, mostly at the expense of people who had bought war bonds out of a sense of duty.
`, 'promise officials war-money hyperinflation', { from: 'central-banks' });
deeper('mmt', 'fiscal-dominance', 'Can\u2019t the government just print what it needs?', `
In a narrow sense, it can. One school, called Modern Monetary Theory, starts there. A state that issues its own currency cannot run out of it. So the limit is not money but workers, land and materials. As long as those are idle, spend. If prices start to rise, tax the extra away.

It has some things right. It is a better account of how the system works than the story of the household budget.

The weak spot is the last step. When inflation arrives, somebody has to raise taxes quickly, in the middle of a squeeze, before an election. In 2021 and 2022 no one did. The task fell to the central bank, which did it in the usual way, by making people poorer until they stopped buying.
`, 'inflation who-creates promise');

hole('who-owns-fed', 32, 'Who owns the Federal Reserve?', `
It is a mixture. The board in Washington is a part of the government. Its members are chosen by the president and confirmed by the Senate. The twelve regional banks are formally owned by the commercial banks in their area, which must buy shares and get a limited dividend.

The shares cannot be sold and do not come with control in the usual sense. Nearly all profits go to the Treasury. So the story that a few families own it is wrong.

A fairer complaint is about closeness. The people who run it, the banks they supervise, and the firms that trade on their words come from the same schools and change places. It does not take a secret owner for a point of view to win.
`, 'jekyll central-banks officials moral-hazard', { lesson: 'inflation', from: 'central-banks' });
deeper('jekyll', 'who-owns-fed', 'What happened on Jekyll Island?', `
In November 1910 a senator, a Treasury official and several of the most powerful bankers in New York took a private train to a hunting club in Georgia. They used first names only, so that the servants would not know who they were. In about ten days they drafted a plan for a central bank.

It sounds like a novel, and for twenty years they denied it. Then some of them wrote about it.

Congress rejected that plan. The law passed in 1913 borrowed a lot from it and added more public control. You can take from it that bankers designed the thing for bankers. You can also take that after the panic of 1907 most people agreed something was needed, and knew that a plan with Wall Street's name on it would fail.
`, 'elastic who-owns-fed crisis-2008');

hole('moral-hazard', 26, 'Why do banks keep getting bailed out?', `
Because the alternative on the day is worse. If a large bank fails, others that it owes money to may fail too, and wages do not get paid. No minister wants to find out how far it goes.

But each rescue teaches a lesson. If the winnings are yours and the losses are shared, the sensible thing is to bet more. Economists call that moral hazard. After 2008 the largest American banks became larger.

There were real reforms. Banks have to hold more of their own money, and must pass a yearly test. The deeper problem remains. A thing that is too important to fail has been given a blank check, whether or not anyone signed it.
`, 'elastic cantillon crisis-2008 bank-run', { from: 'bank-run' });
deeper('iceland', 'moral-hazard', 'Did any country let its banks fail?', `
Iceland did, mostly because it had no choice. In October 2008 its three big banks collapsed within a week. They owed about ten times what the whole country produced in a year. Nobody could have saved them.

The state protected deposits at home and let foreign lenders take the loss. It stopped money from leaving, for years. The currency lost half its value, which hurt everyone who had borrowed in euros. Several dozen bankers went to prison.

Within a few years it was growing again, faster than some that had rescued theirs. It is a small place with fish and its own currency, so you cannot copy it exactly. It does show that the end of the banks is not the end of the world.
`, 'capital-controls bail-in moral-hazard');

hole('war-money', 32, 'Does easy money make wars longer?', `
It removes a brake. Under a gold standard a government that wanted to fight had to tax its people or persuade them to lend. Both run out, and both make voters ask what it is for.

In August 1914 the countries that went to war stopped exchanging notes for gold within days, and printed. Most people expected it to be over by Christmas, partly since no one could afford more. It went on for four years. Prices in Britain and France at least doubled, and Germany's mark never recovered.

There were terrible long wars under hard money as well. It would be too much to say that gold keeps the peace. It is fair to say that a war you must pay for as you go is harder to keep up.
`, 'war-hidden-tax fiscal-dominance gold-standard weimar', { lesson: 'fiatgraveyard', from: 'fiat' });
deeper('war-hidden-tax', 'war-money', 'How is a war paid for without a tax?', `
By making everyone a little poorer at the same time. The government prints, buys steel and uniforms, and pays soldiers. There is the same amount of bread and coal in the country, or less, and more money chasing it. Prices rise. The difference between what your wages used to buy and what they buy now has gone to the front.

You did pay. You did not get a bill, and you probably blamed the grocer.

John Maynard Keynes put it better than anyone, in 1919. By a continuing process of inflation, he wrote, governments can confiscate, "secretly and unobserved, an important part of the wealth of their citizens." He was not a fan of gold. He had just seen how it was done.
`, 'seigniorage cantillon inflation');

hole('gold-standard', 32, 'Why did we leave the gold standard?', `
In steps, and each step was called temporary. In 1914 the warring countries suspended it. In the 1920s they went back, some of them at the wrong price, and that made for years of unemployment in Britain.

In the 1930s it broke. Under a gold standard a country that is losing gold must raise rates, in the middle of a slump if need be. Those that left early, such as Britain in 1931, recovered sooner. Most economists take that as the case against it.

After the Second World War the dollar stood in for gold, and in 1971 that ended too. So it was too stiff for an emergency, and too easy to walk away from. Both of these are worth thinking about if you like the idea of fixed money.
`, 'bretton gold-window fixed-crisis receipts war-money', { lesson: 'year1971', from: 'gold gold-weak' });
deeper('fixed-crisis', 'gold-standard', 'What happens in a crisis if money cannot be created?', `
Things break faster. In a panic everyone wants cash and nobody wants to lend it. With no one to make more, prices and wages have to fall, and banks that lent too much go under. In the 1930s that did awful damage.

Those who favor hard money say that you have to look at the years before. Banks that know no one can save them keep more in reserve, and lend with more care. There would be small failures all the time in place of a huge one every generation.

There is some history on their side, such as Canada and Scotland, which had stable private banking. There is a lot on the other. We do not know how a modern economy would do on a fixed money. No one has tried.
`, 'elastic bitcoin-through two-deflations');

hole('bretton', 26, 'What was Bretton Woods?', `
A hotel in New Hampshire where 44 countries met in July 1944, with the war still on, to decide how money would work after it. Keynes was there for Britain. He wanted a new world currency. Harry Dexter White, for the United States, wanted the dollar. America had most of the gold, so the dollar it was.

Each currency was tied to the dollar, and the dollar to gold at $35 an ounce. The IMF and the World Bank came out of the same meeting.

It gave the world 25 good years, along with rebuilding and cheap oil. It also had a flaw that an economist named Robert Triffin spotted early. The world needed more and more dollars, and the more there were, the less anyone could believe in the gold.
`, 'petrodollar gold-window y1971 exorbitant');
deeper('petrodollar', 'bretton', 'What is the petrodollar?', `
The habit of selling oil for dollars, whoever is buying. After 1971 the dollar had no gold behind it. In 1974 the United States and Saudi Arabia came to an understanding: American arms and protection on one side, and on the other, oil money put into American government debt. Parts of it stayed secret until 2016.

Since everybody needs oil, everybody needed dollars. That gave the currency a new anchor of a sort.

Some people make it explain everything, wars included. The effect is real and probably smaller than that. The dollar is used for most trade, not only oil, because of deep markets, courts, and habit. China now pays for some of its oil in its own currency. Habits change slowly, until they do not.
`, 'exorbitant network-effect stable-law');

hole('weimar', 34, 'What was it like to live through the German hyperinflation?', `
In early 1922 a loaf of bread cost a few marks. In November 1923 it cost around 200 billion. Workers were paid in the morning and again at noon, and their wives waited at the gate to run to the shops. People ordered two beers at once, because the second would be dearer.

Savings went first. A life insurance policy paid out enough for a stamp. Those with debts, land or factories did well, and those who had done as they were told and bought war bonds were ruined.

It ended in a few days, with a new currency and a hard stop to printing. The memory did not end. A middle class that had lost everything stopped believing in rules, and we know who came to make use of that.
`, 'wheelbarrow hyperinflation war-money first-job-lost debt-heavier', { lesson: 'fiatgraveyard', from: 'graveyard hyperinflation' });
deeper('wheelbarrow', 'weimar', 'Why do people keep using a dying currency?', `
Because they must, for a while. Wages are paid in it, taxes are due in it, and the shop has to accept it. You use it and get rid of it as fast as you can.

That is what speeds it up. If everyone keeps cash for a week, each note is used once a week. If everybody spends it within the hour, the same notes do the work of a hundred times as many. Prices can then rise faster than the printing presses run.

In the end people simply switch. In Zimbabwe in 2009 the government gave in and let everybody use dollars, months after street traders had begun to. There was no decision. One day nobody would take it, and it was over.
`, 'network-effect tax-demand first-job-lost');

hole('rome', 30, 'Did bad money bring down Rome?', `
It helped, along with plague, civil war and people at the borders. The emperors had an army to pay, and it wanted a raise each time there was a new one. In the third century there were more than twenty in fifty years.

So they put less silver into the coins, from almost pure under Augustus to a few percent by about 268. Prices rose, slowly at first and then quickly. In the end the state would not accept its own money for taxes, and asked for grain and oil.

Trade shrank and people moved to big estates where they could get protection and food. It took most of two centuries. If you had lived through it, you might have thought that things were just getting a bit worse each year.
`, 'diocletian clipping graveyard solidus', { lesson: 'fiatgraveyard', from: 'clipping graveyard' });
deeper('diocletian', 'rome', 'Do price controls work?', `
The emperor Diocletian tried in 301. He fixed the highest price for over a thousand things, from wheat to haircuts to a lion, and the penalty for charging more was death. In the introduction he blamed greedy merchants.

A writer of the time, Lactantius, who hated him, says that goods vanished from the markets, blood was spilled over trifles, and the law had to be dropped.

It has been tried many times since, among others by Richard Nixon on the very evening that he closed the gold window. Controls can hold for a few months. Then the shops are empty, or the quality drops, or it is sold out of the back door. You can forbid a thermometer to go above 30. It will still be hot.
`, 'inflation blue-dollar y1971');
deeper('solidus', 'rome', 'What is the longest that a money has held its value?', `
Probably the solidus, a gold coin that Constantine introduced around 312. It weighed about four and a half grams and stayed close to that weight and purity for some 700 years. The eastern half of the empire used it, and so did everyone who traded with it, from Ethiopia to Scandinavia.

Then in the eleventh century, with wars to pay for, the emperors began to put less gold into it. Within a few decades there was hardly any left.

There are two ways to tell the story. Good money is possible, and an empire that kept it outlived its twin by a thousand years. And after 700 years of proof that it worked, somebody still decided that this was an emergency.
`, 'henry gold-won lindy');

hole('health-money', 34, 'Can bad money make people sick?', `
Not directly. But money trouble is one of the most common sources of long stress, and stress over years harms the heart, sleep and marriages. Cheap calories are the ones that keep, ship and sell well, and people short of time and cash buy more of them.

Since the early 1970s the share of American adults who are obese has gone from around one in seven to about two in five. Many things changed at once: farm policy, how food is made, sitting down for a living.

We show those charts in the course, and we think that they belong together. We would be careful with the word cause. Other countries left gold at the same time and did not all go the same way.
`, 'chart-1971 wages-1971 stored-time life-not-cheaper', { lesson: 'year1971', from: 'y1971' });
deeper('chart-1971', 'health-money', 'Do the charts that bend in 1971 prove anything?', `
They raise a good question and do not answer it. If you look at enough lines, some will bend near any year you like. A lot really did happen around then: the oil shock of 1973, the end of the baby boom, the arrival of Japanese cars, new laws on trade, women going to work.

To show that the money did it, you would want to see how. New money goes to assets first, savings are punished, debt is rewarded. For house prices, the finance industry and the gap between owners and workers, that is quite convincing. For divorce or obesity it is a stretch.

Use the site with all the graphs as a list of things to look into. It is a poor place to stop looking.
`, 'wages-1971 house-gold cantillon');

hole('inequality', 38, 'Does printing money make the rich richer?', `
In the short run it helps many poor people too, because it saves jobs. Over a longer time it does lean toward those who own things. The top tenth of Americans own nearly nine tenths of all shares. When the central bank buys bonds and rates fall, shares and houses go up.

From early 2020 to the end of 2021, American household wealth rose by more than $30 trillion. Hardly anyone's wages did that.

Central bankers know this, and say that a slump would have been worse for the poor. That may be so. But a policy that has to save us every few years, and raises the price of a first home each time, is a strange kind of help for someone who is 25.
`, 'cantillon open-market who-protected ceo house', { from: 'inflation cantillon' });
deeper('velocity', 'inequality', 'Where did all the printed money go?', `
After 2008 mostly nowhere, as far as groceries are concerned. The Fed created reserves, the banks left them there, and prices in shops hardly moved. Many people had predicted a hyperinflation and looked foolish.

It showed up in bonds, shares and property. If you count those as prices, there was plenty of inflation. They are not in the index.

In 2020 it went a different way. Money was sent to people's bank accounts, and they spent it, while ships were stuck and factories shut. Prices rose by 9.1 percent in the year to June 2022. So the question is less how much is made and more whose hands it lands in, which is what Cantillon said three hundred years ago.
`, 'which-supply reserve-created cpi');

hole('time-pref', 28, 'Does money change how people think?', `
It seems to. If you can put something away and trust that it will be there, you are more willing to plant a tree, learn a trade, or fix the roof. If you cannot, it makes sense to enjoy it now.

You see it in countries with high inflation. People get paid and shop the same day. They fill the garage with cement and cooking oil. Nobody offers a loan for ten years. They are not less wise than you. They are answering a different question.

Some people take this much further and blame weak money for ugly buildings and bad art. It is fun to argue about, and nobody can test it. The modest version is enough: when saving works, more people save.
`, 'patience saving consumer-debt steady', { lesson: 'perspective', from: 'stored-time saving' });
deeper('consumer-debt', 'time-pref', 'Why is everyone in debt?', `
It is easy, it is advertised, and for the big things there is no other way in. When a house costs five times a year's pay and a degree costs as much as a car every year, the choice is to borrow or do without.

The system leans that way too. Inflation makes debts lighter and savings smaller. Interest on mortgages is favored by the tax rules in some countries. Interest that you earn is taxed.

Someone who saves for ten years to pay in cash watches the price run ahead. Someone who borrows on the first day comes out better, if nothing goes wrong. You are not weak for noticing that. The rules reward it, right up until you lose your job.
`, 'borrower debt-heavier house');

hole('shrinkflation', 34, 'Why is the bag of chips getting smaller?', `
Because we notice the price more than the weight. When costs go up, a company can charge more and lose customers, or put in less and hope. A box of cereal gets thinner while the front stays the same size. The bag is as big as ever and holds more air.

It is called shrinkflation. The statistics do catch most of it, since they compare prices by weight. It is harder to count when the chocolate has more palm oil in it, or the shirt wears out sooner.

It tells you something about how inflation works on people. If it came as a letter, we would be angry. It arrives as a bag with a little more air in it, and we wonder if we remember it wrong.
`, 'greedflation basket cpi life-not-cheaper', { lesson: 'inflation', from: 'inflation cpi' });
deeper('greedflation', 'shrinkflation', 'Is inflation caused by greedy companies?', `
Companies want to make as much as they can, every year. They did in 2015, when prices hardly moved. So greed alone does not explain why they rose in 2021.

What changed was that they could. People had money in their accounts, goods were short, and everyone expected to pay more, so raising the price did not drive customers away. Some firms did raise it by more than their costs had gone up, and their profits for a time were a real part of the increase.

Where there are only three or four large sellers, that is easier. It makes sense to be angry about it and to want more competition. A shop can take advantage of a flood. It did not make the rain.
`, 'velocity marginal-cost inflation');

hole('two-percent', 32, 'Why is the inflation target 2 percent?', `
Hardly anyone could tell you, and the true story is a bit embarrassing. New Zealand was the first to set a target, around 1990. The finance minister had said on television that he would like it between 0 and 1. The central bank worked with that, added a bit for errors in measuring, and came to 0 to 2.

Others copied it. The Federal Reserve made 2 percent official in 2012. No theorem says two.

The reasons given are that a little inflation leaves room to cut rates in a slump, helps wages adjust without a pay cut, and keeps away from falling prices. The cost is that a dollar loses a third of its value in twenty years. That is called stable.
`, 'zero-inflation officials cpi central-banks saving', { lesson: 'inflation', from: 'central-banks' });
deeper('zero-inflation', 'two-percent', 'What would be wrong with zero inflation?', `
Nothing much for a saver. Prices would stay the same on average, and you would not need to run just to stay in place.

Central banks have three worries. The index probably overstates inflation a little, so aiming at zero might mean falling prices. Pay is hard to cut in numbers, so if a firm is in trouble it lays people off, where a little inflation would have done it silently. And rates would start from a lower level, with less to cut.

Look at the second one again. It says that inflation is useful because people do not notice that they are getting a pay cut. It may well be true. It is an odd thing to say aloud to those who are getting it.
`, 'two-deflations wages-lag officials');

hole('zimbabwe', 24, 'What was the largest banknote ever?', `
By the number of zeros, one in Hungary in 1946, for 100 quintillion pengo. That is a one with twenty zeros. They had printed one ten times larger and never handed it out.

The one that people have heard of is from Zimbabwe: 100 trillion dollars, in January 2009. It bought a bus ticket or a few eggs, for a day or so. Today collectors pay more for one than it was ever worth as money.

On the front is a picture of three stones balanced on top of each other. Nobody seems to have meant it as a joke.
`, 'redenominate hyperinflation wheelbarrow graveyard', { lesson: 'fiatgraveyard', from: 'graveyard' });
deeper('redenominate', 'zimbabwe', 'What happens when a country cuts zeros off its money?', `
Nothing, by itself. A thousand old ones become one new one, prices and wages with them, and everyone's wallet gets lighter. Turkey removed six zeros in 2005 and it went well, because inflation had already come down.

If the printing goes on, the zeros grow back. Zimbabwe cut 25 of them in all, in three goes. Venezuela has cut fourteen since 2008. Brazil went through six currencies between 1986 and 1994 before one held.

Brazil's fix was clever. Before the new money came out, prices were quoted for months in an imaginary unit that did not change. People got used to steady numbers. Then the unit became the currency.
`, 'unit hyperinflation first-job-lost');

hole('own-rate', 22, 'How do I work out my own inflation rate?', `
Take out your bank statements. Pick the same month from two different years, and add up what you spent on rent, food, power, insurance, childcare and getting to work. Leave out one-off things.

Divide the second by the first. If it went from $3,200 to $3,700 in two years, that is about 7.5 percent a year, whatever they say on the news.

Yours will differ from the official one since you are not average. If you rent in a growing city and have small children, it is probably higher. If you own your home outright, it is lower. Compare it with the last raise you got, after tax. It is a sobering half hour, and well spent.
`, 'basket rule-72 cpi shrinkflation', { lesson: 'inflation', from: 'cpi' });
deeper('rule-72', 'own-rate', 'How long until my money is worth half?', `
Divide 72 by the rate. At 3 percent it takes about 24 years. At 6 percent, 12 years. At 8 percent, 9 years.

It works for growth in the same way. Something that returns 7 percent a year doubles in about ten years.

So try it with your own savings. If they earn 1 percent and prices rise by 4, you lose 3 a year, and in 24 years you have half. No one took anything out of the account, and the number even went up. It is the same sum that a bank uses to work out what you will owe them. They know it by heart.
`, 'fixed-income stored-time saving');
