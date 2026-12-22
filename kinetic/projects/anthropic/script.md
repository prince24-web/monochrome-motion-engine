# Why Developers Are Turning Against Anthropic

## The December 18 Bombshell

[b01] On December 18, 2026, Anthropic published a policy post that triggered one of the loudest developer revolts in recent AI history [[s1]]. Co-founder Sam McCandlish announced on X, in a post that quickly passed 31 million views, that starting with their next Opus model, Claude will visibly block users from doing large language model pretraining research [[s1]]. Any prompt involving training data, tokenizers, model architectures, optimizers, or scaling laws will be blocked and automatically downgraded to an older, weaker Claude model [[s1]].

[b02] Anthropic also revealed something that confirmed months of user suspicion. Since Fable 5.2, they had already changed how they train publicly released models to intentionally slow down how fast those models improve at AI research [[s1]]. Their own internal models inside Anthropic face none of these limits [[s1]][[s2]]. That gap between what Anthropic keeps for themselves and what they allow paying customers to do is what turned a safety announcement into a full-scale backlash.

## Anthropic's Safety Argument

[b03] Anthropic's stated reason comes down to what they call compute multipliers, which are software discoveries that let a lab train a far stronger model using the same hardware [[s1]]. They argue that if publicly available Claude models help outside labs discover those shortcuts, it could trigger rapid, uncontrolled model progress or help rival states close the capability gap [[s1]]. In the same post, Anthropic even voiced support for government rules that would impose 60 to 90 day waiting periods before major training runs can begin [[s1]].

[b04] Everyday coding and non-language machine learning work, like recommendation engines or fraud detection, remain open [[s1]]. Still, for independent AI researchers and startups paying 200 dollars a month for Claude Max, the message landed clearly: Anthropic trusts themselves to build frontier models with uncapped AI tools, while restricting the rest of the field from doing the same [[s2]][[s5]].

## The Industry Pushes Back

[b05] Within hours, prominent leaders across AI and software called the decision out publicly [[s3]]. Hugging Face CEO Clement Delangue told McCandlish directly that restricting research makes the world less safe by concentrating extreme power in fewer hands [[s3]]. Critics like Oliver Molander pointed out an obvious historical irony: Anthropic and OpenAI would never have existed if Google researchers had patented or locked down the 2017 Transformer paper instead of publishing it openly [[s4]]. Hugging Face co-founder Julien Chaumond captured that sentiment in a viral cartoon showing Anthropic sawing off a ladder made of open research, PyTorch, and the Transformer paper.

[b06] Even broader tech leaders questioned how aggressively Anthropic enforces these boundaries. Elon Musk posted to over two million viewers that the blast radius of Anthropic's safeguards has been way too large, pointing out that Epic Games CEO Tim Sweeney once had his account suspended just for doing math research [[s3]]. Musk warned that because almost every future software product will involve AI, overly broad blocks risk disrupting legitimate technology work across the industry [[s3]].

[b07] One exchange on X made the frustration even worse. When AI Toolkit creator Ostris announced he was cancelling his 200-dollar-a-month Claude subscription, an Anthropic staff member named Edwin Arbus replied that he had looked at Ostris's website and would need to inspect the exact methods behind his image tokenizer work before confirming whether it was allowed [[s5]]. That reply passed two million views and hardened the backlash, because paying developers do not want to submit their private code to a vendor for permission just to keep working.

## The Declaude Revolt

[b08] By December 19, developers began posting screenshots of cancelled Claude Max accounts under the hashtag declaude, including well-known AI researcher Nathan Lambert [[s5]]. Others went further and created a protest license on GitHub called MIT plus No Claude, or MITNC one point zero [[s5]]. It grants standard open-source rights to everyone on earth except Anthropic, barring Anthropic's crawlers, employees, and training pipelines from touching the code [[s5]].

[b09] The license gained thousands of stars within 48 hours, even though legal observers noted that banning a specific company disqualifies it from official Open Source Initiative compliance [[s5]]. What that reaction shows is that this fight is about far more than legal enforceability. Developers had spent years choosing Claude because Anthropic felt like the most engineer-friendly lab in AI.

## The Real Cost

[b10] By capping public models while keeping internal research uncapped, Anthropic handed open-weight labs and rival model makers their best recruiting pitch of the year [[s2]][[s5]]. When a company built on decades of open scientific papers starts deciding who is allowed to do research, trust evaporates quickly—and in software, once developers rewrite their workflows around a competitor, they rarely come back.
