# rtrading.io — proposal for new sections

Date: 2026-12-15

## 1. Where we are

rtrading.io is a single landing page today:

- a ticker line (`FILLED · LONG ES … +2.4R`)
- the hero "Precision in every position." with the line on discretionary + algorithmic trading across index futures, metals and currencies
- "Trade with discipline. Scale with technology."
- a contact form and a risk disclaimer

The tone (short, confident, trading vocabulary) is good and matches the best sites in the survey. What's missing is anything between the hero and the contact form that says **how** you trade and **what you stand on**.

## 2. Research: what the firms in Built In's list put on their sites

Source: Built In, "23 Trading Firms to Know" (updated July 2026). I read the homepages of 19 of them: 3Red Partners, Quantlab, XR Trading, DV Trading, Geneva Trading, Belvedere, Wolverine, Akuna, Chicago Trading Company, Tower Research, Hudson River Trading, Jump, Jane Street, Flow Traders, SIG, IMC, Two Sigma, Renaissance, Virtu. (I left out Man Group, Cargill, D. E. Shaw and Millennium: they are asset managers or conglomerates, not proprietary firms like yours.)

### Sections that appear again and again

| Section (their names) | How common | What it says |
|---|---|---|
| **Approach / What we do / Our business** | Almost all | Their markets, their style (market making, systematic, options) and one paragraph on how they think. |
| **Technology** | Almost all (Wolverine, XR, Akuna, Tower, HRT, Jump, Jane Street, CTC, Flow, 3Red) | The platform is built in house. Short lines, few details: "Technology that drives trading", "Technical to the core", "Built by coders, led by coders". |
| **Values / Culture / Principles** | Most (XR, Belvedere, HRT, CTC, Quantlab, 3Red, Two Sigma) | 3–5 short values, each with one line: XR "Excellence, Integrity, Collaboration, Respect", HRT "Think, Trust, Tinker, Trade", Belvedere "Own It". |
| **Careers / Join us** | All the large firms | Recruiting is their main goal: graduates, internships, open roles. |
| **Stats strip** | IMC, SIG, Two Sigma, Jump | Offices, people, venues, years. Only impressive at scale. |
| **Clients / Access our liquidity** | Market makers (IMC, HRT, Virtu, Jane Street) | Services to institutions. Not relevant to you. |

### Patterns worth copying

1. **Discretionary + systematic as a strength.** Chicago Trading Company's "Systematic Strategies with a Human Edge" and DV Trading's "quantitative plus discretionary" are the closest to your positioning, and nobody among the big firms owns this message.
2. **Short headlines, one line under each.** Wolverine "Where the markets and technology meet.", CTC "Build. Own. Lead.", Jump "We build to win." This already matches your hero.
3. **Risk is a selling point.** DV Trading ("strong discipline, sound risk management"), Flow Traders ("Risk Management Focus" as one of four pillars), Tower (risk and compliance as platform). It fits "Trade with discipline".
4. **Little is more.** Renaissance shows almost nothing; Quantlab and 3Red have 4–5 blocks. Small and discreet reads as serious, not as unfinished.

### What not to copy

- Careers sections, internships, culture committees, foundations: built for firms of hundreds or thousands of people.
- Stat strips: with a few traders, numbers like "3 traders, 1 office" work against you. Use markets or instruments instead.
- Performance figures or returns: risky legally and unusual even among these firms (none of them show any).

## 3. Proposal: the page, section by section

Order on the page: **Home** → **About us** → **Technology** → **Principles** → **Contact**. Nav: `About us · Technology · Principles · Contact`.

Home and Contact stay as they are today. The three sections in between are new. Below is the full text for each one, ready to paste.

### Slogans

Each section opens with a slogan, in the same short style as the hero. The chosen one is in the copy below. The alternatives can replace it as they are.

| Section | Slogan | Alternatives |
|---|---|---|
| Home | Precision in every position. *(current)* | — |
| About us | **Judgement, engineered.** | Experience and technology. One standard. · Human edge. Built-in discipline. |
| Technology | **From idea to fill.** | Built in house. · Our tools. Our edge. |
| Principles | **Rules before results.** | What we stand on. · Discipline is the edge. |
| Contact | Trade with discipline. Scale with technology. *(current)* | — |

### Home (id `#top`) — unchanged

> Ticker: FILLED · LONG ES 5,412.25 TARGET · +2.4R
>
> # Precision in every position.
>
> Discretionary conviction meets algorithmic discipline — across index futures, metals and currencies.
>
> [Contact →]

### Section 1 — About us (id `#about`)

> **About us**
>
> ## Judgement, engineered.
>
> R Trading is a proprietary trading firm. A small team of traders works in the world's most liquid markets, combining experienced judgement with technology built in house.
>
> **Traders**
> Experienced traders reading market structure, context and flow. Conviction comes from preparation, not from noise.
>
> **Technology**
> Our own tools turn research into rules and rules into execution, so every idea is tested before it trades.
>
> **Markets**
> Index futures, metals and currencies. Liquid, regulated, electronic markets only.

*Why:* every firm surveyed opens with this. Putting traders and technology under one roof is rare among them, so it goes first.

### Section 2 — Technology (id `#technology`)

> **Technology**
>
> ## From idea to fill.
>
> Our own platform, from market data to order execution. We build the tools we trade with, so we understand every step between an idea and a filled order.
>
> **Research**
> Ideas are tested on years of market data before they reach a live market.
>
> **Execution**
> Orders are placed and managed automatically, with stops and targets set from the first fill.
>
> **Risk**
> Every position is sized and monitored in real time.
>
> **Review**
> Every trade is recorded and reviewed. What we learn goes back into the next one.

*Why:* "Scale with technology" is already your tagline, and this section backs it up. Keep it at the level of the big firms: say that you build it, not how (no languages, brokers or infrastructure names).

### Section 3 — Principles (id `#principles`)

> **Principles**
>
> ## Rules before results.
>
> Three rules every trade follows, whoever or whatever places it.
>
> **Risk first**
> Losses are defined before entry. No position without a stop.
>
> **Process over prediction**
> Rules, records and reviews. The same standard for every trader and every strategy.
>
> **Discretion**
> We work quietly, and we keep it that way.

*Why:* most firms have a short values block (XR, HRT, Belvedere, CTC). It turns "Trade with discipline" into concrete commitments.

### Contact (id `#contact`) — unchanged

> ## Trade with discipline. Scale with technology.
>
> Name · Email · Message (placeholder: "Partnerships, capital, careers…")
>
> [Get in touch]
>
> After sending: "Thanks — message received. We will get back to you shortly."

### Footer — unchanged

> © 2026 R Trading. All rights reserved.
> Trading involves substantial risk of loss. Past performance is not indicative of future results.

## 4. Before publishing — please confirm

- **Markets:** the list (index futures, metals, currencies) matches your hero; adjust if it changes.
- **Ticker in the hero:** "+2.4R" reads like a live result. Keep it clearly decorative or make it a real recent trade, as performance claims bring legal risk.
- **Optional fourth section later:** a small "Join us" (one line + email) if you ever want to recruit traders or developers. Not needed now.

## 5. Sources

- https://builtin.com/articles/trading-firms
- 3redpartners.com, quantlab.com, xrtrading.com, dvtrading.co, genevatrading.com, belvederetrading.com, wolve.com, akunacapital.com, chicagotrading.com, tower-research.com, hudsonrivertrading.com, jumptrading.com, janestreet.com, flowtraders.com, sig.com, imc.com, twosigma.com, rentec.com, virtu.com — homepages read on 2026-12-15.
