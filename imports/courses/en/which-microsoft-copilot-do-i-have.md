# SEO metadata

| Field | Value |
|---|---|
| Meta title | Which Copilot Do I Have? Chat, Basic or Premium (47 characters) |
| Meta description | Find out which Microsoft Copilot you have at work: Copilot Chat, Microsoft 365 Copilot Basic or Premium. A two-minute check, prices and admin settings. (151 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/ |
| Main keyword | which Copilot do I have |
| Search intent | Informational and practical: a person with a work or school account sees "Copilot" in several apps and wants to know which version they have, what it can reach and whether it is really free. Secondary: commercial investigation (what the paid license adds and costs) |
| Secondary keywords | what Copilot license do I have, Copilot Chat vs Microsoft 365 Copilot, Microsoft 365 Copilot Basic vs Premium, is Copilot free in Outlook and Word, Microsoft 365 Copilot price, Copilot web search setting, Copilot Frontier, Work label green shield |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4323 (`wc -w`, H1 to end of conclusion, after Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "which Microsoft Copilot do I have work account Copilot Chat vs Microsoft 365 Copilot". The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| support.microsoft.com "What Copilot license do I have" | Official steps: sign in at microsoft365.com, scroll down, read the label under your name (Copilot Chat (Basic), M365 Copilot (Basic), M365 Copilot (Premium)); short section for personal Microsoft accounts | No explanation of what each label means in daily work, no fallback when the label is missing, no prices, no admin settings that change what you see |
| learn.microsoft.com "Which Copilot for your organization" | The three license experiences, usage-based billing, plus Security Copilot, GitHub Copilot and Copilot Studio as separate products | Written for buyers and admins; no hands-on test, no worked examples, no common mistakes |
| techcommunity.microsoft.com discussion "Copilot Chat vs. Microsoft 365 Copilot. What's the difference?" (March 2026, 22 replies) | Clear community comparison of Basic and Premium, access URLs, tip to ask IT for the license | Comparison table only as an image; no way to check your own license; no prices; little on the in-app Basic experience |

**Gaps this article fills:** a combined check (the official label plus four behavior tests that work even when the label is not shown yet), a plain explanation of what "free" means in Outlook, Word and Teams, the other products that carry the Copilot name, US prices and eligible plans as of December 2026, the four settings that change what Copilot can do in a tenant, two worked examples, common mistakes and a FAQ. Agent layers (Cowork, Code, Autopilot) are only named here; unit 2 explains them.

---

# Which Copilot Do I Have? How to Check Your Microsoft Copilot License at Work

*Updated: December 4, 2026 · Reading time: about 18 minutes*

> **Short answer:** Sign in at microsoft365.com with your work account, scroll to the bottom of the home page and read the label under your name: Copilot Chat (Basic), M365 Copilot (Basic) or M365 Copilot (Premium) [8]. Copilot Chat is included with eligible Microsoft 365 plans and mainly uses web data. Only Premium, the paid add-on, reads your mail, files, chats and meetings automatically [1][2]. If no label shows, ask Copilot about your own mailbox: if it answers with citations, you have Premium.

> **Key takeaways**
> - "Copilot" at work means three license experiences: Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium). They use the same kind of AI but reach different data [1].
> - Only Premium uses Microsoft Graph and Work IQ to pull in your organizational content automatically. The Basic experiences only see work content that you upload, paste or have open [2].
> - Copilot Chat (Basic) has no Copilot in Word, Excel, PowerPoint and OneNote. M365 Copilot (Basic) has it, with limits. Premium has the full experience [1][8].
> - As of December 2026 the paid license costs $30.00 per user per month in the US (annual commitment, paid yearly). Copilot Business for up to 300 users is listed at $18.00 until December 31, 2026 [10].
> - Admin settings change what you see: web search, Frontier, data loss prevention and who gets a license [5][6][7].
> - Every version only shows organizational data that you are already allowed to open [4].

> **About this unit:** This article is unit 1 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The course is our own program and not a Microsoft certification. Next unit: [Copilot, Cowork and Autopilot](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-autopilot-explained/).

## Why "Copilot" means several different things

Microsoft uses one brand for many products: a Copilot icon in Outlook, a pane in Word, a button in Teams, an app on your desktop. A colleague gets a summary of last week's customer mail. You get a polite request to paste the mail first. Both of you used "Copilot".

The difference is rarely the model. Microsoft describes every Copilot experience as a mix of three parts: large language models, grounding in web data and organizational data, and access scoped by user permissions [1]. The license decides how much organizational data is in that mix. Your permissions decide which files inside that data you can reach. Your content decides how good the answer can be.

So the question "which Copilot do I have?" really has three parts:

1. Which license experience is assigned to my work account?
2. Which settings has my organization turned on or off?
3. Which data can I open in the first place?

This unit answers the first two. Unit 10 of the course covers the third in depth: [business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/).

On names: Microsoft Learn now often says "Microsoft Copilot" where older pages say "Microsoft 365 Copilot" [1][3]. This article uses "Microsoft 365 Copilot" for the paid product.

## The three Copilot experiences for work accounts

For a work or school account (Microsoft Entra ID), Microsoft Learn compares three license experiences and one usage-based column. The table summarizes it as of December 2026 [1][2][3].

| | Copilot Chat (Basic) | Microsoft 365 Copilot (Basic) | Microsoft 365 Copilot (Premium) |
|---|---|---|---|
| What you pay | Included with eligible Microsoft 365 licenses | No add-on license | Microsoft 365 Copilot add-on license (or Microsoft 365 E7) |
| Data Copilot uses | Web data; your work content only when you upload it, paste it or have it open | Web data; your work content only when you upload it, paste it or have it open | Web data and work data through Microsoft Graph and Work IQ, retrieved automatically |
| Copilot in Word, Excel, PowerPoint, OneNote | No | Yes, with limits | Full experience |
| Agents | Agents that use web data; agents that use work data are pay-as-you-go | Same as Copilot Chat (Basic) | Agents that use web and work data |
| Admin controls | Basic usage management and reporting | Basic usage management and reporting | Advanced management controls and analytics |

Some features in every column are subject to fair use limits [1]. Microsoft does not publish the numbers; Copilot tells you in the product when a limit applies, and tasks in progress are not interrupted [9].

The fourth column is not a license. It describes usage-based billing: people with the add-on license can use Copilot Cowork, Copilot Code and Autopilot, billed by consumption in Copilot Credits [1][13]. [Unit 2](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-autopilot-explained/) covers these layers. Remember one point here: a Premium license alone does not unlock Cowork or Autopilot. Your organization also has to set credit limits for you [13].

### What all three have in common

All three experiences are protected by enterprise data protection when you sign in with a Microsoft Entra account. Microsoft says prompts and responses are then covered by the same contractual terms as your mail in Exchange and your files in SharePoint [1]. Microsoft also states that prompts, responses and data accessed through Microsoft Graph are not used to train foundation models [4].

You can see that protection in the app. Microsoft lists three signs: a background color that differs by account type, a "Work" label under your profile in the navigation pane, and a green data protection shield [1]. If you see none of them, you may be signed in with a personal Microsoft account. Do not paste work content there.

## How to check which Copilot you have

You do not need an admin. Start with Microsoft's official check, then confirm it with behavior tests. The tests also help when your screen differs from the support article, because the new Home view is still rolling out [8].

### Step 1: read the label under your name

Microsoft's support article gives these steps for work or school accounts [8]:

1. Sign in at microsoft365.com with your work or school account.
2. On the home page, scroll to the bottom to see your account.
3. Read the label under your name.

| Label | What it means |
|---|---|
| Copilot Chat (Basic) | No add-on license. No Copilot in Word, Excel, PowerPoint or OneNote |
| M365 Copilot (Basic) | No add-on license. Copilot Chat is available in those apps, with limits |
| M365 Copilot (Premium) | Add-on license. Full Copilot in Word, Excel, PowerPoint and OneNote |

### Step 2: confirm with four behavior tests

Labels move when the interface changes. These four tests check what each experience can do, so they keep working. They are our recommendation, based on Microsoft's comparison [1][2].

1. **Check the account.** Open Copilot in the Microsoft Copilot app, in Teams or in Outlook. Look for the Work label and the green shield [1]. No shield means stop and switch accounts.
2. **Ask about your own mailbox.** Type: "What did [colleague] send me about [topic] last week? List the messages with dates." If Copilot answers with citations to your mail, you have Premium. If it asks you to paste or attach the mail, you have one of the Basic experiences.
3. **Open a Word document and look for Copilot.** If there is no Copilot in Word, you have Copilot Chat (Basic). If Copilot works on the open document but cannot pull in other files you name, you have M365 Copilot (Basic).
4. **Ask about a meeting you attended.** With Premium, Copilot can find meeting content through Microsoft Graph, subject to your meeting settings. With a Basic experience it cannot reach that content on its own.

### Step 3: if the results disagree

Sometimes the label says Premium, but test 2 fails. Common reasons:

- **The license was assigned recently.** It can take time to reach every app. Sign out and in, and test again the next day.
- **You are in the wrong account.** A personal account in the same browser is a frequent cause. Check for the green shield.
- **The content is not where you think.** Copilot only finds what you can open [4]. If the mail sits in a shared mailbox you never opened, or the file is in a site you have no access to, Copilot will not see it.
- **A policy blocks the content.** A data loss prevention policy can stop Copilot from using labeled files and emails. Microsoft says such items can still appear as citations, but Copilot does not use their content [7].

Otherwise, send the results of all four tests to your IT team.

## What "free" really means in Outlook, Word and Teams

The first video of this unit opens with the claim that Copilot is "now free" in the apps you already use. That is only partly true as of December 2026. What is included at no extra cost is Copilot Chat for Microsoft Entra users with an eligible Microsoft 365 subscription [10]. Microsoft says Copilot Chat (Basic) is available at copilot.cloud.microsoft, in the Microsoft Copilot app, in Edge, Outlook and Teams [2].

"Free" does not include:

- **Automatic access to your mail, files, chats and meetings.** That needs Premium [1].
- **Copilot in Word, Excel, PowerPoint and OneNote** for people whose label is Copilot Chat (Basic) [8].
- **Agents that use work data.** In the Basic experiences these are pay-as-you-go, and Microsoft's price page says agents need an Azure subscription [1][10].
- **Cowork, Code and Autopilot.** These are billed by usage, on top of the add-on license [1][13].

The same video says your click habits become training data. For work accounts Microsoft states the opposite: prompts, responses and data accessed through Microsoft Graph are not used to train foundation models [4]. The video's point about people still holds: a person can forward a fast summary to the wrong audience.

The free Copilot Chat is still useful for drafting, rewriting and summarizing content you bring to it. It knows nothing about your organization until you show it something.

## Other products called Copilot

Many questions about "which Copilot" are really about a different product. Microsoft Learn lists three products that are licensed independently and do not need a Microsoft 365 Copilot (Premium) license [2]:

| Product | What it is for | Typical user |
|---|---|---|
| Microsoft Security Copilot | Incident response, threat hunting, intelligence gathering and posture management | Security teams |
| GitHub Copilot | An AI coding assistant, licensed by your work organization | Developers |
| Microsoft Copilot Studio | A low-code tool to create agents and connect them to other data sources | Makers and IT |

Then there is Copilot for personal Microsoft accounts. Microsoft's support article says people with Microsoft 365 Personal, Family or Premium can use Copilot in Microsoft 365, and that only the subscription owner can use it in the desktop apps [8]. A personal subscription does not give you enterprise data protection for work content. If you use Copilot at home and at work, keep the two accounts apart.

**A quick sorting rule:** work email plus green shield means one of the three work experiences above. Personal email means consumer Copilot.

## Prices and eligible plans as of December 2026

Microsoft Learn says Microsoft Copilot "is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education subscription plans" [3]. The eligible commercial base plans include Microsoft 365 E3, E5, F1 and F3, Office 365 E1, E3, E5 and F3, the Microsoft 365 Business plans, Microsoft 365 Apps for business and enterprise, and several standalone plans such as Exchange Online, SharePoint and Teams Enterprise [3]. Education plans A1 to A5 are eligible too [3].

Copilot Business is an add-on for organizations with up to 300 users on eligible Microsoft 365 Business licenses. It gives the same Copilot capabilities, needs an annual commitment and supports up to 300 licensed users per tenant [3].

Microsoft's US price page lists these prices as of December 2026 [10]:

| Offer | US price per user per month | Conditions |
|---|---|---|
| Microsoft 365 Copilot | $30.00 paid yearly, or $31.50 paid monthly | Annual commitment; a qualifying Microsoft 365 plan is required |
| Microsoft 365 Copilot Business | $18.00 paid yearly, or $18.90 paid monthly (list price $21.00) | Up to 300 users; eligible Business plan; discount from July 1 to December 31, 2026, first year only; not on trial subscriptions |
| Microsoft 365 Copilot Chat | Included at no additional cost | For Microsoft Entra users with an eligible Microsoft 365 subscription; agent use is metered and needs an Azure subscription |

The page also lists a one-month free trial of Copilot Business that needs a credit card and converts to a paid subscription unless you cancel [10]. Prices differ by country; check the Product Terms before you buy [3].

**Note for 2027:** the Copilot Business discount ends on December 31, 2026 [10]. Budget with the list price unless Microsoft announces a new offer.

## Settings that change what your Copilot can do

The third video of this unit walks through settings that admins often miss. Two people with the same license can get different answers because of them. Admins should decide them on purpose.

| Setting | Who controls it | What it changes (as of December 2026) |
|---|---|---|
| Allow web search in Copilot | Admin, in the Cloud Policy service | If not configured, web search is on in commercial tenants unless the "optional connected experiences" policy is disabled. In GCC and DoD it is off by default [5] |
| Web search toggle | User, when web search is allowed | Settings > Personalization > Advanced > Web search turns web grounding off for your own chats [5] |
| Frontier | Admin, in the Microsoft 365 admin center | Gives early access to preview features. Copilot-related Frontier features only show for users with a Copilot license [6] |
| Data loss prevention for Copilot | Admin, in Microsoft Purview | Can stop Copilot, Copilot Chat and Cowork from using labeled files and emails, and can block prompts that contain sensitive information types [7] |
| License assignment | Admin | Decides who has Premium |

### Web search: what leaves your tenant

When web search is allowed, Copilot does not send your whole prompt to Bing. It sends a generated query of "a few words informed by the user's prompt". Microsoft says the query does not include entire files, emails or uploaded files, and that identifying information such as user name, domain or tenant ID is removed [5]. Microsoft also notes that the client IP address is sent so Bing can localize results [5].

The video calls this a "hidden switch", which is fair: it sits in the Cloud Policy service, not on the Copilot settings page [5]. Make a documented choice instead of keeping the default by accident.

### Frontier: preview features with different terms

Admins turn on Frontier in the Microsoft 365 admin center. With the new release preferences experience (rolling out since mid-November 2026), the path is **Settings > Org settings > Organization profile > Release preferences > Turn on Frontier**. The older path is **Copilot > Settings > View all**, then search for "Frontier" [6]. Admins can choose all users or specific users and groups [6].

Before you turn it on, read the terms. Microsoft says Frontier experiences "may be modified, suspended, or discontinued", may not be covered by standard support or service level agreements, are not covered by HIPAA Business Associate Agreements, and do not comply with ISO 27001, 27002 or 27018 [6]. That matters in unit 2, because Code and Autopilot are Frontier features as of December 2026 [13].

### Data loss prevention: the safety net

The Microsoft 365 Copilot policy location in Purview data loss prevention covers Microsoft 365 Copilot, Copilot Chat and Cowork [7]. It can do two things:

- Keep Copilot from using files and emails with certain sensitivity labels when it builds a response [7].
- Block a response when a prompt contains sensitive information types such as credit card or passport numbers. As of December 2026 this part is in preview and rolling out [7].

For users this explains a common surprise: a file appears in the citations, but Copilot says nothing about its content. That is the policy working, not a bug [7].

### License assignment: by use, not by rank

The video warns against handing out licenses by hierarchy. That is good advice, not a Microsoft rule. Assign Premium to people who search, summarize and draft across mail, meetings and files every week, then move licenses to where they are used.

### Which model answers you?

The second video of this unit shows GPT-5, which Microsoft announced for Microsoft 365 Copilot on August 7, 2025 [12]. The workflows still work, but the model name is no longer the point. As of December 2026 the default "Auto" setting "weighs accuracy, speed and cost on each request to route to the model best suited for the job" [11]. A newer model does not replace a clear prompt; unit 3 covers [Copilot prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/).

## Worked example 1: the sales assistant who "lost" Copilot

**Situation.** Lena works in sales support. Last month Copilot in Outlook summarized customer threads for her. Today it asks her to paste the thread.

**Check.**

1. Lena opens microsoft365.com and scrolls down. The label under her name reads "Copilot Chat (Basic)".
2. In the Copilot app she sees the Work label and the green shield, so she is in the right account.
3. She asks about her own mailbox. Copilot asks her to provide the content.

**Cause.** Her team was in a pilot. The pilot licenses were moved to the finance team at the end of the quarter. Nothing broke. Her license experience changed.

**What she does now.** Lena opens the thread in Outlook and asks Copilot Chat to summarize it, or pastes the relevant part. She counts how often she needs cross-mailbox answers and sends that number to her manager. Real numbers are easier to approve than "I liked it".

**Lesson.** When Copilot "gets worse" overnight, check the license label before you blame the model.

## Worked example 2: an admin prepares a 25-seat pilot

**Situation.** Omar is the Microsoft 365 admin of a company with 180 users on Microsoft 365 Business Premium. Management wants to test Copilot with 25 people.

**Decisions.**

1. **Offer.** With fewer than 300 users on a Business plan, Copilot Business fits [3]. At the discounted $18.00 per user per month, 25 seats cost $450 per month, or $5,400 for a year. Because the discount ends on December 31, 2026 and covers the first year only, Omar also budgets the $21.00 list price [10].
2. **Who gets seats.** Omar picks people by workload: account managers, the bid team, finance analysts, HR generalists and two team leads, not "the whole leadership team".
3. **Web search.** He sets "Allow web search in Copilot" in the Cloud Policy service on purpose and writes down why [5].
4. **Frontier.** He leaves Frontier off for the pilot, because preview features may change and carry different terms [6].
5. **DLP.** He creates a Purview policy for the Microsoft 365 Copilot location so Copilot does not use files labeled "Highly confidential" [7].
6. **Everyone else.** The other 155 users keep Copilot Chat (Basic) and get a one-page note: what it can do, the green shield check, and no work content in personal accounts.

**Lesson.** People who know what their version can do stop filing tickets about what it cannot do.

## Common mistakes

1. **Assuming Copilot is included in E3, E5 or Business plans.** These are eligible base plans. The full Microsoft 365 Copilot experience is an add-on, except in Microsoft 365 E7 [3].
2. **Testing Copilot with a personal account.** Without the Work label and green shield, enterprise data protection does not apply [1].
3. **Comparing answers without comparing licenses.** A colleague with Premium will get answers grounded in mail and files that you cannot get with a Basic experience [1].
4. **Blaming the license for a permissions problem.** Premium only shows what you can already open [4].
5. **Leaving web search on or off by accident.** The default depends on another policy and on your cloud [5]. Decide it.
6. **Turning on Frontier for everyone without reading the terms.** Preview features can be changed or removed and carry different compliance commitments [6].
7. **Expecting Cowork with a Premium license alone.** Cowork, Code and Autopilot also need usage-based billing [1][13].

## Limits and licensing notes as of December 2026

- **Fair use limits** apply in every license experience, without published numbers [1][9]. **Prices** above are US prices [10].
- **Government clouds** have different defaults, for example web search is off by default in GCC and DoD [5].
- **Education:** Copilot Chat is available for students aged 13 and older, and the academic offer covers faculty, staff and students aged 13 and older [3].
- **Usage-based experiences** need credit limits set by your organization. If you see "Request access" in the Copilot app, you can ask your organization. If you see "Learn more", the experiences are not turned on in your organization [13].
- **Microsoft changes names and layouts often.** The Home view is still rolling out [8]. Re-check the label steps if your screen looks different.

**Unit 1 checklist**

- [ ] I know my label: Copilot Chat (Basic), M365 Copilot (Basic) or M365 Copilot (Premium)
- [ ] I confirmed it with the mailbox test
- [ ] I see the Work label and green shield before I paste work content
- [ ] I know whether web search is on in my tenant
- [ ] I know who to ask for a license and what I would use it for

## FAQ

### How do I know which Copilot license I have?

Sign in at microsoft365.com with your work account, scroll to the bottom of the home page and read the label under your name. It shows Copilot Chat (Basic), M365 Copilot (Basic) or M365 Copilot (Premium) [8]. You can confirm it by asking Copilot about your own recent mail. Only Premium answers that with citations without your help [1].

### Is Copilot free in Outlook and Word?

Copilot Chat is included at no additional cost for Microsoft Entra users with an eligible Microsoft 365 subscription, and you can open it in Outlook and Teams [2][10]. Copilot inside Word, Excel, PowerPoint and OneNote is not part of Copilot Chat (Basic). M365 Copilot (Basic) has it with limits, and Premium has the full experience [1][8].

### What is the difference between Copilot Chat and Microsoft 365 Copilot?

Copilot Chat mainly uses web data and only sees your work content when you provide it. Microsoft 365 Copilot (Premium) adds automatic grounding in your mail, files, chats and meetings through Microsoft Graph and Work IQ, plus the full Copilot experience in the Office apps and advanced admin controls [1][2].

### How much does Microsoft 365 Copilot cost?

As of December 2026 Microsoft's US price page lists $30.00 per user per month paid yearly, or $31.50 paid monthly, with an annual commitment. Copilot Business for up to 300 users is $18.00 paid yearly until December 31, 2026, then list price $21.00 [10]. Prices vary by country.

### Is Microsoft 365 Copilot included in E3 or E5?

No. Microsoft 365 E3 and E5 are eligible base plans for the add-on. Microsoft 365 E7 includes Microsoft Copilot [3]. E3 and E5 users get Copilot Chat at no extra cost [10].

### Does Copilot use my data to train the AI?

For work and school accounts, Microsoft states that prompts, responses and data accessed through Microsoft Graph are not used to train foundation models, including those used by Copilot [4].

### Why does my colleague get better Copilot answers than I do?

Usually because of a different license experience, different permissions or better source files. Premium reaches work data automatically, and every version only shows content the user can open [1][4]. Compare labels first.

### Can I see Cowork or Autopilot with my license?

Not with a license alone. Cowork, Code and Autopilot need the add-on license plus usage-based billing and credit limits set by your organization [1][13]. Code and Autopilot are also Frontier preview features as of December 2026 [13]. Unit 2 explains these layers.

## Conclusion and next steps

The answer to "which Copilot do I have?" takes two minutes: read the label, run the mailbox test, check the green shield. Copilot Chat is a capable assistant for text you bring to it. Premium can search your work on its own, within your permissions. Settings for web search, Frontier and data loss prevention then shape both.

**Next steps**

- [ ] Run the label check and the four tests from this article
- [ ] If you are an admin, write down your decisions on web search, Frontier and DLP for Copilot
- [ ] Watch the three videos of unit 1 on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/) with the corrections from this article in mind
- [ ] Continue with unit 2, [Copilot, Cowork and Autopilot](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-autopilot-explained/), to see which AI layer does which part of the work
- [ ] If you are building the business case, read unit 19, [Is Microsoft Copilot worth it?](https://www.m365.fm/learn/course/copilot-productivity-professional/is-microsoft-copilot-worth-it/), and unit 17 on [Copilot privacy and memory](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-privacy-and-memory/)

**Further reading on m365.fm:** [Is Copilot free in Outlook and Word?](https://www.m365.fm/community/u/mirko-p/blog/is-copilot-free-in-outlook-and-word-copilot-chat-vs-microsoft-365-copilot/) · [Microsoft 365 Copilot license types explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-license-types-and-requirements/) · [Microsoft Copilot vs Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-vs-microsoft-365-copilot-difference/) · Glossary: [Microsoft 365 Copilot](https://www.m365.fm/entity/copilot/), [Copilot Chat](https://www.m365.fm/entity/copilot-chat/), [Work IQ](https://www.m365.fm/entity/work-iq/), [Enterprise data protection](https://www.m365.fm/entity/enterprise-data-protection/), [Copilot web search](https://www.m365.fm/entity/copilot-web-search/), [Frontier program](https://www.m365.fm/entity/frontier-program/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened on December 4, 2026 and marked (S). "Last updated" dates are the ones shown on the pages at that time.

1. Microsoft Copilot overview (license comparison; last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
2. Which Copilot is right for your organization (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/which-copilot-for-your-organization (S)
3. License options for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-license-options (S)
4. Data, privacy, and security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
5. Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/manage-public-web-access (S)
6. Get started with the Microsoft Copilot Frontier program (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier (S)
7. Learn about the Microsoft 365 Copilot policy location (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
8. What Copilot license do I have. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/what-copilot-license-do-i-have (S)
9. Limits for features in Copilot Chat (page metadata updated November 18, 2026). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/limits-for-features-copilot-chat (S)
10. Microsoft 365 Copilot Chat (US price page with Microsoft 365 Copilot and Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)
11. Spataro, J.: Introducing the new Copilot with Home, Code and Autopilot (September 25, 2026). Official Microsoft Blog. https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/ (S)
12. Available today: GPT-5 in Microsoft 365 Copilot (August 7, 2025). Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoft365copilotblog/available-today-gpt-5-in-microsoft-365-copilot/4441282 (S)
13. Understand usage-based billing for AI at work. Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/understand-usage-based-billing-ai-at-work (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- Written from the unit 1 section of `grossartikel/how-to-use-microsoft-365-copilot.md`; all cited facts re-opened on December 4, 2026. New since the big article: Microsoft's official label check [8], the "Which Copilot" page [2] for Security Copilot, GitHub Copilot and Copilot Studio, the Purview DLP location [7], the fair use page [9].
- Videos: rXjldOuFVYc ("Copilot is now free"; also claims click habits become training data, contradicted by [4]), w62cgI0EY3U (GPT-5; now Auto routing [11]), 1YghO6lJGQY (admin settings; its Edge and Loop DLP claims were not verified and are not repeated).
- Our recommendations without a Microsoft source: the four behavior tests, license assignment by workload, both worked examples (fictional people).
- Not verified: how long a new license takes to appear in all apps (worded without a number). Microsoft does not state which base plans get M365 Copilot (Basic) rather than Copilot Chat (Basic); the article does not claim it.
- Volatile, recheck monthly: prices and the Business discount end date [10] (update on January 1, 2027), label names and Home rollout [8], DLP preview status [7], Frontier terms and paths [6].
- Word count H1 to end of conclusion (`wc -w`, excluding the "Further reading" line): 4543

### Round A: fact check 2026-12-04

- Re-opened [1], [2], [3], [5], [6], [7], [8], [10], [11], [13]. Confirmed: label names and steps (link goes to microsoft365.com) and Home rollout note [8]; license table, fair use, EDP cues, Auto routing [1][11]; E7 and eligible plans, Copilot Business 300 users, education age 13 [3]; web search defaults, Bing query, IP [5]; Frontier paths, targeting, terms, license note [6]; DLP location covers Copilot, Copilot Chat and Cowork, SIT blocking in preview [7]; US prices $30.00/$31.50, Business $18.00/$18.90, list $21.00, discount July 1 to December 31, 2026, first year only, trial terms, Azure for agents [10].
- Fixed: M365 Copilot (Basic) label wording ("Copilot Chat ... with limits", per [8]); "Code and Autopilot are Frontier" now cites [13] instead of [6] ([6] does not name them); new Frontier path marked as rolling out since mid-November 2026 [6]; added [3] to the license table intro (E7 and add-on come from [3]); "spending policy" wording aligned with [13] ("credit limits").
- Trimmed for length (names paragraph, fair use, free section, settings intros, model section, worked examples, limits list, conclusion); no facts removed.
- Word count H1 to end of conclusion (`wc -w`, including the "Further reading" line): 4323.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer (label check plus mailbox fallback); keyword in H1, intro and H2s; meta title 47 and description 151 characters; FAQ 8 questions; course page linked 3 times; next-unit link (unit 2) present, no previous unit (unit 1).
- Expert read: no wrong or misleading claims found; Round A corrections kept. Only the "Actual" word count was updated.
- Word count H1 to end of conclusion: 4323.
