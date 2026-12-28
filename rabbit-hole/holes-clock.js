// Down the Rabbit Hole: Bitcoin as a clock, and the questions about value and control.
// The clock windows follow Yassine Elmandjra and Dhruv Bansal, "Bitcoin's Resilience to
// Exponential Change" (Unchained, 2020). Rules checked against Bitcoin Core in Dec 2026.
'use strict';
const CLOCK_ESSAY = ['https://www.unchained.com/blog/bitcoin-resilience-exponential-change', 'Elmandjra and Bansal, Bitcoin\u2019s Resilience to Exponential Change'];
const WHITEPAPER = ['https://bitcoin.org/bitcoin.pdf', 'Satoshi Nakamoto, the Bitcoin whitepaper'];

hole('difficulty', 46, 'What is mining difficulty?', `
How hard the puzzle is right now, compared with the easiest it has ever been allowed to be. At difficulty 1 a miner needs about 4.3 billion guesses, on average, to find a block. Today the number is above 100 trillion, and the guesses multiply accordingly.

The network raises it when blocks come too quickly and lowers it when they come too slowly. Every node works out the new figure for itself, from the same data, and they all get the same answer.

It is the part of Bitcoin that connects machines in the real world to a schedule written on paper. More machines do not mean more coins. They mean a harder puzzle.
`, 'difficulty-how target two-weeks hashrate no-difficulty is-clock', { lesson: 'difficulty' });
deeper('retarget-block', 'difficulty', 'What changes on the retarget block?', `
One field. Blocks carry the current target in their header, and for 2,015 blocks in a row that value must stay exactly the same. At every height that divides evenly by 2,016 it is allowed to change, and it must change to precisely the number everyone calculates.

A miner cannot offer an opinion. If the header says anything other than the calculated value, even an easier or harder one by a hair, nodes throw the block away.

There is no vote and no announcement. The rule was agreed in advance, the inputs are public, and a cheap laptop in Lagos arrives at the same figure as a data center in Texas.
`, 'nbits retarget nodes');

hole('difficulty-how', 36, 'How does difficulty adjust?', `
Every 2,016 blocks, nodes look at the timestamps and ask how long that stretch took. It was supposed to take two weeks. If it took one, the puzzle becomes about twice as hard. If it took three, it becomes easier by a third.

## What makes it clever

Nobody measures the machines. Bitcoin has no idea how many miners exist, where they are, or what they plug into the wall. It only sees how quickly blocks arrived, and it corrects for that.

## Where it can lag

The correction looks backward. If half the miners vanish overnight, blocks take twenty minutes until the end of the period, and that period itself takes longer to finish. It heals, and not instantly.
`, 'retarget two-weeks four-x which-two epoch-2015 dead-reckoning', { lesson: 'difficulty' });
deeper('which-two', 'difficulty-how', 'Which two timestamps are subtracted?', `
The last block of the period, and the first block of the same period. Not the one before it.

That small choice has a consequence. A run of 2,016 blocks has only 2,015 gaps between its first and last members, in the same way that a fence with ten posts has nine sections. The code compares those 2,015 gaps with the time that 2,016 should take.

The gap between one period's last block and the next one's first is never measured by anybody. For ordinary use it does not matter. It is, however, the exact spot that a time-warp would lean on.
`, 'epoch-2015 time-warp timestamps');

hole('target', 24, 'What is the mining target?', `
A very large number that a block's hash has to come in under. Treat the hash as a number between 0 and 2^256. If it is at or below the target, the block is valid. If it is above, it is not.

Lower the target and fewer hashes qualify, so more guesses are needed. Difficulty is just the target turned upside down so that bigger means harder: the easiest target divided by the current one.

It helps to picture a dartboard the size of a continent where anything inside a small circle wins. Nobody aims. Adjusting difficulty means redrawing the circle.
`, 'zeros nbits difficulty hash');
deeper('zeros', 'target', 'Why is \u201cleading zeros\u201d a rough picture?', `
Because zeros can only change in steps. Written in hexadecimal, needing one more zero makes the puzzle 16 times harder. In binary it doubles. The real adjustment is usually a few percent, which no whole number of zeros could express.

The actual rule compares two numbers. A hash can begin with the right count of zeros and still miss, if the digits after them are a bit too high.

Counting zeros is a good way to see at a glance that a hash is unusual, and a fine first explanation. The live picture in our mining lesson uses it. When people work out the true odds, they use the target.
`, 'nbits block-work target', { lesson: 'mining' });

hole('two-weeks', 24, 'Why does difficulty change every two weeks?', `
Because the network learns the speed by sampling, and a small sample lies. A handful of quick blocks could mean new miners or could be luck. Over 2,016 blocks, luck mostly cancels and what is left is a decent measurement.

Wait longer and the measurement gets better, but the response gets slower. A change in mining power would throw the schedule off for months.

Two weeks is a compromise between the two, and it divides neatly: 2,016 blocks at ten minutes is exactly fourteen days. Satoshi did not say much about the choice. It has held up well.
`, 'retarget-daily crowd-time difficulty-how poisson', { lesson: 'difficulty' });
deeper('retarget-daily', 'two-weeks', 'Why not retarget every day?', `
You would be chasing noise. In a day there are about 144 blocks, and pure chance moves that count by around 8 percent, up or down. Difficulty would lurch every morning with nothing having changed.

It would also give miners something to play with. Those with flexible machines could switch off for a day, let the puzzle get easier, and come back for a cheap one. Some smaller coins with fast adjustments have been worked over in just that way.

Bitcoin Cash did move to adjusting on every block, with careful smoothing, because it has to share miners with a much larger chain. For the largest one, slow and boring is an advantage.
`, 'sample-size four-x chase');

hole('block-random', 34, 'Why aren\u2019t blocks exactly on time?', `
Because each guess is independent. The network does not work toward a solution, and there is nothing half finished. At every moment the chance of a block in the next second is the same tiny number, whether the last one was found a second ago or an hour ago.

Events like that follow a pattern called a Poisson process. Radioactive decay does it, and so do calls arriving at a switchboard. The gaps vary a lot. Some blocks come within seconds of each other, and gaps of over an hour turn up every few days.

It is a strange thing to build a clock from. The individual ticks are pure chance, and the long run is very steady.
`, 'poisson long-wait ten-minutes crowd-time');
deeper('long-wait', 'block-random', 'Does a long wait make the next block likelier?', `
No. If you have been watching for fifty minutes, the expected wait from here is still ten. Miners have used up fifty minutes of guesses that did not work, and those tell you nothing about the next one.

It feels wrong for the same reason that a roulette wheel seems due for red. We expect luck to even out soon. It evens out by being swamped by later results, and nothing pushes it back.

The upside is fairness. A miner who joins this second has the same chance, per machine, as one who has been grinding since the last block. There is no advantage in having started earlier.
`, 'poisson sixty-three mining');

hole('hashrate', 34, 'What is hash rate?', `
The number of guesses all miners make per second, added together. In late 2026 it is in the region of a thousand exahashes, which is a one with 21 zeros after it.

It is the usual measure of how costly the network would be to attack. Someone who wants to outpace it needs machines and power on the same scale.

There is no meter anywhere. Miners do not report to the network, and some keep their size private. Every figure you see was worked out backward from how fast blocks showed up.
`, 'infer-hashrate difficulty faster-computers energy');
deeper('infer-hashrate', 'hashrate', 'How is hash rate even calculated?', `
From difficulty and time. At a given difficulty, a block takes on average difficulty times 2^32 guesses. Divide that by the number of seconds between blocks and you have guesses per second.

The catch is that luck is in there too. Measure over one day and the estimate can swing by 10 percent with every machine running as usual. Headlines about hash rate crashing overnight are often just a slow afternoon.

Averages over a week or more are steadier. If you see a sharp drop that lasts for several days, with a real event behind it such as a storm or a ban, then something happened.
`, 'poisson retarget-daily block-work');

hole('no-difficulty', 24, 'What if difficulty never changed?', `
Then more miners would mean faster blocks, and faster blocks would mean faster coins. The halving is counted in blocks, so the whole schedule would rush forward as well.

It would also fall apart mechanically. With blocks arriving faster than news can travel, miners would keep building on different pages and never settle on one.

And it would fail in the other direction. If miners left, blocks could take days, with nothing to bring them back. The adjustment is what lets the same rules work for one laptop and for warehouses full of machines.
`, 'coins-fast blocks-faster difficulty halving');
deeper('coins-fast', 'no-difficulty', 'How fast would the coins have arrived?', `
All at once. At the difficulty of January 2009, a block takes around 4.3 billion guesses. Today's network makes something like a billion trillion guesses a second. That is roughly 200 billion blocks a second.

All of the 6.93 million blocks that carry a reward would be gone in a fraction of a millisecond.

In practice it would have failed much earlier. By 2010, when graphics cards arrived, blocks would have come every few seconds. The coins would have gone to whoever showed up that summer, and the rest of us would never have heard about it. The limit of 21 million depends on the clock as much as on the halving.
`, 'cap21 chase era-pay');

hole('is-clock', 48, 'Is Bitcoin a clock?', `
In a useful sense, yes. A clock is something that repeats at a known pace and keeps count. Bitcoin produces a block roughly every ten minutes and numbers them. Ask it what time it is, and it gives you a height.

## Why it needs to be one

The supply is a statement about time: 21 million coins, released over roughly 130 years. A system that promises a schedule has to know how much time has passed. But it cannot ask anyone. A time server would be a central authority, and whoever controlled it would control the coins.

So it has to build a clock out of what it has, which is strangers competing for money. Yassine Elmandjra and Dhruv Bansal made this argument in 2020: proof of work can be used as a distributed clock, driven by a market. It throttles the miners, releases the coins, orders the payments, and gathers the time from the crowd.

## Why it holds up

It gets better with size. More miners from more places means that no single party can bend the time, and the sample is harder to skew. Since 2009 mining power has grown about a hundred trillion times over, and the pace has stayed near ten minutes.
`, 'accuracy-claim like-clock dead-reckoning crowd-time miners-lie money-clock clock', { further: CLOCK_ESSAY, lesson: 'difficulty' });
deeper('accuracy-claim', 'is-clock', 'How accurate has the clock been?', `
You can measure it from two numbers. The first block is dated January 3, 2009. By mid November 2026 the height was about 976,000. That is a little under 564 million seconds, or about 578 per block, where the aim was 600.

So over 18 years it has run about 4 percent fast, or put the other way, 96 percent on schedule. A cheap wristwatch does far better. A cheap wristwatch also does not have to survive its parts being swapped for others a trillion times stronger while it runs.

Notice what the figure measures. It is the average pace over the whole life. Single blocks are wildly irregular, and within any two weeks the error may be larger. Nothing in the rules promises 96 percent. It is a result.
`, 'exact-ten chase drift', { further: CLOCK_ESSAY });

hole('clock', 28, 'What is a clock, really?', `
A thing that repeats, and a way of counting the repeats. The sun crossing the sky counts days. Sand through a neck counts hours. A crystal in a watch counts thirty-two thousand tiny shakes for each second.

You never observe time directly. You compare one change with another, and trust the one that seems steadier. When astronomers found that the Earth's spin wobbles, it was because they had built something that wobbled less.

So a clock is partly an agreement. People choose a process they believe is regular, then arrange their lives around its count.
`, 'count-clock clocks-work drift is-clock before-after');
deeper('count-clock', 'clock', 'When is a count a clock?', `
When the thing you count arrives at a pace you can rely on. Page numbers count, but tell you nothing about hours, because one reader finishes in a day and another in a year.

Bitcoin's block height would be like page numbers if nothing held the pace. Difficulty is what turns the count into a measure. Because blocks are kept near ten minutes, 144 of them stand for about a day, and 52,500 for about a year.

That is why contracts on the chain can be written in blocks. A coin locked for 4,320 blocks is locked for around a month, and nobody has to look at a calendar to enforce it.
`, 'time-locks three-parts steady');

hole('clocks-work', 20, 'How do clocks work?', `
Something swings, shakes or vibrates at its own natural rate. Something feeds it a little energy so that it does not stop. And something counts.

A grandfather clock has a pendulum, a falling weight, and gears. A wristwatch has a quartz crystal, a battery, and a chip. An atomic clock has cesium atoms, a microwave beam, and electronics.

The craft is mostly in keeping the second part from disturbing the first. Every push that keeps a pendulum going also nudges its timing a little. Clockmakers spent three centuries on making the push gentler.
`, 'three-parts pendulum quartz atomic drift');
deeper('three-parts', 'clocks-work', 'What are the three parts of any clock?', `
An oscillator, a source of energy, and a counter. Try to name them in whatever is nearest: the crystal, the battery, the display.

Now try it with Bitcoin. The energy is electricity, spent by miners. The counter is the block height. The oscillator is the interesting one, because there is nothing that swings. In its place is a lottery with a known average, and a correction that pulls the average back whenever it wanders.

So it is closer to a clock that is constantly being reset against its own past than to a pendulum. That makes it unusual, and it is also why nobody has to go and wind it.
`, 'like-clock dead-reckoning pendulum');

hole('pendulum', 20, 'How does a pendulum keep time?', `
A weight on a rod takes the same time for each swing, as long as the swing is small. How long that is depends on the length of the rod and on gravity. A rod of about one meter takes one second each way.

Galileo noticed the regularity. Christiaan Huygens turned it into a working clock in 1656, and the error of the best clocks dropped from about fifteen minutes a day to about fifteen seconds.

Two things spoiled it. Rods get longer in warm weather, so the clock runs slow in summer. And on a rolling ship it is useless, which mattered a great deal to anyone trying to work out where they were.
`, 'harder-push quartz drift clocks-work');
deeper('harder-push', 'pendulum', 'Why doesn\u2019t a harder push make a faster swing?', `
Because it also has farther to go. Push harder and the weight moves faster, but it swings out wider, and the two nearly cancel. The time for a full swing hardly changes.

There is a nice parallel in mining. Push harder, with ten times as many machines, and you would expect blocks to come ten times as fast. For up to two weeks they do. Then the puzzle is reset to match, and the pace returns to where it was.

In a pendulum the canceling comes from geometry and is instant. In Bitcoin it comes from a rule, and it lags. In both, effort changes something other than the tempo.
`, 'chase difficulty-how like-clock');

hole('quartz', 18, 'How does a quartz watch work?', `
Quartz bends slightly when you put a voltage across it, and makes a small voltage when it bends. Cut a sliver to the right shape, connect it to a battery, and it rings like a tuning fork at a rate set by its size.

In most watches that rate is 32,768 times a second. The number is 2 multiplied by itself fifteen times, so a simple chip can halve it fifteen times and end up with one pulse per second.

A cheap one is off by about half a second a day. That is better than nearly any mechanical watch ever made, for a few dollars.
`, 'quartz-temp atomic clocks-work');
deeper('quartz-temp', 'quartz', 'Why does a quartz watch need compensation?', `
Temperature. The crystal runs at its proper rate near 25 degrees Celsius, and slows down on either side of that, colder or hotter. On your wrist it stays close. In a drawer in January it does not.

Better watches measure the temperature and correct the count. The crystal still drifts. The watch just knows by how much, and leaves out or adds a few pulses.

That is a different approach from building a perfect crystal. Accept that the source is flawed, measure the error, and correct for it. Bitcoin does the same on a grander scale: it makes no attempt to keep the miners steady, and adjusts the puzzle for whatever they did.
`, 'dead-reckoning drift difficulty-how');

hole('atomic', 22, 'How does an atomic clock work?', `
Atoms of one kind are all the same. A cesium atom switches between two states when it is hit with microwaves of exactly the right frequency, and it does so identically in Paris and in Perth.

So you tune a microwave source until the most atoms respond, and then count its waves. The atom is not ticking. It is a judge, telling you whether your oscillator is in tune.

The best ones would lose less than a second over the age of the universe. World time is an average of several hundred such clocks, collected by a bureau near Paris and published after the fact.
`, 'leap-seconds second-defined drift crowd-time');
deeper('leap-seconds', 'atomic', 'Why does UTC add seconds, and Bitcoin does not?', `
The Earth is a poor clock. Its spin changes slightly from year to year, while atoms do not. To keep noon near midday, an extra second has been slipped into world time now and then: 27 times between 1972 and the end of 2016. Computers have handled it badly more than once, and the plan is to largely give it up by 2035.

Bitcoin does not follow any of this. Block times are written as a simple count of seconds since the start of 1970, a convention that pretends leap seconds do not exist. Miners' stamps are allowed to be off by minutes anyway.

A clock is as precise as its job. A second here or there means nothing to a schedule that runs for more than a century.
`, 'second-defined timestamps two-hour');
deeper('second-defined', 'atomic', 'What is a second, when a committee defines it?', `
It used to be a slice of the day: one part in 86,400. That tied it to the Earth, which will not hold still. In 1967 an international conference defined it as 9,192,631,770 cycles of the radiation from a particular change in the cesium atom.

The odd number was chosen so that the new second would match the old one as closely as anyone could measure.

A committee picked the definition, but it cannot bend the result. Any well-equipped lab can count the cycles and get the same second. The nice property to look for in a rule is that people may have written it, and nature, or arithmetic, does the enforcing.
`, 'leap-seconds count-clock who-controls');

hole('drift', 18, 'What is clock drift?', `
The slow build-up of small errors. A clock that gains one second a day is excellent on Tuesday and six minutes out by next Christmas.

There are two kinds of error. A random one goes both ways and partly cancels out. A biased one always leans the same way and never cancels. The second is more dangerous even when it is smaller.

You fix drift by comparing with something better. If nothing better is available, you have to correct against your own record, and that takes some care, because your record was made with the same clock.
`, 'wrong-year dead-reckoning epoch-2015 atomic');
deeper('wrong-year', 'drift', 'How does a small bias become a wrong year?', `
Ask the Romans. Julius Caesar's calendar made the year 365 and a quarter days long. The real figure is about 11 minutes shorter. No one alive would ever notice eleven minutes.

By 1582 it had added up to ten days, and Easter was sliding toward summer. Pope Gregory XIII had to delete them. People went to bed on Thursday, October 4 and woke up on Friday, October 15. Britain held out until 1752, by which time it was eleven days.

The bias was tiny, always in the same direction, and nobody was checking. Any one of those can be survived. With all three, you lose a week and a half.
`, 'quirk-unfixed two-weeks clock');

hole('steady', 22, 'Why does the pace have to be steady?', `
Because people make plans on top of it. A miner buys machines that pay off over two or three years, and needs to know how many coins will exist to be earned. A saver wants to know what share of the total they hold, now and later.

If blocks came in floods and droughts, whoever could predict the next flood would profit from everyone who could not.

A steady pace takes that advantage away. The schedule is dull, public and the same for all. There is nothing to know that you cannot look up.
`, 'patience stored-time halving two-weeks');
deeper('patience', 'steady', 'What does a steady unit do to patience?', `
It makes waiting affordable. If you expect the thing you save in to hold its place, putting something off costs you nothing, and a long project has a fair chance against a quick one.

Economists talk about time preference: how much you favor now over later. Hunger and danger push it up. So does money that shrinks, because it fines you for each year you wait.

It is easy to claim too much here. A coin does not build cathedrals or fix a character, and plenty of people have gambled away sound money. What the unit does is stop charging you for being patient. What you do with that is your own business.
`, 'saving stored-time freeze-spending', { lesson: 'perspective' });

hole('before-after', 24, 'How do computers agree on what came first?', `
With difficulty. Two messages sent from different cities can arrive in opposite orders in a third. Neither observer is wrong. There is simply no fact about the order that everybody can see.

Banks solve it by having one computer in charge. Whatever reaches it first was first.

Without someone in charge you need a rule that turns many different views into one list. Bitcoin's rule is that the order is whatever the chain with the most work says it is. It may not match what any single person saw. It is the same for everybody, and that is enough.
`, 'logical-clock ordering double-spend timechain consensus');
deeper('logical-clock', 'before-after', 'Why isn\u2019t a logical clock enough?', `
In 1978 Leslie Lamport showed how to order events without any real clock. Each computer keeps a counter, raises it with each event, and sends it along with every message. If one event could have caused another, its number is lower. It is elegant, and much of modern computing leans on it.

It assumes that everyone is honest. A counter costs nothing to write, so a cheat can claim any number they like and present two histories to two people.

Money needs an order that is expensive to fake. In Bitcoin each step of the counter costs a block's worth of electricity. You can still write a second history. You just have to pay for all of it.
`, 'pow double-spend costliness', { further: ['https://lamport.azurewebsites.net/pubs/time-clocks.pdf', 'Leslie Lamport, Time, Clocks, and the Ordering of Events (1978)'] });

hole('like-clock', 26, 'How is Bitcoin like a clock?', `
It has a steady beat, on average. It counts. It keeps going without anyone holding it, and anyone can read it.

It also behaves like one in a deeper way. When it runs fast it slows itself, and when it runs slow it speeds up, by comparing its recent past with the pace it is meant to keep. A thermostat works on the same principle.

And like the clock on a town square, its value is that everyone looks at the same one. A private clock that is slightly better helps you less than a shared one that is slightly worse.
`, 'test-analogy is-clock harder-push dead-reckoning');
deeper('test-analogy', 'like-clock', 'How do you test the analogy instead of admiring it?', `
Ask where it should break. If Bitcoin is a clock, you should be able to disturb it and predict what happens.

Remove a lot of miners at once. It should run slow, then recover at the next adjustment. In the summer of 2021 it did just that. Add miners steadily. It should run a little fast the whole time, and it has, by around 4 percent. Have a few liars report wrong times. The pace should barely change, and it does not.

Then find what does not fit. It cannot time an egg. Two people may disagree for a few minutes about the latest tick. It stops if everyone goes home. A pendulum in an empty house keeps swinging for a while, and a chain without miners does nothing at all.
`, 'drop-2021 accuracy-claim miners-lie');

hole('timechain', 22, 'What is the timechain?', `
An older name for the blockchain, and a better description. The phrase shows up in a comment in the earliest version of the source code. In the whitepaper, the word blockchain never appears.

The name points at the job. Plenty of systems can link blocks of data together. The hard part is to show that one entry came before another, to people who were not there and do not trust you.

Seen like that, the chain is a record of time that happens to have payments in it. The payments use the order. The order is the product.
`, 'timestamp-server blockchain whitepaper is-clock ordering');
deeper('timestamp-server', 'timechain', 'What does the timestamp server actually do?', `
Section 3 of the whitepaper describes it in two sentences and a small diagram. Take a batch of items, hash them, and publish the hash widely, as in a newspaper. That proves the items existed at that time, or they could not have gone into the hash. Include the previous hash in each new one, and every stamp confirms all the ones before it.

The idea came from Stuart Haber and Scott Stornetta, who worked on dating documents in 1991. Their company did publish hashes in the New York Times, in the notices section, from 1995.

A newspaper is still a central party. The next section of the paper replaces it with proof of work, so that publishing the stamp costs energy and needs no publisher.
`, 'pow genesis-coin ordering', { further: WHITEPAPER });

hole('whitepaper', 44, 'What does the Bitcoin whitepaper say?', `
Nine pages, published on October 31, 2008, to a mailing list about cryptography. It proposes electronic cash that passes directly from one person to another, with no financial institution in between.

Most of it is about one problem: how to stop someone from spending the same coin twice, when there is no bank to check. The answer is to make every payment public and to agree on one order for them, using proof of work.

It does not mention 21 million, the halving, or addresses. Those came with the software in January 2009. It is short, plainly written, and worth reading. You can follow most of it without the mathematics.
`, 'must-be-coin double-spend timechain satoshi pow', { lesson: 'whitepaper', further: WHITEPAPER });
deeper('must-be-coin', 'whitepaper', 'Why must the payment be the coin itself?', `
Because of who pays the clock. Section 6 gives miners a reward for each block, paid in the coin that the chain itself defines. If they were paid in dollars, somebody would have to hold the dollars and hand them out, and that somebody could stop.

Paying in the chain's own coin ties their interest to the thing they protect. A miner strong enough to attack would be attacking the value of their own income.

It also explains why you cannot cleanly keep the technology and drop the coin. Take the coin away and nobody has a reason to mine. Then you need a list of approved operators, and you have gone back to a shared database.
`, 'miners-create why-value blockchain', { further: WHITEPAPER });

hole('satoshi', 56, 'Who is Satoshi Nakamoto?', `
Nobody has shown it convincingly. The name belongs to whoever wrote the whitepaper, released the first software in January 2009, answered questions on a forum for two years, and then left. The last known emails are from April 2011.

Many people have been suggested. One, Craig Wright, claimed it himself for years, and in 2024 the High Court in London found that he was not Satoshi and had forged documents on a large scale.

An early miner, generally thought to be Satoshi, collected around a million coins by one well-known estimate. As far as anyone can see, they have not moved.
`, 'living-founder whitepaper genesis-coin before-bitcoin who-controls', { lesson: 'satoshi' });
deeper('living-founder', 'satoshi', 'What would a living founder be asked to do?', `
Everything. Settle every argument about block size. Reverse a theft, just this once. Meet with the regulator. Freeze the coins of a terrible person, and then those of a slightly less terrible one.

A known founder is an address where a court can send a letter. Earlier digital monies had one. When the authorities went after e-gold and Liberty Reserve, there were people to charge and servers to seize.

The gap that Satoshi left has a cost. No one can fix a mistake by decree, and arguments go on for years. It also means that nobody can be leaned on. Few people in history have built something valuable and then declined to be in charge of it.
`, 'before-bitcoin who-controls blocks');

hole('money-clock', 26, 'Why does money need a clock?', `
Because owning something is a question of order. If I sell you a coin on Monday and sell the same coin to someone else on Tuesday, the coin is yours. To know that, everyone has to agree that Monday came first.

With cash, physics does it. The note leaves my hand. With a bank, the bank's computer does it.

A money made of information has neither. Copies are free, so the only thing that makes the first sale real is a shared record that it was first. Take the clock out and you are left with a very secure way to sign contradicting promises.
`, 'double-spend-time double-spend ordering stored-time is-clock');
deeper('double-spend-time', 'money-clock', 'What is a double-spend, in the language of time?', `
An attempt to have two firsts. The same coin is promised twice, and each payment, taken alone, is perfectly valid. Both signatures check out. The conflict exists only when you put them next to each other and ask which was earlier.

So the network does not need to judge which one is honest. It needs to pick one and stick to it. The first to be buried under work wins, and the other becomes a payment of a coin that no longer exists.

Undoing it later means building a different past, one where the other came first, and making it heavier than the real one. Every form of this attack is a fight over the order.
`, 'finney heaviest before-after');

hole('double-spend', 34, 'What is a double-spend?', `
Spending the same money twice. You cannot do it with a banknote. With a file you can, since sending it leaves you with a copy.

For decades this was the reason digital cash needed a company in the middle. Someone had to keep the list and say, no, that one has already been used.

Bitcoin gives the list to everybody. If you send the same coin to two shops, nodes generally keep the one they see first, miners put at most one in a block, and once it is confirmed the other can never be. That is why shops wait for a confirmation before handing over anything expensive.
`, 'finney confirmations ordering money-clock utxos', { lesson: 'attackvectors' });
deeper('finney', 'double-spend', 'What is a Finney attack?', `
A trick available to a miner, against a seller who does not wait. It is named after Hal Finney, the first person to receive a bitcoin payment, who described it on the forum in 2011.

A miner who has privately found a block already contains a payment to himself. For a short moment he can buy something with the same coin, and then release the block, which cancels the purchase.

It is rarely worth it. The miner has to sit on a block, and each second of delay risks losing the whole reward to someone else. And it only works against a payment with no confirmations at all. Wait for one, and the simple version is over. That is the lesson of it: unconfirmed means unsettled.
`, 'deep-enough dead-end confirmations');

hole('ordering', 20, 'Who decides the order of transactions?', `
The miner who finds the block. Within it, the order is theirs to choose, with one condition: a payment that spends a coin must come after the payment that created it.

Most sort by fee and leave it there, since that earns the most. Payments left out simply wait for the next block, which will probably be found by someone else.

Between blocks, the order is fixed by the chain. That is the part that costs energy to change, and it is the part that settles who owns what.
`, 'order-free block-space before-after double-spend');
deeper('order-free', 'ordering', 'Can a miner order transactions however they want?', `
Nearly. They may leave out a payment, put a friend's first, or mine an empty block. Nodes will accept it as long as every payment is valid.

On chains with busy exchanges built in, ordering is worth a lot, because buying just before a large order is profitable. Bitcoin has much less of that, since its scripts cannot see prices. As people build more on top, it could grow, and developers watch it with some concern.

What a miner cannot do is keep you out alone. If one refuses your payment and it carries a fair fee, the next one will take the money. Shutting someone out for good takes a majority that agrees to do so and keeps agreeing.
`, 'who-controls block-space miners-nodes');

hole('timestamps', 20, 'Where do block timestamps come from?', `
The miner writes it. There is no trusted source behind it, and it does not have to be right. It has to fall within a range that other nodes accept.

At the lower end, it must be later than the median of the previous eleven blocks. At the upper end, it must be no more than two hours ahead of the clock of the node doing the checking.

So a block may carry an earlier time than the one before it, and this happens regularly. For setting difficulty every two weeks, an hour of slop is about 0.3 percent.
`, 'bend-epoch mtp two-hour miners-lie crowd-time');
deeper('bend-epoch', 'timestamps', 'How far can one stamp bend the epoch?', `
By two hours or so, out of 336. If the last block of a period carries a time two hours in the future, the period looks that much longer than it was, and the puzzle comes out about 0.6 percent easier than it should.

That is a small gift, and it goes to everyone who mines, including the rivals of whoever did it. It is also brief. With an easier puzzle, blocks come a little quicker, the next period measures that, and the setting is tightened again.

One miner cannot get anywhere with that. To push further, you would need to control most of the stamps for a long time, which is a different kind of attack with a name of its own.
`, 'time-warp miners-lie two-hour');

hole('consensus', 34, 'How does everyone agree without a leader?', `
Each node applies the same rules to the same data. If the rules match, the results match. Nobody has to vote on whether a block is valid, in the same way that nobody votes on what 7 times 8 is.

There is one thing the rules cannot settle: which of two valid histories to follow. For that, nodes take the one with the most work behind it. If they are behind, they switch as soon as they hear of it.

The agreement is never final in a strict sense. It becomes more certain with each block, and after a few it is about as certain as anything people do.
`, 'soft-fork heaviest nodes before-after who-controls', { lesson: 'consensus' });
deeper('soft-fork', 'consensus', 'How does a soft fork actually turn on?', `
A soft fork makes the rules stricter. Something that used to be allowed no longer is. Old software still accepts the new blocks, so nobody is thrown off the network, and people can upgrade at their own pace.

You need most miners to enforce it, or old and new nodes could end up on different chains. So the usual method is signaling: miners set a bit in the version field of their blocks. For Taproot, in 2021, the bar was 90 percent of the blocks in a single two-week period. It was met in June, and the rules took effect in November.

Signaling shows readiness. It does not give miners the right to decide. Users and developers had spent years agreeing on Taproot before anyone set a bit.
`, 'taproot miners-nodes who-can-stop');

hole('pizza', 40, 'What is Bitcoin Pizza Day?', `
On May 22, 2010, a programmer in Florida, Laszlo Hanyecz, got two large pizzas in return for 10,000 bitcoin. He had asked on a forum. Another user took the coins and had the pizzas delivered. It is usually counted as the first purchase of a physical thing with bitcoin.

People like to multiply the coins by today's price and wince. But somebody had to go first. Until then it was a number that hobbyists passed around. Afterward, it had been good for dinner.

Hanyecz has said he does not regret it. He had also been one of the first to mine with a graphics card, so the coins had cost him very little.
`, 'market-price price sats divisible why-value', { lesson: 'pizza' });
deeper('market-price', 'pizza', 'Was that a market price?', `
Barely. The pizzas were worth around $41, which puts a coin at about four tenths of a cent. There was one buyer, one seller, and a gap of several days in which nobody took the offer.

A market price needs many people who could have said no. This was closer to a dare. Even so it gave a reference that had not existed, and small exchange sites that opened that year quoted prices of a similar size.

Every money has to pass through a moment like that, where its first price has nothing behind it but two people agreeing. After that, each price can lean on the one before.
`, 'price why-value network-effect');

hole('sats', 36, 'What is a satoshi?', `
The smallest unit of bitcoin that the main chain can record. There are 100 million in one coin, and people call them sats for short.

You do not need to buy a whole bitcoin, in the same way that you do not need to buy a whole ton of gold. Ten dollars gets you some thousands of sats.

Many people find it easier to think in them. A price of 0.00004 BTC means nothing to the eye, while 4,000 sats does. It also gets rid of the feeling that you are too late because one coin costs as much as a car.
`, 'integers divisible sats-ruler tiny-sat lightning', { lesson: 'pizza' });
deeper('integers', 'sats', 'Why are amounts integers?', `
Computers are bad at fractions. In most programming languages 0.1 plus 0.2 comes out as 0.30000000000000004, because those numbers cannot be written exactly in binary. A tiny error is fine in a video game. In a ledger that thousands of machines must agree on to the last digit, it would split the network.

So the software never sees a decimal point. An amount is a whole number of satoshis, stored in 8 bytes, and bitcoin with its eight decimal places exists only on the screen for your benefit.

Banks learned the same thing long ago and count in cents or smaller. Whole numbers add up the same way everywhere, on every machine, forever.
`, 'subsidy-math consensus tiny-sat');

/* ── Technical tunnels under the clock ── */

hole('dead-reckoning', 22, 'What is dead reckoning?', `
A way to know where you are when there is nothing to see. A sailor takes the last known position, the speed, the heading and the hours since, and works out where the ship must be now. Then he does it again from there.

It is good for a while. Errors pile up, because each estimate starts from the one before, so sailors corrected it whenever they saw a star or a coast.

## How Bitcoin does it

Dhruv Bansal uses this picture for the difficulty adjustment. The network cannot look out of the window. It has a last position, which is the current difficulty. It has a sample of the recent past, which is the stamps on the last 2,016 blocks. From those it works out the speed and corrects the setting for the next stretch.

It never learns the actual mining power. It has only its own logbook, and that turns out to be enough.
`, 'no-wander crowd-time retarget is-clock drift', { further: CLOCK_ESSAY });
deeper('no-wander', 'dead-reckoning', 'Why doesn\u2019t the error wander off?', `
Because the thing being corrected is the speed, and the stamps are tied to something real. A ship's error grows because nothing outside the ship ever checks it. Bitcoin's nodes each have an ordinary clock, and refuse blocks stamped more than two hours ahead of it. So the logbook cannot float free of the true time.

A bad estimate also undoes itself. If the puzzle was set too easy, blocks come fast, the next sample shows it, and the setting is tightened.

What is not corrected is the past. If the last period ran a day short, nobody makes up for it later. The coins stay a day ahead of plan. The clock keeps its pace, and lets go of the old mistakes. Over 18 years those have added up to several months.
`, 'accuracy-claim two-hour chase');

hole('crowd-time', 22, 'How does Bitcoin crowdsource time?', `
Every miner writes down what time they think it is. No single answer is trusted. Over two weeks that gives 2,016 stamps from competitors in many countries, none of whom can see what the others will write.

## Why the answers are roughly honest

A stamp that is too far out gets the block refused, and the block is worth a lot of money. Lying a little gains almost nothing. The easy path is to use an ordinary clock and get on with it.

## What the network gets from it

It learns the rate at which the world is mining, without a survey. Elmandjra and Bansal point out that this gets more reliable as it grows. With three miners, one liar is a third of the sample. With thousands of machines behind dozens of pools, there is less that any of them can do alone.
`, 'sample-size miners-lie timestamps mtp dead-reckoning', { further: CLOCK_ESSAY });
deeper('sample-size', 'crowd-time', 'Why is 2,016 a statistical choice?', `
Luck shrinks with the square root of the sample. For random arrivals like these, the typical error of an average over n blocks is about 1 divided by the square root of n.

With 144 blocks, a day's worth, that is around 8 percent. With 2,016 it is about 2.2 percent. To get down to 1 percent you would need 10,000 blocks, which is ten weeks.

So every adjustment carries a couple of percent of pure chance, up or down. Two weeks buys most of the benefit without making the network slow to react. Four weeks would only improve the error from 2.2 to 1.6.
`, 'retarget-daily poisson two-weeks');

hole('miners-lie', 22, 'What if miners lie about the time?', `
A few of them always do, on purpose or because a clock is set wrong. The rules are built to not care.

A stamp must be later than the median of the last eleven blocks, so one liar cannot drag time backward. It must be within two hours of what nodes see on their own clocks, so nobody can run ahead. In between, there is room to be wrong, and little to gain from it.

## Who would want to

A miner who makes a period look longer gets an easier puzzle for the next one. So does every rival. Unless you hold a large share of the mining, you have paid for a favor to your competitors.

The people who benefit from a correct clock are the same ones who write the time. That does not make them good. It makes honesty the cheap option.
`, 'false-pays mtp two-hour time-warp crowd-time', { further: CLOCK_ESSAY });
deeper('false-pays', 'miners-lie', 'When does a false timestamp fail to pay?', `
Nearly always. Count what it can win. The extreme case moves a two-week measurement by two hours, which is about 0.6 percent on the difficulty. With 10 percent of the mining power, you collect a tenth of the benefit.

Now count what it can lose. If other nodes think your stamp is even slightly beyond their limit, they ignore the block until time catches up, and meanwhile somebody else finds one. That costs you the entire reward, for the sake of a fraction of a percent.

The sum changes only for someone who holds a majority and can keep it. At that point there are worse things to worry about, and also a real gap in the rules that developers want to close.
`, 'time-warp bend-epoch two-hour');

hole('retarget', 22, 'What is the retarget formula?', `
New target equals old target, times the time the last period took, divided by the time it should have taken.

The time it should have taken is 2,016 times 600 seconds, or 1,209,600. If the period took 1,000,000 seconds, the target shrinks to about 83 percent of what it was, and the puzzle gets about 21 percent harder.

## The two limits

Before the sum is done, the measured time is clamped. Anything under a quarter of the expected time counts as a quarter, and anything over four times counts as four times. After the sum, the target may not be easier than the one Bitcoin started with.

## What is missing

There is no forecast, no smoothing, and no reference to price, energy or the number of miners. It is one multiplication and one division, done with whole numbers, so that every computer agrees on the last digit.
`, 'easiest four-x epoch-2015 nbits difficulty-how', { lesson: 'difficulty' });
deeper('easiest', 'retarget', 'What is the easiest the puzzle can get?', `
Difficulty 1, the setting of the first block. It takes about 4.3 billion guesses on average. In 2009 that was a job for a home computer over about ten minutes. Today a single machine does it in well under a thousandth of a second.

The floor is there so that the target cannot grow without limit if everyone leaves. The number itself is written into the software as the proof-of-work limit.

For the first year Bitcoin sat right on it. There were so few miners that blocks came slower than planned and the puzzle could not get any easier to help. The first real increase came on December 30, 2009.
`, 'coins-fast nbits ordinary-computers');

hole('epoch-2015', 18, 'Why is the epoch 2,015 gaps?', `
A counting slip. The code takes the time of the last block in a period and subtracts the time of the first. Between 2,016 blocks there are 2,015 gaps. It then compares that with the time 2,016 should take.

So the network measures slightly too little and thinks blocks came slightly too fast. It makes the puzzle a touch harder than it should. With perfectly steady mining, blocks would settle about 0.05 percent slow, or ten minutes and a third of a second.

You will often read that this makes Bitcoin run fast. It pushes the other way. Bitcoin does run fast, and the reason is that mining power keeps growing, which is an effect many times larger.
`, 'quirk-unfixed which-two exact-ten retarget');
deeper('quirk-unfixed', 'epoch-2015', 'Why not fix a known bias?', `
Because the cure is worse. Changing the count from 2,015 to 2,016 gaps would make new software calculate a different target from the old. At the next adjustment the two groups would reject each other's blocks, and there would be two Bitcoins. That is called a hard fork.

To avoid it, every user would have to upgrade before the same moment. For a third of a second per block, nobody is going to ask.

The harmless part of the slip stays as a fossil. The part with teeth is that neighboring periods do not overlap, and that one can be mended with a stricter rule instead, which old software would still accept.
`, 'soft-fork time-warp drift');

hole('four-x', 18, 'Why can\u2019t difficulty jump without limit?', `
Because measurements can be wrong, and a bad one should not be able to do too much harm. Each adjustment is limited to a factor of four. The puzzle can get at most four times harder or four times easier in one go.

For someone trying to trick a new node with a fake, easy history, it helps as well. They cannot drop the difficulty to nothing in a single step.

The brake has hardly ever touched the real chain. Mining power would have to change more than fourfold within two weeks. That was thinkable when a few people with new hardware could swamp the network, and it is hard to picture today.
`, 'drop-2021 retarget two-weeks');
deeper('drop-2021', 'four-x', 'What did the 2021 drop actually look like?', `
In May and June 2021 China shut down its bitcoin miners, who made up around half of the world's total. Machines were unplugged within weeks and put on ships.

Blocks slowed. During the worst period they averaged close to fourteen minutes. In early July 2021 the adjustment came, and difficulty fell by about 28 percent, the largest drop on record. That is well inside the fourfold limit.

Blocks were soon back near ten minutes. The machines turned up again in Texas, Kazakhstan and elsewhere, and by the end of the year mining power was about where it had been. For users, the whole affair amounted to slower payments for a few weeks.
`, 'test-analogy chase energy');

hole('nbits', 14, 'How is the target stored?', `
In 4 bytes, in the header, in a format close to scientific notation. The first byte gives the size and the other three give the leading digits. It is a 256-bit number rounded to its first three bytes.

The field is called nBits. Because of the rounding, the difficulty you calculate from it is always very slightly different from the one the formula gave. Every node rounds in the same way, so it does not matter.

Miners must write exactly the value the network expects. It is in every block so that anyone holding only the headers can check the work.
`, 'unpack-nbits target header retarget');
deeper('unpack-nbits', 'nbits', 'How do you unpack 0x1d00ffff?', `
That is the value in the first block. Split it: 1d, and 00ffff. In ordinary numbers the first part is 29 and the second is 65,535.

The rule is that the target equals the second part times 256 to the power of the first part minus 3. So it is 65,535 times 256^26. Written out in hexadecimal, that is eight zeros, then ffff, then fifty-two more zeros.

This is the easiest target allowed, and by definition it is difficulty 1. For today's difficulty, unpack the current value in the same way and divide this number by the result. You can do it with a pocket calculator that handles large exponents.
`, 'easiest zeros block-work');

hole('heaviest', 26, 'Why the heaviest chain, not the longest?', `
Because blocks are not all equally hard. A chain of a million easy blocks could be made on a laptop. A shorter chain of difficult ones could not.

So nodes add up the work. Each block counts for the number of guesses it should have taken at its difficulty. The chain with the largest total wins, whatever its length.

The whitepaper says longest, and the first version of the software really did compare lengths. It was changed in 2010. Most of the time the two agree, since honest branches share the same difficulty. The rule matters when someone is trying to cheat.
`, 'block-work dead-end confirmations consensus pow');
deeper('block-work', 'heaviest', 'How much work is one block worth?', `
The expected number of guesses: 2^256 divided by the target plus one. With the target of the first block this comes to about 4.3 billion. With one from late 2026 it is more than 10^23.

Notice the word expected. A miner who got lucky on the first try is credited with the same amount as one who needed ten times the average. The network cannot see guesses. It sees one result and knows how rare such a result is.

Add this up over every block and you have the chainwork. New nodes ask for headers, add up the work, and follow the largest total before they download a single payment. It is a remarkably cheap way to tell a real history from a fake one.
`, 'infer-hashrate deep-enough zeros');

hole('mtp', 14, 'What is median time past?', `
Take the timestamps of the last eleven blocks, sort them, and pick the one in the middle. That is the chain's own idea of what time it is, and it usually trails the real time by about an hour.

A new block has to carry a later stamp than that. So the chain's time always moves forward, even though individual stamps may jump back and forth.

Since 2016, time locks have been judged against it as well. Before that, a miner could stamp a block slightly early to scoop up payments that were about to unlock. Using the median took away the reason.
`, 'eleven timestamps time-locks two-hour');
deeper('eleven', 'mtp', 'Why eleven blocks, not a hundred?', `
A median is hard to fool. To move the middle of eleven values you must control at least six of them. With a small share of mining, getting six of any eleven blocks is unlikely.

With a hundred it would be harder still. But the result would then lag by about eight hours, and everything that depends on it, such as a lock that opens at noon, would open in the evening.

An odd number has the advantage that there is always one in the middle, with nothing to average. Beyond that, no one has claimed that eleven is special. It is small enough to be prompt and large enough to be awkward to push around.
`, 'miners-lie time-locks crowd-time');

hole('two-hour', 14, 'Why only two hours into the future?', `
Someone with a clock set to next week should not be able to write next week into the chain. Two hours is generous enough for bad clocks and time zone blunders, and small beside the two weeks over which difficulty is measured.

A block that is stamped too far ahead is not condemned for good. A node declines it for now, and may accept it later, once its own clock has caught up.

It is an unusual rule. Nearly everything in Bitcoin can be checked from the chain alone, years later. This one depends on the moment you look, so it can only be applied to new blocks as they come in.
`, 'node-time timestamps bend-epoch miners-lie');
deeper('node-time', 'two-hour', 'How does a node decide what time it is?', `
It asks the computer it is running on. Since version 27 of Bitcoin Core, released in April 2024, that is all.

Before that, a node also asked its neighbors, took the median of their answers, and shifted its own clock toward it by up to 70 minutes. This was meant to help people whose clocks were wrong. It also meant that strangers could influence your sense of time, and developers decided that this was the greater risk.

Many older explanations still describe the adjusted version. Nowadays a node only warns you if your clock looks far off from the others. Keeping it right is your job, and nearly every computer does it on its own.
`, 'crowd-time leap-seconds two-hour', { further: ['https://bitcoincore.org/en/releases/27.0/', 'Bitcoin Core 27.0 release notes'] });

hole('time-warp', 18, 'What is a time-warp?', `
An attack on the calendar, open only to someone who controls most of the mining. By writing false times at the edges of the difficulty periods, they could make the network believe that blocks are coming slowly. The puzzle gets easier, and it can get easier again next time.

## Why it is possible

The periods do not overlap. The last block of one and the first of the next are never compared, so there is a seam where time may step backward. It comes from the same counting slip that leaves 2,015 gaps.

## Why it has not happened

It would take a majority for weeks, in full public view, and it would wreck the value of what the attackers earn. Some small coins that share the code have been hit. A proposal called BIP 54 would close the seam in Bitcoin with a stricter rule on the first stamp of each period.
`, 'compound epoch-2015 miners-lie bend-epoch soft-fork', { further: ['https://bitcoinops.org/en/topics/time-warp/', 'Bitcoin Optech on the time warp'] });
deeper('compound', 'time-warp', 'Does the bend compound?', `
For an ordinary miner, no. One false stamp makes the puzzle slightly too easy, blocks come slightly too fast, and two weeks later the network sees that and takes it back. To keep it going you would need to write the false times at every edge, and other people are finding most of those blocks.

For a sustained majority, it could. The seam between periods means that the next one does not have to start where the last one ended, so the correction can be dodged and the effect allowed to build.

That difference is the reason developers want a fix, even though nobody has tried it on Bitcoin. A protection that rests on rules is better than one that rests on an attacker's good sense. BIP 54 was still a proposal when this was written, so if you are reading much later, look it up.
`, 'which-two false-pays quirk-unfixed');

hole('poisson', 20, 'Why do most blocks come early?', `
Because a few come very late. The average wait is ten minutes, but the average is pulled up by the rare gaps of forty minutes or an hour. More ordinary waits have to sit below it to balance.

About 63 percent of blocks arrive in less than ten minutes. Half arrive in under seven. About one in seven arrives within ninety seconds.

At the other end, roughly 1 in 400 takes longer than an hour. With 144 blocks a day, that is one every three days or so. If a payment of yours happens to fall into one of those, nothing is broken.
`, 'sixty-three long-wait block-random sample-size');
deeper('sixty-three', 'poisson', 'Where does the 63 percent come from?', `
From the number e. Chop ten minutes into many tiny slices. In each there is a tiny chance of a block, and the chance of getting through all of them with none works out to 1 divided by e, which is about 0.368.

So the chance of at least one is 1 minus that, or 63.2 percent.

It does not depend on ten minutes. For anything that strikes at random at a constant rate, the chance that it happens before its average waiting time is the same 63.2 percent: a decaying atom, a wrong number, a shooting star. It is one of those constants that turns up wherever nothing has a memory.
`, 'long-wait sample-size poisson');

/* ── Miners, value and control ── */

hole('miners-create', 38, 'Do miners create bitcoin?', `
People say so, and it gives the wrong picture. Miners do not make coins out of electricity. If they used twice as much, the number of coins per block would be the same, and after two weeks so would the number of blocks.

The schedule already names every batch: this many coins at this height. What miners compete for is the right to be the one it is paid to.

An oil driller who works harder gets more oil. A miner who works harder gets a larger share of the same amount, and makes everyone else's share smaller. That is the difference between producing something and bidding for it.
`, 'what-bought already-exist miners-bid coinbase-tx halving', { lesson: 'mining' });
deeper('what-bought', 'miners-create', 'What did the miner actually buy?', `
The right to write one page and to pay itself from it. For the length of one block, a miner chooses which payments go in, collects their fees, and receives the coins the schedule set aside for that height.

The bill was paid in advance, in electricity, and most of it by those who lost. Nobody refunds a failed guess.

You can view it as a sale with no seller. A batch of coins is offered every ten minutes. The price is whatever the competing miners are willing to burn for it. Nobody receives that payment, which is exactly why nobody can offer a friend a discount.
`, 'miners-bid no-other-unit pow');

hole('already-exist', 26, 'Do all 21 million already exist?', `
In one sense, yes. The rules in force since January 2009 say how many coins there will be, when each one may appear, and that none can come after. Nothing anyone does later adds to that.

In another sense, no. A coin that has not been mined cannot be spent, and no one owns it.

Dhruv Bansal likes the first view. The supply is complete, and what happens every ten minutes is that a small part of it is released to someone. It changes what you think mining is for. It looks less like digging and more like a very slow auction of something that was all put on the table at the start.
`, 'recognize cap21 miners-create miners-bid subsidy-end');
deeper('recognize', 'already-exist', 'What does it mean for a node to recognize a coin?', `
It means the coin is on its list. A node has a set of outputs it considers real and unspent. A coin gets onto it in only two ways: as the reward of a valid block, or as the output of a valid payment that used up earlier coins.

Follow any coin back, payment by payment, and you always end at one or more block rewards. There is nowhere else to have come from.

If someone hands you a payment that spends a coin the node has never heard of, it is ignored. No message goes out and nobody is punished. For that node, and every other one like it, the coin is not counterfeit. It just is not there.
`, 'set-and-chain nodes coinbase-tx');

hole('miners-bid', 24, 'What are miners bidding?', `
Energy, turned into guesses. Each block has a reward worth a certain amount. Miners spend up to a little less than that trying to win it.

If bitcoin's price doubles, the reward is worth twice as much, and it pays to switch on more machines. They join until the extra competition has eaten the extra profit. If the price halves, the least efficient drop out.

So the money spent on mining follows the value of the reward, with a delay for ordering machines and building sheds. The security of the network is, in effect, bought at an auction that never closes.
`, 'no-other-unit time-spread energy stock-to-sell ordinary-computers');
deeper('no-other-unit', 'miners-bid', 'Why can\u2019t miners negotiate in any other unit?', `
There is nobody to negotiate with. The rules do not accept dollars, promises or a phone call. They accept a hash below the target, and the only way to get one is to guess.

So everything a miner might offer has to be converted first. Cheap power, better chips, a cold climate and a good accountant all count, and only insofar as they produce more guesses.

In the end, guesses affect one thing: how long it takes until the next block. Bansal's way of putting it is that time is the one variable the miners can move. They push on the clock, and the clock pushes back at the next adjustment.
`, 'time-spread chase what-bought');

hole('time-spread', 18, 'How does time close the spread?', `
Suppose mining is suddenly very profitable: the coins in a block are worth much more than the power it takes to win one. In a normal market, sellers would raise the price. Here nobody is selling.

What happens is that more machines switch on, and blocks arrive early. For the rest of the period miners collect coins faster than planned. Then the adjustment comes, the puzzle gets harder, and the same block costs more to win.

The gap between cost and reward has closed, and no one posted a new price. The network noticed the blocks were early, and charged more. Think of the two-week adjustment as the moment when the account is settled.
`, 'who-announces miners-bid two-weeks chase', { further: CLOCK_ESSAY });
deeper('who-announces', 'time-spread', 'Who announces the next difficulty?', `
Nobody has to. It is a function of two timestamps and the current setting, and all three are public. Websites show a running estimate, and by the last day or so it is almost exact.

Compare that with a central bank meeting. Traders guess for weeks, a statement is released at a set minute, and people study the adjectives. The decision could have gone otherwise, so knowing it early is worth a fortune.

Here there is no early. Every miner can do the sum at any moment, and the result does not depend on anyone's mood. That does not mean the outcome is always convenient. It means there is no one to call about it.
`, 'retarget-block central-banks difficulty-how');

hole('hash-horizon', 28, 'Is ten minutes also a distance?', `
Yes, because news has a speed limit. A miner must hear about the latest block to work on the next one. If you are far away you hear late, and in the meantime you are working on something out of date.

On Earth the delay is a second or two at worst. On Mars, a signal takes between about 3 and 22 minutes, often around 12. A miner there would usually be guessing on top of an old block.

Bansal calls this a hash horizon: beyond a certain distance, mining on the same chain stops making sense. People on Mars could still hold bitcoin and pay with it, slowly. They would have to leave the mining to Earth.
`, 'hash-light why-ten blocks-faster dead-end', { further: ['https://www.unchained.com/blog/law-of-hash-horizons', 'Dhruv Bansal, The Law of Hash Horizons'] });
deeper('hash-light', 'hash-horizon', 'How far is ten minutes of light?', `
About 180 million kilometers. The sun is 150 million away, a little over eight light minutes. So one block interval is a bit more than the trip from the sun to here.

The moon is just over one second away, which is no trouble. A mine up there would lose a small fraction of its blocks. Mars at its closest is about 3 minutes off, and at its farthest more than 22.

You can turn the question around. If you wanted one chain for the whole inner solar system, you would need blocks that take hours. Any choice of block time is also a choice of how large a neighborhood can share one clock.
`, 'blocks-faster why-ten before-after');

hole('faster-computers', 30, 'What if computers keep getting faster?', `
They have. The machines doing the mining have become something like a hundred trillion times more powerful, taken together, since 2009. The schedule barely noticed.

Each time the speed rises, the puzzle gets harder to match, up to a very distant limit. The same thing would happen with a new kind of chip, or with quantum computers. Those would help far less with mining than people assume, because the known method gives only a square root speedup and is hard to run in parallel.

The danger from faster machines is a different one: that one party has them and nobody else does. Growth that everyone shares is just absorbed.
`, 'chase hashrate difficulty ordinary-computers is-clock', { further: CLOCK_ESSAY, lesson: 'quantum' });
deeper('chase', 'faster-computers', 'Does difficulty chase hashrate or lead it?', `
It chases. The setting for the next two weeks is based on the last two. If mining power rises 5 percent during a period, the puzzle is about 5 percent behind by the end.

When growth is steady, blocks are therefore always slightly early. That is the main reason why the average over Bitcoin's life is nearer 9.6 minutes than 10, and why halvings tend to come sooner than four years.

It could be made to look ahead, and that would be a mistake. A forecast can be gamed by anyone who knows how it is made. Looking backward is slow and a bit wrong, and there is nothing to argue about, since the past has already happened.
`, 'exact-ten retarget-daily drop-2021');

hole('before-bitcoin', 36, 'What came before Bitcoin?', `
A row of good attempts. David Chaum described digital cash with real privacy in 1982, and his company DigiCash went bankrupt in 1998. E-gold had millions of accounts backed by metal, until US prosecutors charged its owners in 2007. Both had a head, and the head could be cut off.

Others tried to do without one. Adam Back's Hashcash gave computers a way to prove effort. Wei Dai's b-money, in 1998, had everyone keep the ledger. Nick Szabo's bit gold turned proof of work into something you could own.

What Bitcoin added was a way to put these together so that they ran: a fixed schedule, and a clock that checks whether the schedule is being kept.
`, 'bitgold hashcash whitepaper satoshi double-spend', { lesson: 'digimoney', further: ['http://www.weidai.com/bmoney.txt', 'Wei Dai, b-money (1998)'] });
deeper('bitgold', 'before-bitcoin', 'What problem was bit gold actually stuck on?', `
How hard is hard? In Nick Szabo's design, you would solve a puzzle, stamp the solution with the time, and own it, like a nugget. But computers get faster each year. A puzzle solved in 2010 costs far less than the same one in 2000, so nuggets of different years are worth different amounts.

His answer was a market. Dealers would judge what each year's solutions were worth and bundle them. That works, and it means the units are not all alike, and somebody has to do the judging. Wei Dai's b-money ran into the same question, how to agree on the cost of computing.

Bitcoin sidesteps it. It never asks what a guess costs. It fixes the number of coins per ten minutes and lets the difficulty float. The coins are all the same, whatever the machines are doing.
`, 'costliness difficulty why-value', { further: ['https://nakamotoinstitute.org/library/bit-gold/', 'Nick Szabo, Bit Gold'] });

hole('why-value', 62, 'Why does bitcoin have value?', `
Because it does something that some people need and nothing else does as well. It is a thing you can own outright, send to anyone, and hold without its being diluted, and you do not need permission for any of that.

How much that is worth depends on who you are. If you have a stable bank and a stable currency, it may seem like an answer to a question you never had. If your account has been frozen, or your savings have halved in a year, it is easier to see.

The value is not backed by anything, in the sense of a claim you could redeem. That is true of gold as well. It rests on the rules being kept and on other people wanting what the rules provide. Both could fail. So far they have not.
`, 'electricity-price intrinsic monetary-premium price scarce bubble', { lesson: 'myths' });
deeper('electricity-price', 'why-value', 'Why doesn\u2019t the electricity set the price?', `
It runs the other way around. People see that a coin costs a lot to mine and conclude that this is what makes it valuable. But miners look at the price first and then decide how much power to use.

You can see it when the price falls. Mining does not hold it up. Machines get switched off, difficulty drops, and the cost of mining a coin comes down to meet the new price.

Spending a fortune on digging a hole does not make the hole worth a fortune. What the energy buys is security: it makes the ledger expensive to rewrite. That is part of why people want the coin, so there is a link. It is just not a price tag.
`, 'miners-bid intrinsic price');

hole('price', 60, 'What sets the price of bitcoin?', `
The last trade. Someone wanted to sell, someone wanted to buy, and they met. All the numbers you see are records of that.

The supply side is unusual, because it does not react. When wheat gets dear, farmers plant more. When bitcoin does, the schedule stays where it is. So every change in demand has to show up in the price, and that is a large part of why it swings so much.

Demand moves with interest rates, news, fashion, fear, and borrowed money being forced to sell. No one has a reliable way to forecast it, and people who say they do are usually selling something. If a fall of 70 percent would make you sell, you own too much.
`, 'two-prices stock-to-sell bubble halving why-value', { lesson: 'toolate' });
deeper('two-prices', 'price', 'Why do two exchanges disagree?', `
Because there is no official price. Each exchange is its own room, with its own buyers and sellers. The figure on your phone is one room's latest trade, or an average over several.

Traders keep the rooms close together. If a coin costs $100 less in one, they buy there and sell in the other until the gap is gone, usually within seconds.

When a gap stays open, something is in the way. In South Korea, prices have at times stood far above the rest of the world, because rules on moving money made it hard to bring in coins and take out won. The size of the gap tells you how high the wall is.
`, 'exchanges market-price portable');

hole('who-controls', 50, 'Who controls Bitcoin?', `
Several groups, each with a veto and none with command. Developers write software, and cannot make anyone run it. Miners choose what goes in blocks, and nodes can reject the blocks. Businesses decide what they call bitcoin, and customers can leave.

A few people do have more weight than others. Only a handful can approve changes to the most-used software. A few mining pools put together most of the blocks. A small number of custodians and funds hold a great many coins. Those are fair things to worry about.

When it came to a test in 2017, a group with most of the mining power and many of the largest companies could not push through a change that users did not want.
`, 'who-can-stop nodes consensus miners-nodes satoshi', { lesson: 'consensus' });
deeper('who-can-stop', 'who-controls', 'Who can stop a change, and who cannot start one?', `
Nearly anyone can stop one. A change needs developers to write it, reviewers to find nothing wrong, miners to enforce it, and businesses and users to run it. If any of these digs in its heels, it stalls. Two uncontroversial upgrades, SegWit and Taproot, took years.

Starting one is easy on paper. Anyone can write a proposal, and hundreds have been numbered. No one can make it happen.

That is frustrating if you have a good idea, and comforting if you have savings. A money that was easy to improve would also be easy to ruin, and the people doing it would call it an improvement. The open question is what happens if a change is ever needed quickly.
`, 'soft-fork living-founder break-curve');

hole('lost-coins', 34, 'What happens to lost coins?', `
They stay exactly where they are. The ledger shows them, nobody can sign for them, and that never changes. A forgotten password or a drive in a landfill has the same effect as burning the coins.

Estimates of how many are gone run from about 2 to 4 million, mostly from the early years when a coin was worth pennies and people did not bother with backups. They are guesses based on coins that have not moved for a very long time.

For everyone else, the supply is a little smaller. Satoshi once said that lost coins only make everyone else's worth slightly more, and to think of it as a donation.
`, 'mark-lost twelve-words two-keys durable cap21', { lesson: 'security' });
deeper('mark-lost', 'lost-coins', 'Why can\u2019t the chain mark a coin as lost?', `
Because from outside, a lost key and a patient owner look the same. A coin that has not moved since 2010 might belong to someone who threw away a laptop, or to someone who is asleep in the next room. It happens every year that coins untouched for over a decade suddenly move.

A rule that took back coins after so many years of silence would mean you had to keep moving your savings to prove that they were yours. Someone in prison, or an heir who had not yet found the envelope, would lose them.

So the chain says nothing. It knows what is needed to spend a coin, and has no opinion on whether anyone still can.
`, 'who-controls recognize two-keys');

hole('anonymous', 40, 'Is Bitcoin anonymous?', `
No. Every payment is public, forever, for anyone to read. What is missing is the name. That is called pseudonymous: the ledger shows that this address paid that one, and leaves it at that.

The names come from elsewhere. If you bought coins at an exchange, it knows who you are and which address you withdrew to. From there, much of what you do can be followed. Police have traced payments years after the fact, and people have gone to prison because of it.

You can do better than the default by using a new address each time, being careful about which coins you combine, and running your own node. Cash is still more private.
`, 'cluster glue public-keys fungible', { lesson: 'myths' });
deeper('cluster', 'anonymous', 'What is a cluster?', `
A group of addresses that an analyst believes belong to one owner. It is built by repeating a few rules of thumb across the entire chain: addresses that were spent together, change that went back, habits in timing and in amounts.

It is a hypothesis, and its strength varies. When a payment uses several coins, the rule that they share an owner is good, but there are tools that deliberately mix many people's coins in one payment to make it fail.

The commercial firms do not publish their error rates, and there have been court cases in which their methods were questioned. When you read that a certain sum went from one group to another, keep in mind that someone drew the circles.
`, 'glue exchanges utxos');

hole('wrong-address', 34, 'What if I send bitcoin to the wrong address?', `
If the address was mistyped, the wallet will almost certainly refuse. Addresses contain a check that catches slips.

If it is a valid address belonging to someone else, the coins are theirs. You can ask. No one can reverse it, and there is nobody at the network to call.

The more common way to go wrong is malware that swaps the address when you copy and paste it. Compare the first six and last six characters with the source, and on a hardware wallet read the address on its own screen. When the sum is large, send a little first.
`, 'checksum-catch sending confirmations lost-coins', { lesson: 'sending' });
deeper('checksum-catch', 'wrong-address', 'What does a checksum actually catch?', `
Accidents. The old addresses, starting with 1 or 3, carry 4 extra bytes calculated from the rest. A random typo slips through about once in 4.3 billion times.

The newer ones, starting with bc1, use a code designed for the job. It is guaranteed to catch any error in up to four characters, and very likely to catch more. They also use only lowercase letters and leave out ones that look alike, such as b, i and o, along with the digit 1.

What no check can catch is a correct address that belongs to the wrong person. As far as arithmetic goes, a thief's address is as good as yours.
`, 'checksum-word key-hashed sending', { lesson: 'scamdrill' });

hole('bubble', 48, 'Is Bitcoin a bubble?', `
It has had several. The price rose enormously and then fell by 77 percent or more in 2011, in 2013 to 2015, in 2017 to 2018, and in 2021 to 2022. Plenty of people bought near the top each time.

What does not fit is the ending. Tulips, Beanie Babies and most of the dot-coms went up once. This has come back from each collapse to a higher level, over about 17 years. That does not prove it will again.

A bubble is a price that has lost touch with what the thing is worth. For something new, whose use depends on how many people adopt it, nobody knows what it is worth. A good deal of the swinging is people finding that out in public.
`, 'ponzi price why-value monetary-premium myths', { lesson: 'tulips' });
deeper('ponzi', 'bubble', 'What would make it a Ponzi, structurally?', `
Three things. An operator who takes in the money. A promise of returns. And payouts to earlier investors that come out of later investors' deposits, while everyone is told they come from a business.

Bitcoin has none of these. Nobody runs it, nothing is promised, and there are no payouts. You can read the entire ledger. If you own some, you own it, and it may go up or down.

There is something it does share with gold, art, or land in a remote place. You make money only if a later buyer pays more. That is a real risk and worth saying plainly. It is a different thing from a fraud. Schemes that call themselves bitcoin investments and promise a monthly return, on the other hand, very often are one.
`, 'intrinsic network-effect exchanges', { lesson: 'scamdrill' });
