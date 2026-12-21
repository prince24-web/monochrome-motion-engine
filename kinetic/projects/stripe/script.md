# How Stripe Quietly Took Over Internet Payments

## The Invisible Giant

[b01] If you paid for a ChatGPT subscription, booked a ride, or bought something online this week, your money likely moved through a company whose name never appeared on the checkout screen. That company is Stripe, and in 2025 they processed 1.9 trillion dollars in total payments, equal to roughly 1.6 percent of the global economy [[s1]]. In February 2026, an investor share sale valued them at 159 billion dollars, making a private software company worth more than PayPal and most traditional banks [[s3]].

[b02] What makes that scale unusual is how invisible they remain to everyday shoppers. PayPal built a consumer brand by putting a bright button on every checkout page, while Stripe stayed hidden in the background so merchants kept full control of their own checkout design. That choice explains why roughly eighty percent of the Nasdaq one hundred now run on Stripe's payment infrastructure [[s1]]. To see how two brothers from Ireland built the default payment layer for the modern internet, we have to look at how broken online payments were in 2009.

## Banking Hell

[b03] In 2009, accepting a credit card on a website took weeks of paperwork [[s5]]. A founder had to apply for a merchant account at a traditional bank, sign contracts over fax, pay setup fees, and connect that account to a separate payment gateway like Authorize dot net. Even then, the company still had to manage strict card-security compliance themselves, so a small software startup often spent a month just trying to charge their first customer ten dollars.

[b04] Patrick and John Collison ran into that exact problem while studying in the United States, with Patrick at MIT and John at Harvard [[s5]]. They had already built and sold an earlier startup called Auctomatic for five million dollars, so they knew how fast cloud software could ship [[s5]]. Walking back from a startup event in Berkeley in late 2009, they started building a payment service designed directly for software engineers, originally called slash dev slash payments [[s5]]. Existing payment companies sold to corporate finance officers and treated programmers as an afterthought. By treating payments as a software engineering problem, the Collisons found an opening that PayPal and legacy banks ignored.

## Seven Lines of Code

[b05] Their product paired a clean API, which is a set of software instructions that lets one program talk to another, with instant merchant onboarding handled behind the scenes. A developer could paste seven lines of code into a website and start accepting credit cards in minutes. Stripe absorbed the banking relationships, compliance rules, and card routing on their own servers behind one simple interface.

[b06] That pitch got them into Y Combinator, and in early 2011 they raised a two million dollar seed round from Sequoia Capital, Andreessen Horowitz, and PayPal's own co-founders Peter Thiel and Elon Musk [[s5]]. Having PayPal's founders back a new payments startup sent a clear signal to Silicon Valley: even the people who built the first wave of online payments could see that a developer-first layer would win the next generation of startups.

[b07] Stripe still did not wait for founders to sign up on their own. Whenever Patrick or John met a Y Combinator founder who promised to try Stripe later, they asked for the founder's laptop on the spot, opened the terminal, and installed Stripe right there before handing it back [[s4]]. Y Combinator co-founder Paul Graham later called this the Collison installation [[s4]]. It was manual and slow, yet it let Stripe fix onboarding bugs immediately and lock in dozens of young startups before they grew.

## Growing With the Internet

[b08] Focusing on tiny startups became Stripe's strongest distribution advantage. Legacy processors sent sales teams after large retail chains and ignored early apps processing a few thousand dollars a month. Stripe did the opposite, becoming the default payment option in coding tutorials, hackathons, and accelerators where new internet companies started.

[b09] Because Stripe got inside those companies on day one, their volume grew automatically whenever a customer succeeded. As Lyft, Instacart, DoorDash, and Shopify scaled from small apps to millions of daily orders, Stripe scaled right underneath them [[s7]]. Switching payment processors at high volume risks broken checkouts and lost sales, so once a company builds their billing system on Stripe, they rarely leave.

[b10] The exact same pattern is playing out right now in artificial intelligence. Stripe powers seventy-eight percent of the Forbes AI fifty, including OpenAI and Anthropic [[s2]][[s8]]. AI startups reach tens of millions in revenue far faster than earlier software companies, and they sell globally from week one, which requires multi-currency billing immediately. I think this is Stripe's biggest structural edge: they do not need to guess which startup will become the next giant, because they collect fees from almost all of them.

## How the Money Actually Works

[b11] With 1.9 trillion dollars flowing through Stripe each year, it is easy to assume they keep a huge slice of every transaction, but the real margins are thin [[s1]][[s7]]. Stripe's standard United States rate is 2.9 percent plus thirty cents per online card charge [[s7]]. Most of that fee goes straight to the customer's bank and card networks like Visa and Mastercard as interchange fees [[s7]].

[b12] Basic card processing leaves Stripe with a small net take rate, even though it still provides roughly eighty to eighty-five percent of their net revenue [[s7]]. Simple payment processing could never justify a 159 billion dollar valuation by itself [[s3]]. Large customers constantly negotiate lower rates, and mega-scale platforms like OpenAI eventually add second processors like Adyen to keep leverage on pricing [[s8]].

[b13] To protect their margins, Stripe layered high-profit software products directly on top of payments. Stripe Connect lets marketplaces like Shopify and Lyft onboard sellers and split payouts automatically, earning Stripe fees on active accounts and transfers [[s7]]. Stripe Billing manages subscriptions and usage-based pricing for software and AI companies for an extra fraction of a percent [[s7]]. Stripe Radar uses machine learning trained across billions of transactions to block fraud, alongside tools for tax calculation and invoicing [[s7]].

[b14] That software layer transformed their economics. Stripe's revenue and finance software suite alone is now approaching a one billion dollar annual run rate [[s1]]. What this shows is that card processing is really Stripe's entry point: once a business adopts them for payments, every extra tool like Billing or Radar adds high-margin software revenue while making Stripe much harder to replace.

## The Crash and the Comeback

[b15] Stripe's rise was not uninterrupted. During the pandemic e-commerce surge in March 2021, investors put 600 million dollars into Stripe at a 95 billion dollar valuation, briefly making them America's most valuable private startup [[s5]]. Leadership hired rapidly assuming lockdown online-spending levels would continue.

[b16] When interest rates climbed in 2022 and shoppers returned to physical stores, those assumptions broke. In November 2022, Patrick and John Collison admitted they had over-hired and laid off fourteen percent of their staff [[s5]]. Four months later, in March 2023, Stripe raised 6.5 billion dollars largely to cover employee tax bills on expiring stock grants, cutting their valuation nearly in half to 50 billion dollars [[s5]].

[b17] Many observers assumed Stripe had missed their chance to go public and that their fastest growth was over. Instead, the reset enforced strict cost discipline while payment volume kept growing above thirty percent a year [[s1]][[s2]]. In 2024, Stripe crossed 1.4 trillion dollars in volume and reached full profitability [[s2]]. A February 2025 tender offer lifted their valuation back to 91.5 billion dollars, and the February 2026 tender offer backed by Thrive Capital, Coatue, and Andreessen Horowitz pushed them to 159 billion dollars [[s3]].

[b18] This comeback explains why Stripe has still resisted an IPO. Because they are clearly profitable and can run multi-billion-dollar share sales to give employees cash, they get public-company liquidity without managing their roadmap around quarterly Wall Street earnings targets [[s1]][[s3]].

## Owning the Next Rails

[b19] Today, Stripe is making two major bets on where internet commerce moves next. The first is stablecoins, which are digital tokens tied one-to-one to currencies like the US dollar. In February 2025, Stripe closed their largest acquisition ever, buying the stablecoin platform Bridge for 1.1 billion dollars [[s6]].

[b20] Bridge gives businesses an API to accept, hold, and send stablecoins without touching raw blockchain software, and Bridge's transaction volume more than quadrupled after the deal [[s1]][[s6]]. Traditional international bank wires still take days to clear and lose several percent to currency markups. By owning Bridge, Stripe can move dollars across borders in minutes at minimal cost, protecting their business if stablecoins eventually take volume away from Visa and Mastercard.

[b21] Their second bet is AI-driven shopping. OpenAI and Stripe co-developed the Agentic Commerce Protocol, an open standard that lets someone find a product inside ChatGPT and buy it immediately without leaving the conversation, connected directly to Shopify merchants and Etsy sellers [[s8]]. For two decades, Amazon and Google dominated online shopping because nearly every purchase began in their search bars. If AI assistants become the new starting point for buying products, Stripe aims to be the checkout layer underneath every agent.

## Why Stripe Keeps Winning

[b22] Over sixteen years, Stripe followed a different strategy from every major rival in finance. PayPal built a visible consumer wallet, while traditional banks relied on paperwork and compliance barriers to defend old fees. Stripe won over developers, stayed invisible to buyers, and stacked software tools until switching away became too costly.

[b23] Today, they process 1.9 trillion dollars a year, power the majority of leading AI companies, and are already building the rails for stablecoins and AI shopping agents [[s1]][[s2]][[s6]][[s8]]. Most shoppers may never notice Stripe's name on a checkout screen. Yet every time the internet invents a new way to sell software, run a marketplace, or let an AI buy a product, Stripe is already taking a small fee on the transaction.
