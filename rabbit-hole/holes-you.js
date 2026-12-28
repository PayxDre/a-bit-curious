// Down the Rabbit Hole: the practical questions. Buying, keeping, spending, scams, family.
// extra.from lists the holes that should open onto this one.
// General information only. Nothing in here tells anyone what to buy.
'use strict';

hole('should-i-buy', 78, 'Should I buy bitcoin?', `
Nobody who does not know your rent, debts and nerves can answer that, and you should be wary of anyone who tries. What we can give you is a better question: how much could you watch fall by 70 percent and still sleep?

It has done that several times. If your answer is nothing, then nothing is a perfectly good amount. High-interest debt and an empty emergency fund both come before it for most people.

If your answer is something, start with a sum too small to matter. Ten dollars teaches you more than ten articles. You will learn what buying feels like, how a wallet works, and how you react when the number drops, and it costs you a lunch.
`, 'how-much when-to-buy how-to-buy too-late go-to-zero volatility skeptic-best', { lesson: 'firstbitcoin', from: 'what-is-money bitcoin-money price why-value' });
deeper('not-ready', 'should-i-buy', 'Who should not buy bitcoin?', `
Someone who will need the money within a few years. A house deposit for next spring has no business in a thing that can halve by Christmas.

Someone carrying a credit card balance at 25 percent. Paying it off is a guaranteed return that no asset can promise.

Someone who has been contacted by a friendly stranger with a platform to recommend. And someone who feels rushed. A good reason to own a thing that is meant to last for decades will still be there next month.

Waiting costs you the possible gain, which is real. Buying with money you need can cost you the flat. Those two are not the same size.
`, 'how-much volatility scam-spot');

hole('how-much', 56, 'How much bitcoin should I own?', `
The lazy test is the best one. Imagine it down 70 percent tomorrow, and staying there for two years. If you would panic, argue with your partner, or have to sell, you own too much.

People who think about portfolios for a living, and who like bitcoin, tend to talk about a few percent of savings. Some believers hold most of what they have. Plenty of sensible people hold none. The size should follow how well you understand it and how long you can wait.

It helps to think in shares. If it is 2 percent of your savings and goes to nothing, you have lost 2 percent. If it goes up tenfold, you will notice. That lopsided shape is why small amounts make sense to people who are far from sure.
`, 'when-to-buy too-late whole-coin not-ready volatility', { lesson: 'toolate' });
deeper('whole-coin', 'how-much', 'Do I need to buy a whole bitcoin?', `
No. You can buy five dollars' worth. The smallest piece is a hundred millionth of a coin, so there is a size for everyone.

The idea that you need a whole one keeps a lot of people away. It is a trick of the units. If the everyday word had been the satoshi from the start, nobody would say it was too expensive. They would say it costs a fraction of a cent.

If you like landmarks, divide 21 million coins by 8 billion people. An even share would be about 0.0026 of a coin each, or some 260,000 sats, and that is before counting the coins that are lost.
`, 'sats divisible too-late');

hole('when-to-buy', 52, 'When is a good time to buy bitcoin?', `
People who trade for a living mostly fail to answer this, and they have more screens than you. The bottoms look like the end of the world, and the tops look like common sense.

Many people give up on timing. They buy a fixed amount on the same day every week or month and stop looking. When the price is low the money gets more, when it is high it gets less, and there is no decision to agonize over.

If a price has been in the news for a week and your barber mentions it, the easy part is behind you. That does not mean it will fall. It means that you are buying what everyone else has just bought.
`, 'dca four-year volatility price how-to-buy');
deeper('dca', 'when-to-buy', 'Is buying a little each week better than all at once?', `
For your nerves, usually. For returns, it depends. In a market that rises over time, putting everything in on day one wins more often than not, simply because the money is there for longer.

With something this jumpy, the difference between a lucky and an unlucky start is enormous. Someone who put in a lump at the end of 2017 waited about three years to get even. Someone who bought weekly from the same day was ahead far sooner, since most of their buys were cheaper.

Spreading it out also protects you from yourself. You will be less tempted to double up in a frenzy or give up in a crash. Watch the fees, though. On very small buys a fixed charge can eat a big part of it.
`, 'fees-buying four-year how-much');

hole('how-to-buy', 58, 'How do I actually buy bitcoin?', `
Pick a large, regulated exchange or payment app that has been around for years in your country. Open an account, show your ID, connect your bank, and buy a small amount. That takes less than an hour, sometimes with a wait for approval.

Then do the step most people skip. Install a wallet that gives you twelve words, write them on paper, and send the coins there. Once they arrive, they are yours in a way they were not before.

Go to the company's address by typing it. Do not follow an ad or a link in a message. Fake copies of well-known exchanges are among the most common traps there are.
`, 'fees-buying which-wallet exchanges id-why etf-or-coin scam-spot sending', { lesson: 'firstbitcoin' });
deeper('fees-buying', 'how-to-buy', 'Why did I get less bitcoin than I paid for?', `
Fees, and there are often two. One is on the receipt. The other is hidden in the price: the app quotes you slightly more than the market rate and keeps the gap, which is called the spread.

A simple phone app may cost you 1 to 3 percent all told. The same company's trading page, usually one tap away, often charges a fraction of that. Paying by debit card is dearer than a bank transfer. Bitcoin cash machines are the worst of all, often taking 10 percent or more.

To see the real cost, divide what you paid by what you received and compare it with the market price at that minute. After that there may be a fee for withdrawing. Some companies charge far more than the network does.
`, 'atm two-prices fee-low');

hole('id-why', 26, 'Why do exchanges want my ID?', `
The law asks them to. Businesses that move money have to know their customers and report anything that looks odd. The rules were written to catch money laundering and tax evasion, and the exchange loses its license if it ignores them.

The cost lands on you. A company now holds your passport photo, your address, and a list of which coins you withdrew. Those files get stolen. Customer lists from exchanges and wallet makers have leaked, and people on them have been targeted.

You can buy from another person instead, through a peer-to-peer market. It usually costs a bit more, takes more care, and brings its own risks. Know the rules where you live before you go looking.
`, 'data-leak anonymous exchanges surveillance');
deeper('data-leak', 'id-why', 'What happens when a customer list leaks?', `
In 2020 a hardware wallet maker, Ledger, lost a marketing database. The devices were fine. But around 270,000 names with home addresses and phone numbers ended up on the open internet, and every one of them was a person who probably owned bitcoin.

Fake support emails came first. Some people got a letter with a counterfeit device in the post. Others got threats.

So the lesson is wider than guarding your words. Do not tell people how much you have. Consider a delivery address that is not your home, and an email address you use for nothing else. Coins can be secure while the person who holds them is easy to find.
`, 'wrench scam-spot not-your-fault');

hole('atm', 24, 'Are bitcoin ATMs a good idea?', `
They are quick and they are expensive. Many charge somewhere between 10 and 25 percent once you count the price they quote. Put in $100 and you may walk off with $80 of bitcoin.

They are also a favorite tool of scammers. A caller claims to be the police, the tax office or your bank, says that your account is in danger, and sends you to a machine with cash and a code to scan. The code is theirs. American regulators have reported losses in the hundreds of millions a year, mostly from older people.

No agency on earth takes payment at a cash machine in a gas station. If someone is on the phone while you stand at one, hang up.
`, 'scam-spot how-to-buy grandparent', { from: 'how-to-buy' });
deeper('grandparent', 'atm', 'How do I protect an older relative from this?', `
Talk about it before it happens, and talk about it as something that happens to clever people. Scammers rehearse all day, and shame is what keeps victims silent.

Agree on one rule: nobody who calls you gets money the same day. Whatever they say, hang up, wait, and ring a family member on a number you already know. A family password helps too, now that a voice can be copied from a few seconds of audio.

Watch for secrecy. "Do not tell the bank why you are withdrawing this" is in nearly every script. If it has already happened, call the bank and the police at once and keep the messages. And ignore any firm that offers to recover the money for a fee. That is the second scam.
`, 'recovery-scam scam-spot not-your-fault');

hole('which-wallet', 44, 'Which wallet should I use?', `
It depends on the sum. For spending money, a phone wallet with twelve words is fine. For savings, get a hardware wallet, a small device that keeps the key and signs without showing it to your computer.

Some things to check. Does it give you the recovery words? If not, someone else holds the coins. Can anyone read the code? Has it been around for a few years? Is it for bitcoin only, or stuffed with thousands of tokens and a shop?

Buy devices from the maker, never second hand. If one arrives with the words already filled in on a card, someone else has them as well, and they are waiting for you to fund it.
`, 'hot-cold wallets passphrase two-keys twelve-words entropy-bug', { lesson: 'wallets', from: 'wallets' });
deeper('hot-cold', 'which-wallet', 'What is the difference between hot and cold storage?', `
Whether the key ever touches a device that is online. A phone wallet is hot. It is handy, and any flaw in the phone is a flaw in the wallet. A hardware wallet, or a computer that never connects, is cold.

The clever part is that a cold device can still sign. You pass it the unsigned payment by cable, card or QR code. It shows you the details on its own screen, you approve, and it hands back the signature. The key has not moved.

That little screen is the point of the whole thing. Your computer could be lying to you about the address. The device shows what it is really signing. If you do not read it, you have paid for a safe and left the door open.
`, 'which-bytes entropy-bug wrong-address');

hole('entropy-bug', 28, 'Can a hardware wallet let you down?', `
Yes, and it happened in 2026. A programming slip in Coldcard firmware from March 2021 meant that some devices made their keys with a weak substitute for real randomness. Nothing looked wrong. In late July 2026 thieves worked out the keys and emptied thousands of addresses. Estimates of the total run to well over a thousand bitcoin.

The owners had followed the usual advice. The network did nothing wrong either. It accepted signatures made with keys that somebody had guessed.

Two habits would have helped. Adding your own randomness with dice, so that no single chip has to be trusted. And using two or three keys from different makers, so that one bad batch is not enough. We cover the case, and who is affected, in the security lesson.
`, 'dice bad-random two-keys which-wallet', { lesson: 'security', from: 'private-keys' });
deeper('dice', 'entropy-bug', 'How do dice make a better key?', `
Each fair roll is worth about 2.6 bits of surprise. Fifty rolls give you around 129 bits, which is enough for twelve words. A hundred covers twenty-four.

You do not need to trust the die to be perfect. If the wallet mixes your rolls with its own randomness, a flaw in either one is covered by the other. A thief would need to have cracked the chip and also to have watched your table.

The danger is doing it by hand and badly. Do not make up rolls that look random, because people are poor at that. Do not type them into a website. Use a device that supports dice, follow its steps, and check that the same rolls give the same words on a second, offline tool if you can.
`, 'checksum-word bad-random twelve-words');

hole('passphrase', 24, 'What is a 25th word?', `
An extra secret that you choose, added to your twelve or twenty-four words. The wallet mixes it in, and a completely different set of addresses comes out. Someone who finds your paper but not the passphrase sees an empty wallet, or a small decoy.

There is no wrong answer, and that is the catch. Mistype it and the wallet opens without complaint, showing nothing. People have panicked over a missing capital letter.

It moves the risk from theft to forgetting. If you use one, write it down as well, keep it somewhere other than the words, and make sure someone could find both if you were gone. A passphrase that exists only in your head goes with you.
`, 'inheritance two-keys wrench checksum-word');
deeper('decoy', 'passphrase', 'Does a decoy wallet work?', `
It may. The idea is that you can hand over a wallet with a small, believable balance while the rest sits behind a passphrase nobody knows about. The device gives no hint that there is more.

It depends on the other person believing you. If your name was on a leaked list, or you have talked about your holdings online, a small balance will not convince them. And under pressure, people are not good actors.

So treat it as a second layer. The first is that nobody has a reason to come to your door. The third, for large sums, is a setup where you truly cannot move the coins alone, because another key is in a bank or a different city. You cannot be forced to do what is impossible.
`, 'wrench two-keys data-leak');

hole('wrench', 30, 'What if someone threatens me for my bitcoin?', `
Give it to them. No amount is worth your life.

It is rare, and it has been rising along with the price. The victims are usually people who were known to own a lot: founders, traders, those who posted about it. In most cases the attackers knew who they were looking for.

So the best protection is dull. Do not talk about how much you have. Do not wear the shirt. Keep only spending money on the phone. If the sum is large enough to change someone's life, set it up so that it takes two keys in two places and some time to move, and make that known if you must be known at all.
`, 'time-locks two-keys decoy data-leak', { lesson: 'security', from: 'keys-door' });
deeper('time-vault', 'wrench', 'Can a coin be told to wait before it moves?', `
Yes, to a degree. Some wallets let you write a rule in which one key works only after the coin has been still for months, while the normal path needs two keys. A thief with one of them has a long wait, and you have time to move the coins.

What many people want is stronger: any withdrawal has to be announced, and then sits for a day during which you can cancel it. That is called a vault. Bitcoin's scripting cannot quite do it yet, because a coin cannot place conditions on where it goes next.

Proposals to allow this, known as covenants, have been argued about for years. Supporters point at vaults. Opponents worry about what else could be built with the same tool.
`, 'covenants time-locks no-loops');

hole('scam-spot', 52, 'How do I spot a bitcoin scam?', `
Look for four things. They contacted you. They want it done soon. They promise a return, or a rescue. And the payment is in bitcoin, a gift card or a wire, which cannot be pulled back.

Any two of those together is enough to walk away.

Nobody legitimate will ever ask for your twelve words. There is no form, no helpline, no wallet update and no tax office that needs them. The words are the money, and a request for them is a request for all of it.

It is not a question of being smart. Doctors, engineers and bankers have lost everything to these. The people who write the scripts are good at their job.
`, 'pig-butchering fake-support giveaway recovery-scam grandparent atm', { lesson: 'scamdrill', from: 'wrong-address sending wallets' });
deeper('not-your-fault', 'scam-spot', 'Why do smart people fall for it?', `
Because the attack is aimed at feelings. Fear and love both narrow your attention. When you believe that your savings are about to vanish, or that someone finally understands you, checking the web address is the last thing on your mind.

The con is also built in steps. First a tiny gain that you can withdraw, so it feels proven. Then a bigger deposit. By the time it hurts, admitting the truth means admitting it about months of your life.

If it has happened to you, tell someone today. Silence is the scammer's best friend. Report it, even if you expect nothing back, because reports get matched. And be kind to anyone who tells you. They already know everything you were about to say.
`, 'grandparent pig-butchering recovery-scam');

hole('pig-butchering', 34, 'What is pig butchering?', `
An ugly name for a patient scam. A stranger texts you by mistake, or matches with you on a dating app. They are charming and in no hurry. Weeks later they mention, in passing, how well their investments are going.

You try a small amount on the platform they use. It grows. You even withdraw some. So you put in more, then a lot, then a loan. When you try to take it out, there is a tax to pay first. There was never any platform. The numbers on the screen were typed in.

Many of the people sending those messages are victims too. The United Nations has reported that large numbers have been trafficked to compounds in Southeast Asia and forced to do it.
`, 'fake-platform scam-spot recovery-scam grandparent', { lesson: 'scamdrill' });
deeper('fake-platform', 'pig-butchering', 'How can you tell a fake trading site from a real one?', `
Often you cannot, by looking. The charts move with real prices and the support chat answers. Some are in the official app stores for a while.

So look at how you got there. If a person you have never met in the flesh told you about it, it is fake. You can stop there and be right nearly every time.

Other signs: the address was registered a few weeks ago. Your country's financial regulator does not list the company, or lists it as a warning. There is a bonus for depositing more. A withdrawal requires a fee, a tax or a "verification deposit" first. Real exchanges take their fee out of your balance. They never ask you to send more in order to get your own money out.
`, 'recovery-scam how-to-buy id-why');

hole('fake-support', 26, 'Why does a fake support agent sound so real?', `
They have your name, your phone number, and often the last four digits of something, bought from a data leak. They ring to say that someone is trying to get into your account. They may even make your phone show the company's real number.

Then they help. They walk you through moving your coins to a "safe wallet" that they have set up, or they need the words so that they can secure it.

Real companies do not call you out of the blue. If you are worried, hang up, open the app yourself, and contact them from inside it. Search results for "support number" are full of fakes as well, so do not look it up that way.
`, 'scam-spot data-leak not-your-fault', { from: 'exchanges' });
deeper('sim-swap', 'fake-support', 'What is a SIM swap?', `
A thief persuades your phone company that they are you, and gets your number moved to their own card. Your phone goes dead. Every text message now goes to them, including the codes that your bank and email send when you reset a password.

From there it can take ten minutes: the email first, then everything that uses the email.

Stop relying on text messages. Use an authenticator app, a passkey, or a small hardware key for your email and any exchange. Ask your phone company to put a lock or a PIN on your number. And note that coins in your own wallet are not affected at all, since no phone number can reset twelve words.
`, 'exchanges hot-cold data-leak');

hole('giveaway', 22, 'Why does the celebrity giveaway never pay out?', `
Because no one gives two bitcoins to people who send one. The video is real footage of a famous person, or a computer copy of them, with a banner and an address added. A timer counts down, and a list of fake payments scrolls by.

In July 2020 the accounts of Barack Obama, Elon Musk, Apple and others on Twitter posted one all at once. A teenager had talked his way into the company's internal tools. He took in more than $100,000 of bitcoin in a few hours.

The rule covers all of them. If you must send money to receive money, you will not receive money.
`, 'scam-spot fake-support ponzi', { lesson: 'scamdrill' });
deeper('deepfake', 'giveaway', 'Can I trust a video of someone I know?', `
No longer, on its own. A few seconds of recorded speech are enough to copy a voice, and moving faces can be faked live on a call. In 2024 a worker at the firm Arup in Hong Kong sent about $25 million after a video meeting in which every other person was generated.

What still works is a second channel. Call back on a number you already have. Ask something only that person would know, and not something from social media.

There is a neat parallel with Bitcoin. A signature proves that the holder of a key approved a message, and no likeness will do instead. We are slowly learning that a face is not a signature.
`, 'signatures grandparent not-your-fault');

hole('recovery-scam', 26, 'Can stolen bitcoin be recovered?', `
Sometimes, by the police, and usually not by anyone else. Payments cannot be reversed. But they can be followed, and when a thief moves coins to an exchange, a court can order them frozen. American investigators have recovered billions that way, now and then years later.

So report it quickly, with the addresses and transaction IDs. Tell the exchange where the coins went, if you can see it.

What you should never do is pay a recovery expert who found you. They buy lists of victims. They show you a convincing report and ask for an advance. There is no hacker who can take coins back from a wallet. If there were, he would not need your deposit.
`, 'bitfinex anonymous scam-spot cluster', { from: 'wrong-address' });
deeper('bitfinex', 'recovery-scam', 'How were the Bitfinex coins found?', `
In August 2016 thieves took 119,754 bitcoin from the exchange Bitfinex, worth about $72 million. For years most of it sat in one wallet that everyone could see and nobody could touch.

The thief moved some through darknet markets and dozens of accounts. Investigators followed it, step by step, to accounts in the real names of a New York couple. In early 2022 they found a file with the private keys in one of the man's cloud storage accounts, and took back about 94,000 coins, by then worth $3.6 billion.

Ilya Lichtenstein pleaded guilty, as did his wife Heather Morgan, who had a side career as a rapper. Every step had been recorded on a ledger that never forgets.
`, 'cluster anonymous glue');

hole('inheritance', 38, 'What happens to my bitcoin when I die?', `
If nobody else can find the keys, it is gone. A court can order a bank to pay your heirs. It cannot order the network to do anything.

So you have to plan, and the plan pulls two ways. If your family can get at the words easily, so can a thief or a cousin. If they cannot, neither can your widow.

A decent start is a letter, kept with your will but without the words in it. It says that the coins exist, roughly how they are held, where the backup is, and whom to ask for help. Then have the person try it once with a small amount while you are alive. Most plans fail at a step that seemed obvious to the one who wrote it.
`, 'heir-test two-keys passphrase locks-door lost-coins', { lesson: 'security', from: 'keys-door lost-coins' });
deeper('heir-test', 'inheritance', 'How do I test an inheritance plan?', `
Put $20 in a wallet set up in exactly the same way. Give your heir the letter and nothing else. Leave the room.

Watch what they stumble over. They may not know which app to use. They may think that the device itself holds the money and throw away the paper. They may type the words into the first website that offers to help. Each one is a line to add.

Then do it again in a year. Apps vanish, people move, relationships end. If the setup is complicated, name a second person who understands the technical side but has no key. The aim is that on the worst day of their life they have a page they can follow.
`, 'descriptor two-keys passphrase');

hole('taxes', 46, 'Do I have to pay tax on bitcoin?', `
Usually, when you sell it, swap it or spend it for more than you paid. Buying it and holding it is not taxed in most countries. Moving it between your own wallets is not either.

In the United States it has been treated as property since 2014, so the gain is taxed like the gain on a share, at a lower rate if you held for more than a year. Germany charges private holders nothing after a year. Others are stricter, and rules change, so look up your own.

Write down the date and price of each purchase. It takes a minute now and is miserable to reconstruct later. This is general information, and for a large sum an hour with an accountant is cheap.
`, 'coffee-tax spend-it gift-bitcoin borrow-against id-why', { from: 'should-i-buy how-to-buy' });
deeper('coffee-tax', 'taxes', 'Do I owe tax on a coffee?', `
In the United States, technically yes. Paying with bitcoin counts as selling a bit of it. If that bit has gone up since you bought it, there is a small gain to report, even on a $4 drink.

It is a large part of why Americans who own bitcoin rarely spend it. Foreign currency has an exemption for small personal gains, and bills to give bitcoin something similar have been brought to Congress several times without passing, as far as we know at the time of writing.

It shows how a law can decide what counts as money without saying so. If every purchase is a taxable sale, people will save in the thing and pay with something else, whatever the technology can do.
`, 'legal-tender which-job gresham');

hole('spend-it', 38, 'Can I actually buy things with bitcoin?', `
Yes, in more places than you might think, and fewer than its fans suggest. Every business that uses Square in the United States can now accept it. So do some chains, online shops, and entire small towns such as Bitcoin Beach in El Salvador. With gift card sites you can turn it into groceries nearly anywhere.

Most of these use Lightning, so it takes a second and costs next to nothing.

Many owners simply do not want to spend it. If you think it will be worth more later, you will hand over the dollars first. That is sensible behavior for each person and the reason why it spreads slowly as a way to pay.
`, 'pizza lightning coffee-tax merchant gresham which-job', { lesson: 'adoption', from: 'bitcoin-money' });
deeper('merchant', 'spend-it', 'Why would a shop accept bitcoin?', `
Mostly because of card fees. A small shop gives up 2 to 3 percent of each sale, plus a fixed amount, and on a cup of coffee that can be most of the profit. A Lightning payment costs a tiny fraction.

It is also final. A card payment can be disputed for months. Shops lose the goods, the money, and a penalty.

On the other side, few customers ask for it, the staff need to learn it, and the books get more complicated. Many shops have the payment turned into dollars on the spot, so the price swings are someone else's problem. For now it is a small extra for most, and a lifeline for the few whom the card companies turn away.
`, 'lightning network-effect volatility');

hole('get-paid', 32, 'Can I get paid in bitcoin?', `
You can. Some payroll firms will send part of your wage as bitcoin, and a few well-known athletes and mayors have made a point of it. Freelancers do it all the time, because a client in another country can pay them in minutes with no bank in the middle.

You still owe income tax on what it was worth on the day.

The practical question is your rent. If your bills are in dollars and your income jumps around, one bad month hurts. People who do it well tend to keep a few months of expenses in ordinary money and take only what they would have saved anyway in bitcoin.
`, 'taxes dca remittance spend-it', { from: 'spend-it' });
deeper('earn-mining', 'get-paid', 'Can I earn bitcoin by mining at home?', `
You can earn some. Whether you make a profit depends almost wholly on your power bill. A modern machine uses as much electricity as two or three space heaters and is as loud as a vacuum cleaner. At typical household prices it usually costs more to run than it earns.

People do it regardless. Some have cheap or spare solar power. Some heat a garage or a pool with it, so the warmth is free. Some like the idea of helping.

Then there are tiny machines the size of a paperback, which join the draw for a whole block. With about one trillion guesses a second your chance is roughly one in twenty thousand per year. A few people have won. Treat it as a lottery ticket that also warms your desk.
`, 'pool ordinary-computers energy');

hole('volatility', 50, 'Why is bitcoin so volatile?', `
The supply cannot respond. When more people want wheat, farmers plant more. When more people want bitcoin, the price has to do all the work.

It is also still small, next to gold or the big currencies, so a few billion dollars can shove it. It trades every hour of every day with no closing bell. And a lot of it is bought with borrowed money, which gets sold by force when the price dips, and that pushes it down further.

The swings have become smaller over the years as it has grown. They are still large. It fell by about 40 percent from its peak in October 2025 to late 2026. Anyone who tells you that this phase is over is guessing.
`, 'liquidation price how-much go-to-zero four-year', { lesson: 'caseagainst', from: 'price' });
deeper('liquidation', 'volatility', 'What is a liquidation?', `
A forced sale. You put down $1,000, borrow $9,000 from an exchange, and buy $10,000 of bitcoin. If the price drops by 10 percent, your own money is gone. The exchange does not wait for you to think about it. It sells the lot.

That sale pushes the price down a little, which triggers the next person's, and so on. Billions of dollars of bets have been wiped out in single days this way. From outside it looks as though everyone changed their minds. Many had no say in it.

The people who sell these products earn a fee on each trade, whichever way it goes. You can be right about the next five years and still lose everything on a Tuesday afternoon.
`, 'borrow-against volatility price');

hole('go-to-zero', 54, 'Could bitcoin go to zero?', `
It could. Nothing guarantees a price for anything. For it to reach zero, nobody anywhere would have to want any at any price.

The realistic ways there are a flaw in the software that breaks trust in the ledger for good, a break in the cryptography that comes too fast to respond to, or a slow loss of interest in which the security fades and people drift to something else.

Being banned would hurt and probably not finish it, as China has shown. A crash alone has not done so in four tries. Each year that passes makes a sudden end less likely, and does not make it impossible. Own an amount that lets you stay calm about that.
`, 'what-kills ban break-curve pay-miners volatility skeptic-best', { lesson: 'caseagainst' });
deeper('what-kills', 'go-to-zero', 'What would actually kill Bitcoin?', `
We would worry about boring things first. If the software were kept up by a handful of tired volunteers and one bad change got through. If a few firms came to hold most of the coins, and the rules began to bend to them. If fees never grew enough to pay for security as the new coins run out.

A flaw that lets someone print coins would be the worst. It has come close. In 2010 a bug created 184 billion of them for a few hours. In 2018 a developer found another before anyone used it.

What we do not lose sleep over is a rival with better features. Money is chosen for how many others use it and how little it changes, and new features help with neither.
`, 'overflow bug-2018 pay-miners who-controls');

hole('too-late', 62, 'Am I too late to buy bitcoin?', `
Too late to pay a dollar, yes. The person who turns $100 into millions has already been. If that was the plan, you missed it.

Whether it is too late to be useful is another matter. Surveys and estimates put ownership at a low single-digit share of the world's people. All the bitcoin there is comes to well under 1 percent of the world's savings. If it ends up as a common way to store value, there is a long way to go. If it does not, any price is late.

People asked this at $100, at $1,000 and at $20,000. The question feels the same each time, and it has been answered both ways. Many who bought at $20,000 in 2017 were sorry for three years.
`, 'how-much whole-coin price adoption-curve volatility', { lesson: 'toolate', from: 'bitcoin-money' });
deeper('adoption-curve', 'too-late', 'Does new technology always follow an S-curve?', `
Successful technology does. A slow start, a steep middle, a flat top: electricity, refrigerators, the web, phones. Draw it for bitcoin, place us near the beginning, and the rest seems to follow.

The trouble is which things you put on the chart. Nobody draws the S-curve of the 3D television, the Segway, or the videophone. They looked the same in the early years. You only find out later which kind you are in.

So the curve describes what would happen if it succeeds. It cannot tell you that it will. The better evidence is what people do when the price is falling and nobody is talking about it. Are there more users, more developers, and more payments than in the last slump? So far there have been.
`, 'network-effect too-late what-kills');

hole('four-year', 36, 'Is there a four-year cycle?', `
There has been a pattern. A big peak came at the end of 2013, 2017, 2021 and, it appears, in October 2025, each about a year or so after a halving, and each followed by a long fall.

There is a story to go with it. The supply of new coins is cut, the price drifts up, the news picks it up, people borrow to buy, and it breaks.

But that is four cases. You can find a pattern in four of anything. Interest rates and world events moved on similar timing. And the more people expect a cycle, the more they act ahead of it, which ought to blur it. Take it as history, and do not bet the house on the calendar.
`, 'halving stock-to-sell price when-to-buy', { from: 'halving' });
deeper('halving-priced', 'four-year', 'If everyone knows about the halving, why would it matter?', `
In theory it should not. If a thing is certain, people buy ahead of time, and nothing happens on the day. And on the day itself, little usually does.

What might still matter is the flow. After the 2024 halving, miners had 450 fewer coins to sell every day. If the number of people buying stayed the same, someone has to be tempted to part with theirs. That takes months to show up, and no trader can cancel it by knowing about it.

Each halving also cuts a smaller slice. The first removed 25 coins a block. The next will remove about 1.6. Compared with the billions that change hands each day, that is a whisper. If it works at all, it should work less every time.
`, 'stock-to-sell era-pay price');

hole('etf-or-coin', 42, 'Should I buy an ETF or real bitcoin?', `
They are different things for different jobs. A fund goes into a retirement account, shows up on your tax form, and cannot be lost by forgetting twelve words. You pay a small yearly fee, often around a quarter of a percent.

With the fund you own shares in a trust, which owns bitcoin, which a custodian looks after. You cannot send it to anyone, or use it on a Sunday, or take it across a border. If the rules change, you follow them.

With the coin you own the thing, along with every responsibility. Plenty of people use both: a fund inside the pension, and some coins of their own, so that they know what it is they believe in.
`, 'who-holds-etf keys-door retirement how-to-buy wall-street', { lesson: 'adoption' });
deeper('who-holds-etf', 'etf-or-coin', 'Who actually holds the ETF\u2019s bitcoin?', `
For most of the American funds, one company: Coinbase. A couple of others use Fidelity or a different custodian. The coins are kept apart from the custodian's own money, under rules written for this.

That is convenient, and it is also a lot in one basket. Together the American funds hold more than a million coins. A theft, a court order or a bad day at a single firm would touch most of them.

It is the old story of gold again. Things that are awkward to hold end up in a few large vaults, and people trade the receipts. Bitcoin removed the need for the vault. It could not remove the appeal of having someone else deal with it.
`, 'receipts receipts-break wall-street gold-weak');

hole('retirement', 34, 'Can I put bitcoin in my retirement account?', `
In the United States, yes. Since January 2024 you can hold a spot bitcoin fund in most brokerage IRAs. Some 401(k) plans offer it. There are also special accounts in which you hold the coins with a company's help, for higher fees and more paperwork.

The usual caution weighs more here. When you are 30, a fall of 70 percent is a story. When you are 64, it is a change of plans. Most people shrink their riskier holdings as the date gets nearer.

It is worth asking the other question as well. What is the plan if the money itself buys half as much in 25 years? Bonds and cash feel safe because their numbers do not jump. Their risk is quieter.
`, 'etf-or-coin how-much saving fixed-income', { lesson: 'adoption' });
deeper('fixed-income', 'retirement', 'What does inflation do to a retiree?', `
It cuts the pension without touching the number. A fixed $3,000 a month at 65 buys, at 3 percent inflation, about what $1,660 buys now by the time you are 85. That is the plan going well.

Social Security is adjusted each year by a price index. The index follows what working households in cities buy, and older people spend more on health care, which has tended to rise faster.

Someone still working can ask for a raise or change jobs. Someone who has retired made their last big money decision years ago. It is why a slow inflation that nobody else complains about falls hardest on the people with the least room to respond.
`, 'basket borrower wages-lag');

hole('borrow-against', 30, 'Can I borrow against my bitcoin?', `
Yes. You hand over bitcoin as security and get dollars. You have not sold, so in most places there is no tax to pay, and if it goes up the gain is still yours. When you repay, the coins come back.

The danger is a drop. Lenders want a cushion, and if the price falls far enough they ask for more coins or sell yours. In the crash of 2022 many people lost their bitcoin that way, near the bottom.

Ask who has the coins in the meantime. Celsius and BlockFi lent out their customers' deposits and went bankrupt. If a lender offers you interest for leaving coins with them, the interest is coming from a risk that they are taking with your money.
`, 'liquidation yield volatility taxes', { lesson: 'adoption', from: 'taxes' });
deeper('yield', 'borrow-against', 'Where does the interest on bitcoin come from?', `
From someone who borrowed it, and wants it for something risky. Bitcoin by itself pays nothing. It sits there, like a gold bar.

So if a company offers you 8 percent, it is lending your coins to traders, or putting them into something else, and passing you part of what it hopes to make. You carry the loss if it goes wrong. In 2022 a string of such firms failed within months, because they had all lent to the same few borrowers and to each other.

The question to ask is simple. Who is paying, and why do they need to pay so much? If the answer is a diagram, keep your coins.
`, 'receipts-break ponzi exchanges');

hole('explain-kid', 30, 'How do I explain Bitcoin to a child?', `
Start with a game. Three friends keep score on paper. If only one of them holds the paper, she can cheat. So each of them keeps a copy, and when someone wins a point they all write it down. If one copy is different, the others laugh and carry on.

That is most of it. Millions of points, thousands of copies, and nobody who can add points for themselves.

Then ask what would happen if one friend could make as many points as he liked. Children see right away that the points would stop being worth anything, and that it would not be fair. Many adults need a chart to get there.
`, 'rai-ledger what-is-money nodes easy-money', { from: 'what-is-money' });
deeper('kid-money', 'explain-kid', 'How do I teach a child to save?', `
Let them wait for something. A jar, a goal they picked, and a number that goes up. The feeling of getting there is the lesson, and everything else is decoration.

Show them that prices move. Keep a note of what an ice cream cost, and look again in two years. The jar did not shrink and the ice cream got away. That opens the door to why grown-ups put savings into other things.

If you give them a little bitcoin, the ups and downs will do the teaching. Be clear that it can fall a lot. And let them hold the wallet and write the words down. A child who has looked after twelve words has learned something that a savings account cannot teach.
`, 'patience saving explain-kid');

hole('family-thinks', 26, 'What do I say to family who think it is a scam?', `
Agree with the part that is right. Many people have lost money to schemes with bitcoin in the name. The price is wild. It uses a lot of power. If you cannot say those things out loud, you are not going to be believed about the rest.

Then ask questions instead of making speeches. What makes a dollar worth something? Who decides how many there are? You do not have to win.

Above all, do not promise that it will go up. If it falls, you have lost the argument, and possibly the relative. People come round by watching someone be calm and reasonable for years, or they do not, and either is fine.
`, 'skeptic-best myths scam-spot ponzi should-i-buy', { lesson: 'caseagainst', from: 'myths' });
deeper('not-everyone', 'family-thinks', 'Does everyone need Bitcoin?', `
No. If your money holds up fairly well, your bank treats you decently, and nobody is trying to freeze your account, then you have what most people in history wanted. You may never need another option.

About half of the world does not live there. The Human Rights Foundation counts more than four billion people under authoritarian governments, and a good part of humanity has seen double-digit inflation within living memory.

Even for the lucky, a fire exit is worth something on the days when there is no fire. You can hold a little, or none, and be glad that it exists. Nobody has to be converted, and the ones who insist on converting you are not helping.
`, 'freedom-money skeptic-best frozen-accounts');

hole('skeptic-best', 46, 'What is the best argument against Bitcoin?', `
We think there are three good ones. First, it is hard on ordinary people. One slip and your savings are gone, with nobody to call. Money that punishes a typo is a strange gift to the public.

Second, its security has to be paid for forever, and nobody knows whether fees will be enough once the new coins run out.

Third, a fixed supply rewards whoever came early. If it did become the world's money, the first few million owners would hold a great fortune for having been curious in 2013.

Each has a reply, and none of the replies settle it. If you want to go through them properly, with the evidence on both sides, we wrote a whole lesson.
`, 'early-unfair pay-miners go-to-zero energy volatility', { lesson: 'caseagainst', from: 'myths who-controls' });
deeper('early-unfair', 'skeptic-best', 'Is it unfair that early buyers got so much?', `
It is uneven, and it is fair to say so. Someone who mined on a laptop in 2010 may have more than a surgeon can save in a lifetime.

They also held it when it was a joke, through falls of over 90 percent, at a time when most of those around them lost their coins, sold for a holiday, or were robbed. The coins were open to anybody. There was no private sale and no founder's share, which cannot be said of most things that came after.

Ask what the alternative looks like. In the system we have, new money also goes first to a small group, and it does so every year. Here it happened once, in public, and it is nearly over.
`, 'cantillon era-pay premine');

hole('regret-pizza', 26, 'What if I had bought bitcoin in 2010?', `
You would almost certainly have sold it. Think it through. You put in $100 and it becomes $1,000. Do you hold? It becomes $20,000, enough for a car. Then it falls by 90 percent. Then the exchange you use goes bust.

The number of people who bought early, kept it, and did not lose it is small. Most of the famous ones were stubborn, forgetful or already rich.

The daydream leaves out all of that and jumps to the end. There will be something else that you will wish you had bought in 2026, and at the moment you have either never heard of it or think it is silly.
`, 'hodl howells pizza lost-coins too-late', { lesson: 'pizza', from: 'pizza' });
deeper('hodl', 'regret-pizza', 'Where does HODL come from?', `
From a typing mistake by someone who had been drinking. On December 18, 2013, with the price crashing, a user called GameKyuubi posted to a forum under the title "I AM HODLING". He explained that he was a bad trader, that he knew it, and that the others were better at guessing the turns. So he was going to do nothing.

People loved it, and the misspelling stuck. Later, someone decided it stood for "hold on for dear life".

Under the joke is decent advice. Most people who trade often do worse than those who do not, because they pay fees and act on feelings. Knowing that you are bad at timing, and planning around it, is a kind of skill.
`, 'dca liquidation when-to-buy', { lesson: 'lore' });

hole('gift-bitcoin', 26, 'Is bitcoin a good gift?', `
It can be, if you give your time with it. An envelope with twelve words in it, handed to someone who does not know what they are, will be in the recycling by March.

Sit down together. Set up a wallet on their phone, have them write the words, and send them twenty dollars while they watch. It is more fun than a sweater, and they will remember the moment it arrives.

Keep it small. If it is a large sum, you have given them a worry. In many countries bigger gifts have tax rules of their own. And do not keep a copy of the words "just in case". If you do, it is still yours.
`, 'explain-kid which-wallet taxes family-thinks');
deeper('orange-pill', 'gift-bitcoin', 'Why do bitcoiners always want to convert people?', `
Some of it is kindness, and some of it is their wallet. Someone who has found an answer to a thing that bothered them wants to share it. And each new buyer helps the price of what they own, which they may not notice about themselves.

There is a pattern to it. First comes the shock of learning how money works, then a year of telling everyone at dinner, and then, with luck, quiet.

It is fair to ask any enthusiast how much of their savings is in it, and to weigh what they say accordingly. We own a point of view as well. That is why the best arguments against it have their own lesson here, and why we would like you to read it.
`, 'skeptic-best not-everyone network-effect');

hole('lost-phone', 36, 'What if I lose the phone with my wallet on it?', `
Get another phone, install a wallet, and type in your twelve words. Everything is there. The coins were never on the phone. It held the key, and the words are the key.

If someone else has the phone, hurry. A lock on the screen and on the app buys you time. Restore the wallet on another device and move the coins to a new one with fresh words.

If you did not write the words down, and the phone is gone, so are the coins. It is the most common way that people lose them, and it is usually a small amount in an app they meant to sort out later. If you have one like that, now would be a good moment.
`, 'twelve-words howells which-wallet hot-cold', { lesson: 'security', from: 'wallets twelve-words' });
deeper('where-words', 'lost-phone', 'Where should I keep my twelve words?', `
On paper or metal, in a place that you control and that you will remember in ten years. A home safe is fine. So is an envelope in a book, if nobody is going to give the book away.

Think about fire and water. Steel plates with the words stamped in cost little and survive a house fire. For a larger sum, have two copies in two buildings.

Never take a photo. Phones copy pictures to the cloud, and there is malware that searches them for lists of words. No notes app, no email to yourself, no password manager if you can help it. And do not cut the list into halves and hide them apart. It makes each half easier to guess and both easier to lose.
`, 'inheritance passphrase two-keys');
