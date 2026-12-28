// Down the Rabbit Hole: the supply, and how the machine works, down to the bytes.
'use strict';

hole('cap21', 64, 'Why is there a limit of 21 million?', `
Because the reward for a new block started at 50 coins and halves every 210,000 blocks. Add up the series and it approaches 21 million and stops. The number 21 million does not appear as a target. It is what the schedule adds up to. The code has a constant called MAX_MONEY, but that is a sanity check on single amounts.

Satoshi said the choice was an educated guess. The exact number hardly matters, since the coins divide. What matters is that it was fixed before anyone had a stake in changing it.

Can it be changed? The code can be edited by anyone. Getting everyone else to run the edited version is another matter. Each holder would have to agree to be diluted, and anyone who refused would simply stay on the rules they have.
`, 'halving nodes already-exist who-controls stock-flow scarce', { lesson: 'blocks' });
deeper('pay-miners', 'cap21', 'Why not keep paying miners forever?', `
Some people think it will have to happen. The new coins currently pay for most of the mining, and the mining is the security. When the subsidy is gone, fees have to carry the cost.

The bet is that a settlement network people value will fill its blocks, and those who need space will pay for it. If they do not, less mining would happen, and people would wait for more confirmations before trusting a large payment.

A small permanent issue, sometimes called tail emission, would remove the doubt and also remove the limit. Monero chose that route. Bitcoin's holders have shown no interest in it. It is a fair open question, and it will not be settled for decades.
`, 'block-space subsidy-end who-controls', { lesson: 'caseagainst' });

hole('halving', 58, 'What is the halving?', `
Every 210,000 blocks, the number of new coins per block is cut in half. At ten minutes a block that is about every four years. It has happened in 2012, 2016, 2020 and 2024. The reward went from 50 to 25, 12.5, 6.25 and then 3.125 coins.

Nobody pushes a button. At a certain height, each node starts expecting the smaller number, and rejects any block that claims more.

For miners it is a sudden pay cut. The least efficient ones shut down, difficulty adjusts, and the rest carry on. For everyone else it is one of the few economic events in the world with a known date and no meeting.
`, 'era-pay subsidy-math stock-flow miners-create two-weeks', { lesson: 'mining' });
deeper('era-pay', 'halving', 'What does each era actually pay?', `
The first 210,000 blocks paid 50 coins each, or 10.5 million in total. That is half of everything, issued in under four years, mostly to people running a laptop out of curiosity.

The second era paid 5.25 million, the third 2.625 million, the fourth 1,312,500. The current one pays 3.125 a block, for 656,250 coins, and the next halving is due around 2028.

By now more than 95 percent of all the coins that will ever exist have been issued. The remaining sliver takes more than a century. The schedule was generous to whoever showed up early, and it had to be, because early on there was no other reason to show up.
`, 'subsidy-math subsidy-end stock-to-sell');

hole('stock-flow', 34, 'What is stock to flow?', `
Divide what already exists by what gets made in a year. Gold has a bit over 200,000 tonnes and adds about 3,600, so the ratio is around 60. It would take 60 years of mining to double the pile.

Copper or wheat sit near or below one. A year's production is about as large as the stock, so a rise in price brings a flood.

After the 2024 halving, bitcoin's ratio passed gold's, at around 120, and it doubles again every four years. The ratio tells you how fast holders are being diluted. It does not tell you the price. A popular model that tried to read a price off it did well for a while and then missed badly from late 2021.
`, 'gold-stock halving scarce price');
deeper('stock-to-sell', 'stock-flow', 'Does new supply have to be sold?', `
A good part of it does. Miners earn bitcoin and pay for electricity, machines and rent in local currency. Whatever they need to cover those bills goes to market, more or less regardless of the price.

At 3.125 coins per block and 144 blocks a day, about 450 new coins appear daily. When the price is high and margins are fat, miners can hold more. When margins are thin, they sell all of it and sometimes their reserves as well.

It is a steady, visible source of selling, and small next to daily trading volume. Long-time holders deciding to sell can swamp it in an afternoon. That is one reason halvings are a poor crystal ball.
`, 'price miners-bid halving');

hole('how-bitcoin', 82, 'How does Bitcoin work?', `
Thousands of computers keep the same ledger. The ledger records which coins exist and what it takes to spend each one.

To pay someone, you write a short statement that moves a coin to them, sign it with your private key, and hand it to any computer in the network. That computer checks it and passes it on. Within seconds nearly all of them have it.

Then the order has to be settled. Miners gather waiting payments into a block and race to find a number that makes the block's hash small enough. It is guesswork, and it costs electricity. The winner publishes the block, the others check it, and everyone adds it to their copy. About ten minutes later it happens again.

## Why nobody can cheat it easily

Each block contains the hash of the one before. To change an old payment, you would have to redo the work for that block and every block since, faster than everyone else is adding new ones.
`, 'network nodes mining keys-door blockchain transactions is-clock', { lesson: 'network' });
deeper('first-check', 'how-bitcoin', 'What does a node check first?', `
The cheapest thing. When a block arrives, a node looks at its 80-byte header before anything else. Does the hash meet the target? Does it point at a block I know? Is the timestamp inside the allowed range? All that takes a fraction of a millisecond.

The order matters for defense. Sending garbage costs an attacker almost nothing, so checking garbage must also cost almost nothing. A header with real proof of work is expensive to fake, and only then does the node spend effort on the contents.

After that come the heavier checks. The merkle root must match the payments. No coin may be spent twice. Every signature must be valid. The first transaction may claim the scheduled reward plus fees and not a satoshi more.
`, 'header nodes assumevalid');

hole('network', 38, 'What is the Bitcoin network?', `
A crowd of computers, each connected to a handful of others, passing along payments and blocks. There is no main server. A new computer finds its first few neighbors through a short list built into the software, and after that it learns of more from them.

By default a node opens around ten connections outward. It does not need to know everyone. If each computer tells a few others, news reaches the whole crowd in a few hops.

There is no membership. Anyone can start one or stop, without telling a soul. That also means nobody knows exactly how many there are. Counts of reachable nodes run to some tens of thousands, and others keep to themselves behind routers.
`, 'nodes spread before-after how-bitcoin', { lesson: 'network' });
deeper('spread', 'network', 'How does a transaction spread?', `
By gossip. Your wallet gives the payment to a few nodes. Each checks it, and tells its neighbors, I have something with this ID. Neighbors who lack it ask for it, check it themselves, and pass it on.

A bad payment dies at the first honest node, because each one checks before repeating. So nobody can use the network to flood itself with nonsense for free.

There is a deliberate delay, too. Nodes wait a random moment before announcing to each neighbor. Without that, somebody connected to many nodes could watch who mentioned a payment first and guess where it came from. Newer proposals go further to hide the origin.
`, 'block-space anonymous nodes');

hole('nodes', 48, 'Who enforces the rules?', `
Everyone who runs a full node. A node downloads each block, checks it against the rules in its own copy of the software, and drops anything that fails. It does not ask what others think.

So the rules are held in place from below. If a miner publishes a block with an extra coin in it, nodes discard the block, and the miner has burned a great deal of electricity for something nobody will accept.

Running one earns you nothing directly. What you get is that nobody can lie to you about your own money. You can do it on an old laptop or a small home server with around a terabyte of disk.
`, 'miners-nodes assumevalid audit-supply who-controls light-client', { lesson: 'node' });
deeper('assumevalid', 'nodes', 'What does assumevalid skip?', `
Old signatures, and only those. Each release of Bitcoin Core includes the hash of a block a good way back in history. If that block is part of the chain you are syncing, your node skips checking the scripts and signatures buried beneath it. The saving is large, because signature checks are most of the work.

Everything else is still checked: the proof of work, the amounts, that no coin was spent twice, and that no miner was overpaid. The supply is fully verified.

The skipped part has been checked by every developer and user who ran without the shortcut, and the hash is public in the code for review. If you would rather check it yourself, set assumevalid=0 and let it run a few more hours or days.
`, 'audit-supply signatures first-check');

hole('miners-nodes', 38, 'What is the difference between miners and nodes?', `
Miners propose blocks. Nodes decide whether a block counts. A miner chooses which payments go in and in what order, and spends electricity for the right. A node spends almost nothing and can say no.

It is a bit like an author and a reader who also owns the only printing press. The author can write anything. It is not published until the reader accepts it.

This was tested in 2017. A large share of mining power, with many companies, supported doubling the block size through an agreement known as SegWit2x. Users running nodes did not go along, and the plan was called off in November of that year.
`, 'nodes dead-end mining who-controls soft-fork', { lesson: 'node' });
deeper('dead-end', 'miners-nodes', 'Who declares a block a dead end?', `
Nobody announces it. Two miners sometimes find a block at nearly the same moment, and for a while half the network is building on one and half on the other. Both blocks are valid.

Then someone finds the next block, on top of one of them. That branch now has more work behind it, every node switches to it, and the other block is left with nothing built on it. People call it stale, or an orphan.

The payments inside the lost block are not lost. They return to the waiting area, and most are already in the winning branch. The losing miner's reward is gone, though. It happens now and then, and a few seconds of delay in hearing about blocks makes it more likely.
`, 'heaviest hash-horizon confirmations');

hole('wallets', 52, 'What is a Bitcoin wallet?', `
A key ring. Your coins are entries on the shared ledger, and the wallet holds the keys that can spend them. If the phone breaks, the coins have not moved. Put the same words into another wallet and there they are.

Some wallets live on a phone, which is fine for spending money. Hardware wallets keep the keys on a small device that signs without ever showing them to your computer. That suits savings.

If an app does not let you see your recovery words, the company holds the keys. You have an account with them. It can still be useful, and you should know which of the two you have.
`, 'keys-door twelve-words exchanges descriptor sending lost-coins', { lesson: 'wallets' });
deeper('descriptor', 'wallets', 'What is an output descriptor?', `
A line of text that says exactly how a wallet builds its addresses. It names the kind of script, the public key it starts from, and the path of numbered steps from that key to each address.

It exists because twelve words are not the full story. The same words produce different addresses depending on which path and which script a wallet uses. People have restored a correct phrase, seen a balance of zero, and panicked. The coins were one setting away.

With a multisig wallet it matters more. To rebuild a two-of-three you need the public keys of all three signers, plus the arrangement. Losing one seed is survivable. Losing one seed and the descriptor may not be. Keep a copy of it. It reveals your balance but cannot spend.
`, 'twelve-words script-keys locks-door');

// Short doors onto two lessons, so wallet questions have somewhere to land
hole('keys-door', 40, 'What does it mean to hold your own keys?', `
A private key is a very large secret number. Whoever knows it can sign for the coins it controls. There is no password reset, no support line, and no one who can approve or refuse you.

That cuts both ways. No bank can freeze the coins, and no bank can rescue you. If someone else sees the key, they are you as far as the network is concerned. If you lose it, the coins stay where they are for good.

Most people handle this with twelve words on paper or steel, kept away from cameras and computers. For larger amounts, some spread the risk over several keys, so that losing one is an inconvenience.
`, 'private-keys twelve-words locks-door wallets', { lesson: 'keys' });
deeper('two-keys', 'keys-door', 'How much safer are two keys than one?', `
With one key, a single mistake is enough. The paper burns, or someone photographs it, and either event ends the story.

In a two-of-three setup, any two keys can spend. A thief who finds one gets nothing. A fire that destroys one costs you an afternoon of moving coins to a fresh set. You need two separate accidents at once.

The price is complexity. You now have three backups and a record of how they fit together, and an heir has to understand it. For small amounts a single key kept well is more likely to survive than a clever arrangement nobody else can follow. Match the setup to the sum.
`, 'descriptor lost-coins locks-door', { lesson: 'security' });

hole('locks-door', 26, 'What kinds of lock can you put on a coin?', `
The simplest asks for one signature. You can also ask for two of three, so that a single lost or stolen key does not matter. You can add a delay, so that a coin cannot move before a certain date or until it has sat for a number of blocks.

Combine them and it gets useful. A couple's savings might need both of them, or either one after a year. An inheritance plan can let an heir's key work only if yours has been silent for a long time.

The lock is written in a small language called Script, and every node checks it. No lawyer or company has to be around when it opens.
`, 'script script-keys two-keys hashed-timelock', { lesson: 'locks' });
deeper('time-locks', 'locks-door', 'How does a coin know what day it is?', `
It counts blocks, or asks the chain for the time. An absolute lock says this coin cannot move before block 1,000,000, or before a given date. A relative lock says it cannot move until it has rested for, say, 1,000 blocks since it arrived.

For dates, nodes do not consult a wall clock. They use the median time past, the middle timestamp of the last eleven blocks. That way every computer gives the same answer to the question of whether the lock has opened, no matter when it asks.

So the coin does not know the day. The chain has an agreed idea of time, and the lock is written against that.
`, 'mtp is-clock hashed-timelock');

hole('twelve-words', 46, 'How can twelve words hold money?', `
They are a big random number wearing plain clothes. A wallet flips the equivalent of 128 coins and turns the result into words from a fixed list of 2,048, because people copy words more accurately than digits.

From those words it derives every key you will ever use, by the same calculation every time. Nothing is stored anywhere. Type the words into another wallet in ten years and the same keys come out.

There are about 340 undecillion possibilities, a 39-digit number. Guessing yours is hopeless. Being tricked into typing it into a website is common. No real support person will ever ask for it.
`, 'checksum-word private-keys descriptor keys-door', { lesson: 'keys' });
deeper('checksum-word', 'twelve-words', 'How does the checksum catch a bad word?', `
Twelve words from a list of 2,048 carry 132 bits, since each word is worth 11. Only 128 of them are random. The last 4 are taken from the SHA-256 hash of the random part.

When you type the phrase in, the wallet recomputes those 4 bits. If they do not match, something is wrong. A random slip gets caught 15 times out of 16.

The other one in sixteen gives you a valid phrase for a different, empty wallet. So a phrase being accepted does not prove it is yours. Check that the first address matches before you trust a backup. The list helps too: no two words share the same first four letters.
`, 'private-keys wrong-address hash');

hole('private-keys', 40, 'What is a private key?', `
A number between 1 and roughly 2^256. That is all. Pick one at random and you own whatever is ever sent to the address that follows from it.

The range is close to the number of atoms in the visible universe, within a few zeros. Two people choosing at random will not collide, and nobody can search through it. You do not have to register your number or check whether it is taken.

Everything rests on the word random. A number you made up, a birthday, a line from a song: other people think of those as well, and computers have already tried them.
`, 'bad-random public-keys twelve-words secp', { lesson: 'privatekeys' });
deeper('bad-random', 'private-keys', 'What happens when the random number is not random?', `
Someone else can arrive at it too. In August 2013 a flaw in Android's random number generator meant some wallet apps produced weak values, and coins were taken. In the years since, similar flaws in key generation have emptied other wallets, some of them years after they were made.

People have also used a memorable phrase as a key, a so-called brain wallet. Programs watch for those and sweep them within seconds of a deposit.

You cannot tell by looking. A weak key and a strong one look equally scrambled. What you can do is use well-reviewed software, or add your own randomness with dice if your wallet allows it, so that no single source has to be trusted.
`, 'twelve-words signatures private-keys', { lesson: 'security' });

hole('public-keys', 28, 'What is a public key?', `
A point on a curve, calculated from your private key. Going forward is easy: a phone does it in under a millisecond. Going back, from the point to the number, would take longer than the universe has been around, with any method known.

That one-way step is what lets you show the world where to pay you and prove later that you may spend, without ever showing the secret.

Usually people do not see your public key until you spend. They see an address, which is a short, checked encoding of a hash of it, or in newer addresses of the key itself.
`, 'key-hashed secp signatures anonymous', { lesson: 'publickeys' });
deeper('key-hashed', 'public-keys', 'Why not put the public key in the address?', `
Early on, people did. The very first payments were made straight to a public key. Then addresses came along, built on a hash of the key: 20 bytes instead of 65, plus a checksum to catch typing errors.

The hash also hides the key until the first spend. If someone ever found a way to work backward from public keys, unspent coins behind a fresh hash would have a layer of cover. Once you spend, the key is visible, which is one more reason to use each address once.

Taproot addresses put a key back in the open. The designers judged that the protection was thinner than it seemed, since so many keys are already exposed, and that the savings in space were worth it. People still argue about that one, mostly because of quantum computers.
`, 'break-curve taproot wrong-address', { lesson: 'quantum' });

hole('signatures', 32, 'What does a digital signature prove?', `
That whoever holds the private key approved exactly this message. It does not reveal the key. Change one digit of the message and the signature no longer fits.

A signature on paper can be photocopied onto another contract. A digital one is calculated from the message, so it cannot be moved to a different payment.

Bitcoin used one scheme, ECDSA, from the start, and since late 2021 also allows Schnorr signatures, which are simpler and can be combined. Two people can produce one signature that looks like any other, which saves space and says less about them.
`, 'which-bytes private-keys taproot transactions', { lesson: 'signatures' });
deeper('which-bytes', 'signatures', 'Which bytes does the signature cover?', `
You choose, with a small flag called the sighash type. The default, SIGHASH_ALL, covers every input and every output. Nobody can touch the payment afterward without breaking it, and nearly all payments use it.

Other flags sign less. One says, these are my inputs and I do not care what the outputs are, which is rarely wise. Another signs only a single matching output. A modifier lets other people add inputs, which is one way to run a pledge drive where the payment only works if enough people join.

The amount being spent is covered as well since SegWit in 2017. Before that, a hardware wallet could be misled about how large a fee it was approving.
`, 'transactions script taproot');

hole('exchanges', 44, 'Should I leave my coins on an exchange?', `
Long enough to buy them. While they sit there, you own a claim on a company. Usually it pays. The times it does not are remembered: Mt. Gox in 2014, QuadrigaCX in 2019, Celsius and FTX in 2022.

In each case customers could see a full balance on the screen the day before. The balance was an entry in the company's database. The coins themselves were lost, lent, or spent.

Buying a small amount and withdrawing it right away is a good habit. It teaches you how a wallet works while the stakes are low, and it checks that the exchange can actually pay.
`, 'reserve-proof receipts wallets keys-door sending', { lesson: 'exchanges' });
deeper('reserve-proof', 'exchanges', 'What does a reserve proof fail to show?', `
The debts. An exchange can sign a message from its addresses and show that it controls 100,000 coins. That says nothing about whether it owes customers 100,000 or 200,000.

Better versions add the other side. Each customer gets a way to check that their balance was counted in a published total. That helps, if enough customers check, and if the company has not left some accounts out.

Even then it is one moment. Coins can be borrowed for the day. And a claim by a lender against the company will not appear in either list. A proof like this is better than nothing, and withdrawing your coins is better than any proof.
`, 'receipts-break merkle nodes');

hole('sending', 40, 'What happens when I send bitcoin?', `
Your wallet picks coins that add up to enough, writes a payment with the recipient and your change, signs it, and gives it to the network. Within a few seconds most of the world's nodes have it waiting.

Then you wait for a miner to include it. That depends on the fee per byte you offered and how busy things are. After one block it is settled for ordinary purposes. For a house, people wait for six.

There is no undo. Check the address, and send a small amount first when the sum matters. Nobody minds a test payment.
`, 'fee-low transactions confirmations wrong-address block-space', { lesson: 'sending' });
deeper('fee-low', 'sending', 'What if the fee was too small?', `
It waits. Nothing is lost, and the coins are still yours to spend. When the queue clears, a cheap payment may go through on a quiet weekend. If it sits for about two weeks, most nodes forget it.

You can also hurry it. Replace it: send the same payment again with a higher fee, and miners will prefer the new one. That was first described in BIP 125, and nodes now generally accept replacements for any unconfirmed payment.

Or have the child pay for the parent. Spend the stuck output in a new payment with a generous fee. A miner who wants the second has to include the first, so it looks at both together. The recipient can do this even when the sender will not.
`, 'block-space vbyte confirmations');

hole('transactions', 36, 'What is inside a bitcoin transaction?', `
Two lists. The inputs say which earlier coins are being spent, and carry the signatures that allow it. The outputs say how much goes where, and what will be needed to spend each part next time.

There is no field for a sender's name, a balance, or a fee. The fee is just what is left over: inputs minus outputs. Forget to add your change and the miner keeps the difference, which has cost some people dearly.

A common payment is about 140 virtual bytes. That is shorter than this paragraph, whether it moves five dollars or five hundred million.
`, 'whole-output utxos signatures block-space', { lesson: 'transactions' });
deeper('whole-output', 'transactions', 'Why can\u2019t you spend part of an output?', `
Because each output is either unspent or spent, and nothing in between. That yes or no is what makes double spending easy to detect. If parts could be nibbled off, every node would need a running balance for each coin, and the order of the nibbles would matter.

So you spend the whole thing and pay yourself back. Own one coin of 0.5, owe 0.3, and your payment creates two new coins: 0.3 for them, and a bit under 0.2 for you, usually at a fresh address.

Cash works the same way. You do not tear a fifty. You hand it over and get change. The difference is that here both the payment and the change are brand new notes, and the fifty is gone.
`, 'utxos sats transactions', { lesson: 'outputs' });

hole('utxos', 28, 'What is a UTXO?', `
An unspent transaction output: a coin that has been created and not yet used. Your balance is not written anywhere on the chain. Your wallet finds every output your keys can open and adds them up.

They come in whatever size they arrived. Ten small payments leave you with ten small coins, and spending them together later costs more, because each one takes space. Some people combine them on a quiet day when fees are low. Doing so also tells the world that they belong to one person.
`, 'set-and-chain whole-output transactions glue', { lesson: 'outputs' });
deeper('set-and-chain', 'utxos', 'Why do nodes keep a set and a chain?', `
They answer different questions. The chain is the full history, and it proves how things came to be. The UTXO set is the present: every coin that can be spent now.

To check a new payment, a node needs only the set. Is this coin in it? Then remove it, and add the new ones. That lookup has to be fast, so the set is kept in a database, partly in memory. It holds well over a hundred million entries and takes up around ten gigabytes, while the chain has grown past 700.

It follows that you can throw old blocks away after checking them. This is called pruning, and a pruned node enforces every rule just as strictly. It just cannot hand the old blocks to a newcomer.
`, 'nodes lose-chain assumevalid');

hole('blocks', 34, 'What is a block?', `
A bundle of payments with a header on top. The header is 80 bytes, and it is the only part that gets hashed for mining. The payments below it are committed to by a single fingerprint inside the header.

A block may weigh up to 4 million weight units, which works out to somewhere between 1 and 4 megabytes, and typically a few thousand payments.

Keeping blocks small is a decision. Larger ones would lower fees today and make running a node harder forever after. The disagreement over that split the community, and in August 2017 Bitcoin Cash left with larger blocks.
`, 'coinbase-tx header merkle block-space blockchain', { lesson: 'blocks' });
deeper('coinbase-tx', 'blocks', 'What is the coinbase transaction?', `
The first one in every block, and the only kind that spends nothing. It is where new coins come into use. The miner writes it, pays itself the scheduled reward plus all the fees in the block, and every node checks that the sum is not too large.

Its input has a free space of up to 100 bytes. Miners use part of it as an extra counter when they run out of guesses, and sometimes leave a message. Satoshi used the first one for a newspaper headline about bank bailouts.

The coins cannot be spent for 100 blocks. If the block were to be replaced by a competing one, its reward would vanish, and so would every payment made with it. The wait keeps that problem from spreading.
`, 'genesis-coin nonce-out miners-create');

hole('blockchain', 46, 'What is a blockchain?', `
A list of blocks in which each one contains the hash of the one before. That is the whole structure. If you alter an old block, its hash changes, the next block no longer points at it, and every later link breaks.

A linked list by itself is easy to forge, since you could simply recompute all the links. What makes this one hard to rewrite is that each link has to meet the mining target, and that costs energy. The chain records order. The work makes the order expensive to change.

The word became fashionable around 2016 and was attached to a great many projects that needed an ordinary database. If the people keeping the ledger already trust each other, they do not need this.
`, 'genesis-coin hash pow heaviest timechain', { lesson: 'blockchain' });
deeper('genesis-coin', 'blockchain', 'Why can\u2019t the genesis subsidy be spent?', `
Because of a quirk in the first software. The genesis block, dated January 3, 2009, is written into the program and was never processed like a normal block. Its 50-coin reward was therefore never added to the database of spendable coins.

Whether Satoshi meant it that way, nobody knows. Later versions kept the behavior, because changing it would make some nodes accept a spend that others reject.

People have been sending small amounts to that address for years as a kind of tribute. Those later coins are ordinary outputs, and Satoshi's key could spend them. The first fifty cannot move, for anyone, ever.
`, 'coinbase-tx satoshi set-and-chain');

hole('hash', 40, 'What is a hash?', `
A fingerprint for data. Feed in a word, a photo or a library, and SHA-256 gives back 256 bits, usually written as 64 characters. The same input always gives the same output. Change one letter and the result looks completely unrelated.

It runs one way. There is no method to get from the fingerprint back to the data, except by guessing inputs and trying them.

Bitcoin uses this everywhere. Blocks are named by their hash, payments are identified by theirs, and mining is the search for a header whose hash happens to be small. Since the outputs are unpredictable, the only way to find a small one is to try a great many.
`, 'break-hash sha256d merkle mining pow', { lesson: 'blockchain' });
deeper('break-hash', 'hash', 'What is a break of a hash, exactly?', `
Three different things, and they are not equally bad. A collision means finding any two inputs with the same output. A second preimage means finding another input that matches one you were given. A preimage means working backward from an output.

Collisions fall first, because you get to choose both sides. MD5 and SHA-1 both fell that way, in 2004 and 2017. Neither has a practical preimage attack to this day.

For SHA-256 nobody has published anything close on the full function. Theory says a collision takes about 2^128 tries and a preimage about 2^256. If weaknesses did appear, they would most likely show up in reduced versions years ahead, which is the usual warning, and there would be time to move.
`, 'sha256d break-curve merkle', { lesson: 'quantum' });

hole('mining', 56, 'What is Bitcoin mining?', `
Guessing, at enormous speed. A miner builds a block, hashes its header, and looks at the result. If the number is below the target, the block is valid. If not, change one field and try again.

There is no skill in any single guess and no progress between guesses. More machines mean more tickets per second. The whole network now makes something close to a billion trillion guesses a second.

What it buys is a fair way to pick who writes the next page, among strangers who cannot see each other. Votes could be faked by pretending to be many people. Electricity cannot.
`, 'pow difficulty miners-create energy ordinary-computers heaviest', { lesson: 'mining' });
deeper('ordinary-computers', 'mining', 'Why did ordinary computers stop mining?', `
They were outrun, four times in five years. In 2009 a normal processor was enough. In 2010 people moved to graphics cards, which do many simple sums at once. In 2011 came programmable chips. In 2013 the first chips built only for SHA-256 arrived, and everything else became a heater.

Today's machines use around 15 to 20 joules per trillion hashes. A good laptop would run for many millions of years, on average, before finding a block.

A machine that can only mine has a side effect. Its owner cannot rent it out for something else if Bitcoin fails. The hardware is worth what the network is worth, and that gives the owner a reason to look after it.
`, 'energy faster-computers miners-bid');

hole('pow', 44, 'What is proof of work?', `
Evidence that effort was spent, which anyone can check without repeating the effort. A hash that starts with nineteen or twenty zeros is so unlikely that somebody must have tried an astronomical number of times. You can confirm it in a microsecond.

It solves a social problem. In an open network anyone can invent a million identities, so counting heads is useless. Counting work is safe, because work costs the same no matter how many names you use.

It also ties the past down. To replace a page of history you must spend as much as was spent on it, and catch up with everyone who is still adding to it.
`, 'hashcash energy pos heaviest costliness difficulty', { lesson: 'powvpos' });
deeper('hashcash', 'pow', 'What was Hashcash for?', `
Email spam. In 1997 Adam Back proposed that a sender attach a small proof of work to each message. For one letter it would take a second or so and nobody would notice. For ten million letters it would take a building full of computers.

It never became standard for mail. Spammers used other people's hijacked machines, and filters got better. Cynthia Dwork and Moni Naor had described a similar idea in 1992.

A Hashcash stamp was used up when it was received. It could not be passed on, so it was not money. The whitepaper cites it by name, and what Bitcoin added was a reason for everyone to agree on which stamps count and in which order.
`, 'bitgold costliness before-bitcoin');

hole('energy', 48, 'Does Bitcoin waste energy?', `
It uses a lot. Estimates put it around the consumption of a mid-sized country, well under one percent of the world's electricity. Whether that is waste depends on whether you think the result is worth having.

The energy is the lock. It is what an attacker would have to match. If security were cheap to produce, it would be cheap to defeat.

What it burns matters too. Miners go where power costs least, and that is often power with no other buyer: water spilling over dams in the wet season, gas that would be flared, wind at three in the morning. Some of it is coal as well. A fair answer includes both, and depends a good deal on the year and the place.
`, 'trapped-power pow pos mining', { lesson: 'caseagainst' });
deeper('trapped-power', 'energy', 'Why mine where the power is trapped?', `
Because electricity is hard to ship and bitcoin is not. A dam in a remote valley or a gas well far from a pipeline has energy that nobody nearby needs, and a line to the city would cost more than the power is worth. Everything a miner needs to send out fits through a slow internet link.

It is also a customer that can leave the table. When a cold snap hits Texas, miners there have shut down within minutes and been paid for it, leaving the power for homes. Few factories can do that.

It has limits. Machines are expensive and want to run all day, so purely spare power is often too irregular on its own. Miners settle where power is cheap most of the time, whatever makes it cheap.
`, 'miners-bid ordinary-computers energy');

hole('pos', 38, 'What is proof of stake?', `
A different way to choose who writes the next block. Instead of spending electricity, participants lock up coins, and the system picks among them in proportion to the amount. Break the rules and part of the deposit is destroyed. Ethereum switched to this in September 2022 and cut its energy use by over 99 percent.

The saving is real. So is the change in what you are trusting. Under work, a newcomer can check the heaviest chain by arithmetic alone. Under stake, the record of who holds the coins is itself inside the chain, so someone returning after a long absence needs a recent, trusted checkpoint.

And stake earns more stake. Those who hold the most write the rules in the sense of being picked the most, and they never have to buy a new machine or pay an outside bill to stay there.
`, 'nothing-stake pow energy who-controls', { lesson: 'powvpos' });
deeper('nothing-stake', 'pos', 'What is nothing at stake?', `
Suppose the chain splits in two. A miner has to point machines at one side, because a guess spent on one cannot be spent on the other. A staker's coins exist on both. Signing both costs nothing, and whichever side wins, they get paid. If everyone does it, the split never closes.

Modern systems answer with slashing. If you sign two conflicting blocks, anyone can show both signatures and part of your deposit is burned. That works well against people who are still staked.

It is weaker against people who have already withdrawn. Old keys, for coins long since sold, can sign an alternative past for free. That is why these systems ask you to get a recent checkpoint from someone you trust. It is a reasonable patch, and a real difference.
`, 'heaviest energy consensus');

hole('myths', 34, 'What do people get wrong about Bitcoin?', `
That it is anonymous. The ledger is public, and names get attached. That it is mostly used for crime. Blockchain analysis firms put illicit use at around one percent or less of volume across crypto, though their method misses some. That it was hacked. Exchanges and wallets have been robbed many times. The ledger itself has kept running.

People on the other side are wrong about things as well. It does not go up on a timetable. It is not a hedge against every bad quarter, and it fell about 65 percent in 2022 while inflation was high. Having a fixed supply does not guarantee any demand.

A good test for either kind of claim is to ask what evidence would change the speaker's mind.
`, 'intrinsic bubble energy anonymous price', { lesson: 'myths' });
deeper('intrinsic', 'myths', 'What is intrinsic value supposed to mean?', `
Usually, the use something has apart from being traded. For a company that means future profits. For a house, shelter. For copper, wire. By that test a dollar bill has close to none, and gold has far less than its price.

Economists in the Austrian tradition say that the phrase misleads, because value is something people assign and not a substance inside an object. Water in a desert and water at a sink are the same molecules at very different prices.

For money the question is slightly different. What does it let you do that nothing else does as well? If the answer is hold and move value without permission or dilution, some people will want that a great deal and others not at all, and the price is where they meet.
`, 'why-value monetary-premium useful-bad');

hole('ten-minutes', 46, 'Why does a block take ten minutes?', `
It is an average that the network steers toward. The puzzle is set so hard that all the miners together should need about 600 seconds to solve it.

Any single block may take four seconds or an hour and a half. Miners are throwing dice, and dice do not keep appointments. Over two weeks, though, the average is close, and if it drifts the puzzle gets harder or easier to pull it back.

So ten minutes is a goal the system measures itself against. Adding miners does not speed it up for long, and losing half of them does not slow it down for long.
`, 'why-ten block-random difficulty exact-ten is-clock', { lesson: 'difficulty' });
deeper('exact-ten', 'ten-minutes', 'How exact is the ten-minute average?', `
Close, and a little fast. By the middle of November 2026 the chain had about 976,000 blocks, a bit less than 18 years after the first. Divide the seconds by the blocks and you get roughly 9.6 minutes. You can redo that sum yourself with today's height from any block explorer.

The reason is growth. The puzzle is set from the last two weeks, and through most of Bitcoin's life more machines arrived during the next two. They found blocks a little early until the next correction caught them.

If mining power stayed perfectly level, the average would sit a hair above ten minutes instead, because of an old counting quirk. A clock with no hands, run by rivals, off by around 4 percent over 18 years.
`, 'two-weeks epoch-2015 chase accuracy-claim');

hole('why-ten', 32, 'Why ten minutes and not ten seconds?', `
News has to travel. When a miner finds a block, others keep working on the old page until they hear about it. If blocks came every ten seconds, and the news took three, a large part of the world's effort would go into pages that were already out of date.

Ten minutes makes that waste small. A few seconds of delay against 600 leaves well under one percent of blocks going stale.

The cost is that you wait. Satoshi appears to have picked a round number with a wide safety margin, at a time when connections were slower. Five might have worked. The payments that cannot wait have moved to Lightning.
`, 'blocks-faster hash-horizon confirmations lightning');
deeper('blocks-faster', 'why-ten', 'What happens if blocks come faster than news?', `
The network keeps splitting. While your block is still traveling, someone else finds a rival, and both get built on. Work that should pile up in one place is scattered over several branches, so an attacker with a single private branch needs less than half to beat it.

It also favors size. A large miner hears about its own blocks instantly and gets a head start on the next. The faster the blocks, the more that head start is worth, and small miners slowly drop out.

Some systems run faster blocks and adjust for this, for instance by counting work in the abandoned branches. That is workable, and it is more machinery to get right. Bitcoin took the slow, simple side of the trade.
`, 'hash-horizon heaviest hash-light');

hole('confirmations', 34, 'How many confirmations do I need?', `
One means your payment is in a block. Two means another block is on top of it, and so on. Each one adds to the work an attacker must redo to remove your payment.

For coffee, zero or one is fine. For a car, two or three. For a large sum, six is the old custom, about an hour. The whitepaper worked out that someone with a tenth of the mining power has roughly a 1 in 4,000 chance of undoing six.

These numbers scale with who might attack. A payment large enough to pay for renting machines deserves more patience than one that is not.
`, 'deep-enough double-spend heaviest sending', { lesson: 'attackvectors' });
deeper('deep-enough', 'confirmations', 'How deep is deep enough?', `
Think of what the attacker spends. To erase a payment that is six blocks deep, someone needs to produce at least seven blocks in secret while everyone else produces six. They pay for all of that electricity, and if they fail they have nothing.

With 10 percent of the world's mining, the odds against six blocks are around 1 in 4,000. With 30 percent, they are about 13 in 100. At half or more, it is only a matter of time.

So the honest answer has two parts. How much of the mining could one party control, and is your payment worth the bill? Exchanges use this reasoning and set different waiting times for different coins, much longer for the ones that are cheap to out-mine.
`, 'heaviest block-work finney');

hole('lightning', 40, 'What is the Lightning Network?', `
A way to make many payments while writing only two of them on the chain. You and I put some bitcoin into a shared account that needs both our signatures. Then we pass signed updates back and forth: now it is 60 for you and 40 for me, now 55 and 45. When we are done, one of us publishes the latest one.

The updates are instant and cost next to nothing. If I publish an old one to cheat, you can claim the entire balance as a penalty.

You do not need a channel with everyone. Payments hop through people who are connected to each other, and none of them can take the money on the way.
`, 'hashed-timelock sats sending why-ten', { lesson: 'lightning' });
deeper('hashed-timelock', 'lightning', 'What is a hashed timelock?', `
A payment with two ways out. It says: whoever can show the secret behind this hash may take the money, and if nobody does by a certain block, it goes back to the sender.

Suppose Alice pays Carol through Bob. Carol makes up a secret and gives Alice its hash. Alice offers Bob money under that hash, and Bob offers Carol slightly less under the same one. Carol shows the secret to collect from Bob. Now Bob has it and can collect from Alice.

Either the whole row settles or none of it does. The deadlines are staggered so that Bob always has time to claim after he has paid. He earns a small fee for lending his balance to the route, and at no point can he keep the payment.
`, 'time-locks script locks-door');

hole('header', 26, 'What is in a block header?', `
Eighty bytes, in six fields. A version number. The hash of the previous block. The merkle root, which stands for all the payments. A timestamp. The current target in a compact form. And the nonce, a number the miner is free to change.

That is the entire thing miners hash. A block with four thousand payments and an empty one take exactly the same effort per guess.

All the headers since 2009 fit in under 80 megabytes. A phone can hold every one of them and check the whole history of work.
`, 'nonce-out merkle nbits timestamps blocks sha256d', { lesson: 'blocks' });
deeper('nonce-out', 'header', 'What happens when the nonce runs out?', `
It runs out constantly. The nonce is 4 bytes, so it has about 4.3 billion values. A modern machine goes through them all in a tiny fraction of a thousandth of a second.

Then something else has to change. Miners alter a spare field in the coinbase transaction, known as the extranonce. That changes the transaction, which changes the merkle root, which gives a fresh header and another 4.3 billion guesses.

Recomputing the merkle root takes only a dozen or so hashes, since just one edge of the tree moves. Many machines also use spare bits in the version field, so they can go longer before asking the control board for new work.
`, 'coinbase-tx merkle hashrate');

hole('subsidy-math', 22, 'How does the subsidy actually halve?', `
With one line of arithmetic. Take the block height and divide by 210,000, dropping the remainder. That is the number of halvings so far. Start from 5,000,000,000 satoshis and shift the binary number right by that many places. Each shift halves it and throws away the fraction.

Nothing is looked up and nobody is asked. Any computer that knows the height knows the reward. At height 840,000 the division gives 4, and 5 billion shifted four times is 312,500,000 satoshis, or 3.125 coins.

Dropping fractions means the total ends slightly under 21 million: about 20,999,999.98 coins.
`, 'halving cap21 sats era-pay');
deeper('subsidy-end', 'subsidy-math', 'When does the subsidy hit one satoshi?', `
At the 32nd halving. Five billion divided by 2^32 is a bit more than one, and with the fraction dropped it is exactly one satoshi per block. At the 33rd it becomes zero and stays there.

That is block 6,930,000. At ten minutes each, it lands around the year 2140. Treat the year as a sum on the back of an envelope. Blocks have run a little fast for most of Bitcoin's history, and nobody knows what the next hundred years of mining will look like.

By then, the last few decades of new coins will have amounted to almost nothing anyway. About 99 percent of the supply will be out by the mid 2030s.
`, 'pay-miners exact-ten subsidy-math');

hole('sha256d', 16, 'Why hash twice?', `
Bitcoin runs SHA-256 on the header, then runs it again on the result. Satoshi did not explain it. The likely reason is caution about a known quirk in how SHA-256 is built, called length extension.

Applying the function a second time closes that door, because the outside world never sees the inner result. For block headers the quirk may not have been usable anyway. It costs little, and it takes a question off the table.

It has no effect on how hard mining is in any deep sense. Every guess is just two calculations instead of one, for everybody.
`, 'length-extension hash header break-hash');
deeper('length-extension', 'sha256d', 'What is length extension, concretely?', `
SHA-256 eats its input in 64-byte pieces and keeps a running state. The final output is that state. So if you know the hash of some message and its length, you can load the state back in and keep going, and compute the hash of the message with extra data on the end, without knowing the message.

That matters where someone uses a hash as a homemade password check: hash of secret plus message. An outsider could extend the message and still have a matching hash. Real systems have been caught by this, and the standard answer is a construction called HMAC.

Hashing twice stops it because what you see is a hash of the final state. The state itself is hidden, and there is nothing to continue from.
`, 'break-hash hash merkle');

hole('merkle', 20, 'How does a merkle tree work?', `
Hash every payment. Then hash the hashes in pairs, then those in pairs, until one is left. That last one, the root, goes into the block header.

Change any payment by a single bit and the root is different. So 32 bytes stand for a block of any size.

The tree shape gives you a second thing. To show that one payment is in a block of 4,000, you need only the 12 hashes along its path to the top. A phone can check that in no time, holding nothing but the headers. Ralph Merkle patented the idea in 1979, well before anyone needed it for this.
`, 'odd-leaf light-client header hash', { lesson: 'blocks' });
deeper('odd-leaf', 'merkle', 'Why is the odd leaf hashed with itself?', `
Pairs need an even number. When a row has an odd one out, Bitcoin copies the last hash and pairs it with its own twin. It keeps the code short.

It also caused trouble. A list of three payments and a list of four in which the last is a repeat give the same root. In 2012 a developer pointed out that someone could send a node such a doctored copy of a good block. The node would reject it, remember the hash as bad, and then refuse the real one.

The fix was to notice the duplicates and not hold them against the block. Later designs, Taproot's tree among them, avoid the problem from the start by labeling leaves and branches differently.
`, 'taproot first-check merkle');

hole('secp', 18, 'What is secp256k1?', `
The name of the curve behind Bitcoin's keys. The equation is y^2 = x^3 + 7, worked out over whole numbers that wrap around at a huge prime: 2^256 minus 2^32 minus 977.

There is a fixed starting point on it that everyone uses. Your private key says how many times to add that point to itself. The result is your public key. Doing the additions is quick, because you can double your way up. Undoing them is not known to be possible in any useful time.

Hardly anyone used this curve before 2009. Most software used one from the US standards body, with constants whose origin was never fully explained. This one has simple constants that leave little room for a hidden trick.
`, 'break-curve public-keys signatures taproot', { lesson: 'publickeys' });
deeper('break-curve', 'secp', 'What would it mean to break the curve?', `
It would mean finding someone's private key from their public key, in a time that matters. The best known method on ordinary computers needs about 2^128 steps, which is out of reach for any amount of money.

A large quantum computer would change that. Shor's algorithm, published in 1994, solves this kind of problem efficiently. Nobody has a machine near the required size, and credible estimates of when range from about a decade to never.

If it came, coins whose public keys are already visible would be exposed first. That includes very old outputs, reused addresses, and Taproot outputs. New signature types that resist this exist and are being studied for Bitcoin. They are larger, and moving everyone over would take years, which is a reason to start early.
`, 'key-hashed soft-fork break-hash', { lesson: 'quantum' });

hole('taproot', 20, 'What did Taproot change?', `
It made complicated arrangements look simple. Taproot switched on in November 2021, and it lets a coin be spent in two ways: with a single signature, or by revealing one branch of a hidden tree of conditions.

If everyone involved agrees, they sign together and the chain shows one key and one signature. Nobody can tell that there were ever three people and a fallback plan. If they disagree, one party reveals only the branch that applies, and the rest stays private.

It also brought in Schnorr signatures, described in BIP 340. They are a fixed 64 bytes and can be combined, so a group's approval can take the space of one.
`, 'key-path script signatures soft-fork', { lesson: 'consensus' });
deeper('key-path', 'taproot', 'What is a key-path spend?', `
The simple exit. A Taproot output shows a single public key. That key is made from two parts: one belonging to the owners, and a small adjustment calculated from the hidden tree of conditions.

If the owners sign with the adjusted key, that is the end of it. One 64-byte signature, no script, no hint that a tree exists. BIP 341 sets out the details.

The other exit is the script path. You reveal one leaf, its position in the tree, and whatever it asks for. It costs more space, so cooperation is cheaper than conflict, and most people take the cheap way. An output with no tree at all looks just the same from outside.
`, 'which-bytes merkle locks-door', { further: ['https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki', 'BIP 341: Taproot spending rules'] });

hole('script', 20, 'What is Bitcoin Script?', `
A tiny language for writing locks. A script is a row of instructions that work on a stack, like a pile of plates: put something on top, take something off, compare two things. If the pile ends with a true on top, the coin may be spent.

It can check signatures, compare hashes, and check that enough time has passed. It cannot read the news, look up a price, or remember anything between payments.

It is small on purpose. Every node on earth runs every script, so each instruction is something that thousands of strangers have to execute safely. Several were switched off in 2010 after bugs were found, and proposals to bring a few back are debated for years.
`, 'no-loops script-keys locks-door taproot', { lesson: 'locks' });
deeper('no-loops', 'script', 'Why is the lack of loops a feature?', `
Because every script has to end. With loops, a script could run for a second, an hour, or forever, and there is no general way to tell in advance by reading it. A payment that never finishes checking would be a very cheap weapon.

Ethereum allows loops, and meters them. Each step costs fuel, and the program stops when it runs out. That gives much more freedom, and many more ways to be wrong, some of which have cost hundreds of millions.

In Bitcoin the cost of a script can be bounded by its length. You read it left to right, once, and you are done. The people who want more expressive locks usually look for ways to add them without giving that up.
`, 'first-check time-locks locks-door');

hole('script-keys', 16, 'Where does script meet the keys?', `
At the moment of spending. The output holds one half, the lock. The input brings the other half, the things that open it: usually a signature and a public key. A node runs the second and then the first and looks at what is left.

The lock does not know who you are. It asks for a signature that matches a certain key, over this exact payment. Anyone who can produce one passes.

That is why the phrase not your keys, not your coins is close to literal. Ownership here means being able to satisfy the script. There is no other record of it, and no office where you could file a complaint.
`, 'lock-bytes script signatures locks-door', { lesson: 'locks' });
deeper('lock-bytes', 'script-keys', 'What is the standard lock, byte for byte?', `
The classic one is 25 bytes, and people call it pay to public key hash. In words: OP_DUP OP_HASH160, then a 20-byte hash, then OP_EQUALVERIFY OP_CHECKSIG.

The spender supplies a signature and a public key. Copy the key. Hash the copy. Compare the result with the 20 bytes in the lock, and stop if they differ. Then check the signature against the key.

SegWit shortened it. The modern output is 22 bytes: a zero, and the same 20-byte hash. Every upgraded node knows to run the old recipe behind it, with the signature stored in a separate part that counts for less. Taproot's is 34 bytes, a one and a 32-byte key.
`, 'key-hashed vbyte key-path');

hole('block-space', 28, 'How is block space priced?', `
By auction, all day long. There is room for a limited amount of data every ten minutes or so. Miners want to earn the most from it, so they sort the waiting payments by fee per unit of space and fill the block from the top.

That is why the size of your payment matters and the amount does not. A million dollars from one coin is cheaper to send than fifty dollars scraped together from thirty.

The price swings hard. On a quiet weekend one satoshi per byte is plenty. During a rush it has gone above 500. Each node keeps its own waiting room, called a mempool, so there is no single official queue.
`, 'vbyte fee-low pay-miners sending ordering');
deeper('vbyte', 'block-space', 'What is a virtual byte?', `
A byte, adjusted for how much it burdens the network. Since SegWit, a block is limited to 4 million weight units. Signature data, called the witness, weighs 1 unit per byte. Everything else weighs 4. Divide the weight by 4 and you have virtual bytes, which is what fees are quoted in.

So signatures get a discount. The reasoning was that they are checked once and can then be thrown away, while outputs sit in every node's working set until they are spent.

It also changed the incentives. Spending a coin became cheaper compared with creating one, which nudges people to tidy up. The same discount later made it cheap to store pictures in the witness, which nobody had planned.
`, 'set-and-chain blocks lock-bytes');
