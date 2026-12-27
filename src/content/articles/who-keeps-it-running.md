---
title: "Anyone can build it with AI. Who keeps it running?"
description: "AI has made building software cheaper, but it hasn't made anyone accountable. What ownership means, whether AI can own it, and five questions before launch."
date: 2026-12-27
image: "/og/who-keeps-it-running.png"
imageAlt: "Anyone can build it with AI. Who keeps it running? Article by Mohamed Azouz"
tags: ["engineering-leadership", "ai-driven-development"]
---

I keep hearing that anything can be built with AI now. For a first version, that's often close to true. You describe an idea, and a few hours later something works.

Then people start using it. A payment provider changes something and checkout stops. A fix to one screen breaks another. And the person responsible may never have read the code.

**AI has made building cheaper. It hasn't made anyone accountable.**

## What ownership means

Owning software means noticing when it's wrong, deciding what to do about it, and answering for the result.

That doesn't depend on who wrote the code. Code written by a person can be abandoned, and code written by AI can be well looked after. What matters is whether someone has taken it on. In my experience, the systems that cause trouble are the ones nobody feels responsible for.

## When it works but it's wrong

I saw a small example of this myself. I used Claude Code to build an arena that gives the same ten tasks to two AI models: Qwen 3.8 27B on my laptop and Claude Sonnet 5.6. It checks nine of them automatically and keeps score.

The local model passed all nine and Claude passed eight. Nothing crashed and the scoreboard looked fine, but the score was wrong. The checker was counting table symbols as words, so it had failed a Claude answer that was within the limit. The real score was 9–9.

AI wrote that checker. AI also spotted the mistake, when I had the results checked again. But it was my arena, so deciding whether to trust the score was still my job.

That was a small test with no customers. In a live product, a mistake like that could go unnoticed for months.

## Can AI be the owner?

The team owns the software, and AI is now an active member of the team. It's used heavily for execution: writing code, reading logs, updating dependencies and rerunning tests when a model changes. It can also take action, such as fixing a bug or rolling back a bad release.

But being on the team doesn't mean deciding everything alone. Someone still has to decide what AI can do on its own and what needs approval. And when checkout is down, someone has to accept the risk of a quick fix and explain to customers what happened.

So I'd let AI execute and act wherever it does that well, and make sure the team is accountable for the outcome.

## Before it goes live

Whether a person or AI built it, I'd ask five questions:

- **Does a team own it**, or did someone prompt it and move on?
- **Will we know it's broken** before a customer tells us?
- **Can we undo the last change** quickly?
- **Can the team explain how it works** well enough to change it?
- **Is it worth what it costs to run**, not only to build?

Use AI to build faster. Then spend some of the time you saved on keeping it alive.

The first version was never the hard part. The second year is.
