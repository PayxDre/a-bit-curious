// Down the Rabbit Hole: deflation, and Jeff Booth's argument for it.
// His book is The Price of Tomorrow (2020). Everything here is a paraphrase of his argument
// unless it is in quotation marks. Where economists disagree, the window says so.
'use strict';
const BOOTH_BOOK = ['https://thepriceoftomorrow.com/', 'Jeff Booth, The Price of Tomorrow'];

hole('deflation', 54, 'What about deflation?', `
Deflation means that prices in general fall, so each unit of money buys more. Most people hear the word and think of the 1930s. Then they go and buy a television that costs a tenth of what it used to, and are pleased.

Both are deflation, and they come from different places. In one, goods became easier to make. In the other, loans collapsed and money vanished along with them. Treating them as the same thing is where most arguments about it go wrong.

The people who run currencies aim for prices to rise about 2 percent a year. If technology would have made things cheaper by itself, then holding prices up takes new money, every year, for as long as things keep improving.
`, 'booth two-deflations inflation freeze-spending officials saving', { lesson: 'deflation' });
deeper('two-deflations', 'deflation', 'Which deflation are people afraid of?', `
The kind with bankruptcies. In 1929 to 1933 thousands of American banks failed. Deposits disappeared, about a third of the money supply was gone, and prices fell because nobody had any cash. Debts stayed the same size while incomes shrank. In 1933 Irving Fisher described how this feeds on itself: people sell to pay their debts, the selling lowers prices, and the debts weigh more.

The other kind looks different. Between the 1870s and the 1890s American prices fell for years while output grew strongly, as railways and steel made things cheaper. It was not painless, and indebted farmers hated it.

So the sign on prices tells you little. Ask why they are falling. If it is because goods got cheap to make, someone is better off. If it is because money died, someone is in trouble.
`, 'debt-heavier officials credit-cant-fall');

hole('booth', 56, 'Why does Jeff Booth say deflation is good?', `
Jeff Booth ran a building supply company for almost twenty years, watched technology push his own prices down, and in 2020 wrote The Price of Tomorrow about what that means for everyone else.

His argument begins with something ordinary. When you find a better way to make a thing, competitors copy it, and the price drops. That is the reward for progress, and it goes to the buyer. In his words, "the natural state of the free market is deflation".

Then comes the trouble. Our money is lent into existence, and those loans have to be paid back out of incomes that are expected to rise. A system like that cannot live with falling prices. So money is added, year after year, to cancel a gain that people would otherwise have felt.

## Where he ends up

Technology is speeding up, so the canceling has to speed up as well. He thinks that this is what sits underneath the debt, the price of houses, and a good part of the anger. The way through, for him, is to let prices fall, and he sees Bitcoin as a money that allows it.

Plenty of economists disagree with him, and the windows below say where.
`, 'two-systems prices-should-fall credit-cant-fall exponential-offset bitcoin-through who-protected deflation', { lesson: 'perspective', further: BOOTH_BOOK });

hole('two-systems', 34, 'What two systems does he say are colliding?', `
One is technology. It makes more from less, and its natural result is lower prices. A phone replaced the camera, the map, the alarm clock and the stereo, and all of that activity left the economy as something people pay for.

The other is money made of debt. Every loan is a promise that there will be more later: more income, more sales, higher prices. It works while things grow in money terms, and it chokes when they shrink.

The first pushes prices down and the second needs them to go up. For a long time the two could share a house, because progress was slow and a little credit covered it. Booth's claim is that progress is now fast enough that they no longer can.
`, 'prices-should-fall credit-cant-fall exponential-offset cheap-intelligence', { further: BOOTH_BOOK });

hole('prices-should-fall', 32, 'Why should prices fall?', `
Because we keep getting better at things. If a farmer needs half the hours to grow the same wheat, bread ought to take half as many hours to earn. Nobody gives this to you out of kindness. If one baker keeps the gain, the baker across the road undercuts him.

Follow this through and falling prices are what success looks like. You would get a raise each year without asking for one, because the same pay would buy more.

We hardly notice that this is missing. Prices that stand still in a year of great inventions look like stability. By this reasoning they are a sign that something took the difference.
`, 'how-far already-zero marginal-cost productivity-who two-deflations');

hole('how-far', 24, 'How far can a technological price fall?', `
Astonishingly far, when the thing is made of information or of something that scales like it. The economist William Nordhaus traced the price of light. An hour of work bought a few minutes of reading light in ancient Babylon. By the 1990s it bought the better part of a year, day and night.

A gigabyte of disk storage cost several hundred thousand dollars in 1980. Now it costs a few cents.

Physical things have a floor: the material, the energy, the land. A sofa will not go to zero. But more of what we buy has turned into software riding on a cheap object, and for that part the floor is very low.
`, 'marginal-cost already-zero cheap-intelligence shelter-screens');

hole('already-zero', 26, 'What already fell toward zero?', `
A long-distance call. A photograph. An encyclopedia. A map of any city in the world. A song. Sending a letter overseas. Learning to fix a tap, from someone who is good at it.

Each of these was once a business with buildings and staff. Your grandparents budgeted for some of them. Now they arrive through the same small object, and you think of them as free.

Economists have trouble here, because what costs nothing hardly shows up in the figures. When film was replaced by phones, the sale of film disappeared from the economy and the number of pictures went up by the billions. By the usual count we got poorer in photographs.
`, 'marginal-cost life-not-cheaper how-far shelter-screens');

hole('marginal-cost', 22, 'What marginal cost is he talking about?', `
The cost of making one more. The first copy of a film costs a hundred million dollars. The second costs nothing you could measure. In a market where rivals can enter, prices get pushed toward the cost of one more, and Booth leans on this idea, which he credits to the economist Alfred Kahn.

For a chair it is the wood and the work. For an app it is close to nothing. So whatever turns into software gets pulled toward free.

There are ways to stop it. Patents, licenses, subscriptions and network effects all exist to keep the price above the cost of one more. Some are fair pay for the first copy. Others are only fences.
`, 'how-far shelter-screens prices-should-fall');

hole('credit-cant-fall', 32, 'Why can\u2019t a credit system allow falling prices?', `
Because the loans are written in fixed numbers. Say you borrowed $400,000 for a house, and then prices and wages both fell by 3 percent a year. Your pay shrinks. The payment does not. After ten years the same loan takes about a third more of your income than it did.

Now give that problem to nearly everyone at once: households, companies, governments. Some stop paying. Banks take losses and lend less. Since most money is created by lending, there is less money, and prices fall further.

This is the part of the argument that nearly all economists share. They conclude that falling prices must be prevented. Booth concludes that a system which breaks when life gets cheaper was built the wrong way round.
`, 'debt-heavier two-deflations elastic exponential-offset who-creates', { further: BOOTH_BOOK });

hole('debt-heavier', 26, 'How do falling prices make debt heavier?', `
Think of the debt in hours of work. You owe $100,000 and earn $25 an hour, so you owe 4,000 hours. If wages and prices fall by a fifth, you earn $20 and owe 5,000 hours. You have not borrowed another cent.

Inflation works the other way. Double the wages and the same debt is 2,000 hours. Someone who saved in that currency has lost what you gained.

So the direction of prices decides who wins between borrowers and savers. In a country with little debt, falling prices help nearly everyone. In a country with a great deal of it, they feel like an emergency. How we feel about deflation depends on how much we owe.
`, 'borrower who-protected credit-cant-fall messy-exit');

hole('exponential-offset', 28, 'Why does the money offset have to be exponential?', `
Because what it is offsetting compounds. Booth uses the example of folding a sheet of paper. After a few folds it is still thin. After fifty, if you could do it, it would reach most of the way to the sun. Doublings look harmless until they do not.

Technology improves by percentages of itself. If it lowers costs by 5 percent every year, holding prices up takes a similar percentage of new money every year, and that is a bigger number of dollars each time.

The 5 percent is a round figure that Booth has used in interviews, and nobody can measure it well. The shape of the argument does not depend on it. To cancel something that grows on itself, the thing that cancels it has to grow on itself too.
`, 'debt-less-growth cheap-intelligence credit-cant-fall inflation', { further: BOOTH_BOOK });

hole('debt-less-growth', 24, 'Why does new debt buy less growth?', `
The first loans go to the best ideas: a road where there was none, a factory with customers waiting. Later ones pay for things that would have happened anyway, or bid up a house that already exists.

You can see it in rough form in many countries. Over recent decades, total debt has grown faster than the economy, so each additional dollar borrowed has come with less additional output.

There is a second reason. As debts pile up, more of the new borrowing goes to paying interest on the old. Booth reads this as a treadmill. Others put it down to aging populations, a glut of savings, or to finance simply growing deeper, and it is hard to tell these causes apart.
`, 'exponential-offset promise messy-exit full-faith');

hole('productivity-who', 28, 'Who was supposed to receive the productivity?', `
You were, as a buyer. When something takes less work to make, competition is meant to pass that on in the price. It is the only pay rise that reaches everyone: the retired, the self-employed, and people with no bargaining power at all.

If new money holds the price where it was, the gain has not disappeared. It has moved. It went to whoever received the new money first, and to those who own the things it was spent on.

So Booth describes this as something taken at the source. There is no line for it on any bill, and nobody can feel a price drop that did not happen. You just notice that each year you produce more and somehow nothing gets easier.
`, 'cantillon life-not-cheaper stored-time prices-should-fall');

hole('life-not-cheaper', 34, 'Why doesn\u2019t life feel cheaper?', `
Because what got cheaper is not what fills your budget. A phone every three years is a small line. Rent, childcare, insurance, health care and a degree are the large ones, and those went up faster than wages in many places.

A second reason is that gains are quiet. You are told when gas rises 40 cents. No one reports that the map in your pocket would have been worth a fortune in 1985.

And part of it was offset. If the money grows faster than goods get easier to make, prices rise in spite of all the progress. You live in an age of miracles and are short at the end of the month, and both of those are true.
`, 'shelter-screens basket productivity-who broken-ruler less-work', { lesson: 'year1971' });

hole('less-work', 26, 'Should the machine mean less work?', `
In 1930 John Maynard Keynes guessed that his grandchildren would work about fifteen hours a week, because output per person would be many times higher. He was about right on the output.

There are several reasons why the hours did not follow. We want more than people did then. Status is a race that never ends. And the biggest costs, a home above all, rose along with incomes.

Booth adds the money. If prices had been free to fall, the same life would have cost fewer hours each year, and some people would have chosen to stop earlier. When the price is held up, you need the same hours to stand still. The machine did its part. The savings went somewhere else.
`, 'productivity-who life-not-cheaper bigger-checks cheap-intelligence');

hole('shelter-screens', 32, 'Why did screens fall and shelter explode?', `
Look at who is allowed to compete, and at what is bought with borrowed money. Anyone with a better idea can try to make a television. The buyers pay from their wages, so if the price is too high, they wait.

A house needs a piece of land in a particular place, a permit, and usually a 30-year loan. If banks can lend more, buyers can bid more, and the number of houses near good jobs barely changes. The extra money goes into the price.

College and health care have some of the same traits: limits on who may provide them, and payment by loans or by a third party. Economists also point out that a nurse or a teacher cannot be sped up like a chip, and that this accounts for part of the gap. Both explanations are at work.
`, 'store open-market marginal-cost life-not-cheaper broken-ruler', { lesson: 'year1971' });

hole('broken-ruler', 30, 'What is the broken ruler?', `
The unit you measure with. If a ruler loses a little of its length each year, then a table measured every January appears to grow. You would write studies about why tables are getting longer.

We do this with house prices, wages, stock indexes and economic growth. The figures are in dollars, and the number of dollars keeps rising. Some of the change belongs to the thing and some of it to the ruler. The chart does not say how much of each.

Economists correct with a price index, and that is reasonable. But the index is an estimate, with choices built into it. A unit whose quantity did not change would show you directly, with no committee to consult.
`, 'sats-ruler unit cpi basket');

hole('sats-ruler', 30, 'What if the ruler is sats?', `
Then some familiar charts turn over. A typical American house cost many hundreds of bitcoin in 2015, and only a handful ten years later. In dollars it became much more expensive. In bitcoin it became far cheaper.

Be careful with that picture. Most of the fall is bitcoin being adopted, and that cannot go on at the same speed forever. And it is a terrible ruler from one month to the next. In 2022 everything appeared to triple in price.

The interesting part is what would remain once it settled down, if it ever does. With a fixed number of units and an economy that keeps improving, prices would drift down by about as much as we get better at things. That is Booth's world, seen through its own ruler.
`, 'broken-ruler which-job bitcoin-through sats', { lesson: 'perspective' });

hole('officials', 30, 'Why are officials terrified of deflation?', `
They remember 1933, and they have a practical problem. A central bank fights a slump by cutting interest rates. If prices are falling by 3 percent, a loan at zero still costs 3 percent in real terms, and rates cannot go far below zero, since people would simply hold cash.

Ben Bernanke set this out in a well-known speech in 2002, subtitled making sure it doesn't happen here. He said that a government with a printing press can always create enough money to stop prices from falling.

They are not foolish or corrupt to worry. In a system with this much debt the danger is real. The question they seldom ask in public is whether a system with that weakness should be kept.
`, 'who-protected two-deflations elastic central-banks freeze-spending');

hole('who-protected', 28, 'Who does the fear of deflation protect?', `
Anyone who owes a lot, and anyone who owns what the borrowed money bought. That includes ordinary families with a mortgage. It includes, far more, governments, leveraged funds, and companies that borrowed to buy back their own shares.

The cost falls on people who hold cash or live on fixed incomes, and on the young, who have not yet bought anything and watch the prices move away from them.

No one has to plot for this to happen. Each rescue makes sense on the day. But add up fifty years in which falling prices are treated as an emergency and rising prices of houses and shares as good news, and you can see who the system leans toward.
`, 'cantillon debt-heavier officials borrower');

hole('freeze-spending', 30, 'Do falling prices freeze spending?', `
The usual worry is that if things will be cheaper next year, nobody will buy today, shops will empty, and people will lose their jobs.

Look at computers. Everyone has known for forty years that next year's will be better and cheaper, and people still buy them, because they want one now. No one puts off lunch, or a winter coat, to save 2 percent.

The worry is stronger for large purchases made with borrowed money, such as factories and houses, and in a panic, when people fear for their jobs. In 2004 the economists Andrew Atkeson and Patrick Kehoe looked at 17 countries over more than a century. Outside the Great Depression they found almost no link between falling prices and slumps.
`, 'two-deflations patience prices-should-fall officials');

hole('bigger-checks', 24, 'Do bigger checks return the abundance?', `
They help the person who gets one, this month. A check can keep someone in their home. As a way of sharing out the gains from technology, it has a flaw.

If it is paid for with newly created money, prices are bid up, most quickly for the things that are already scarce, such as rent. By the time the third check arrives, it buys less than the first. Then a larger one is needed.

If it is paid for by taxes, there is no such leak, and you get an honest argument about who should pay whom. Booth's objection is mostly to the first kind. You cannot hand people a price cut in a unit that is losing value as you hand it over.
`, 'cantillon productivity-who less-work inflation');

hole('cheap-intelligence', 34, 'What does cheaper intelligence do to this?', `
It brings the collision forward. Until now, machines mostly made things cheaper. Advice, code, translation, design and diagnosis stayed expensive, because they needed a trained person. The price of some of that is now dropping quickly.

If Booth is right, that should be wonderful for anyone who buys those things, and hard on a system that needs wages and prices to rise so that debts can be paid. The pressure to create money to cover the gap would grow at the same speed.

Nobody knows how it will go. Earlier waves of machines destroyed many jobs and created more, and it took decades, which were hard for the people in the middle. This one may be faster. A money that can absorb falling prices would not solve all that. It would at least let the savings reach people.
`, 'exponential-offset less-work two-systems how-far', { lesson: 'deflation' });

hole('bitcoin-through', 34, 'How does Bitcoin let the deflation through?', `
By not reacting. If a new machine halves the cost of making shoes, no extra bitcoin appears to hold the price up. The schedule does not know about shoes. So, measured in bitcoin, they get cheaper, and whoever holds it gets the benefit without having to do anything.

It is also not created by lending. No bitcoin comes into being with a debt attached, so falling prices do not make the money itself collapse. People can still lend it and still go broke. The unit stays the same.

All of this assumes that people really use it to price things and to save, and today few do. Critics add that a money that never expands offers no help in a panic. That is true. Its supporters answer that fewer panics would be built up in the first place. No one has tested that at scale.
`, 'sats-ruler cap21 already-exist messy-exit elastic bitcoin-money', { lesson: 'perspective' });

hole('messy-exit', 28, 'Why is the way out still messy?', `
Because the debts are already there. Pensions, mortgages, government bonds and bank deposits are all promises in the old unit. If prices were allowed to fall tomorrow, many could not be kept, and behind each one is somebody who is counting on it.

There are only a few exits. Grow quickly. Default openly. Or pay in full with money that buys less. The third is the usual choice, and it hits savers who did nothing wrong.

Booth does not claim to have a painless plan, and readers have complained that the book is stronger on the problem than on the way out. What he suggests is that people move across one at a time, by choice, to a system without the flaw. If enough do, the old one matters less. If they all run at once, it would be ugly.
`, 'promise debt-heavier bitcoin-through receipts-break booth');

// Every parent exists now, so attach the narrower questions
LATER.forEach(function(pair){
  const child = HOLES[pair[0]], parent = HOLES[pair[1]];
  if(!parent) throw new Error(pair[0] + ' has no parent called ' + pair[1]);
  child.pull = Math.max(14, Math.round(parent.pull * 0.62));
  if(child.next.indexOf(parent.id) < 0) child.next.push(parent.id);
  if(parent.next.indexOf(child.id) < 0) parent.next.push(child.id);
});
Object.keys(HOLES).forEach(function(id){
  const h = HOLES[id];
  h.next.forEach(function(n){
    if(!HOLES[n]) throw new Error('Hole ' + id + ' opens onto ' + n + ', which does not exist');
    if(n === id) throw new Error('Hole ' + id + ' opens onto itself');
  });
  if(new Set(h.next).size !== h.next.length) throw new Error('Hole ' + id + ' lists the same opening twice');
  if(h.text.length < 250) throw new Error('Hole ' + id + ' does not explain anything');
});
