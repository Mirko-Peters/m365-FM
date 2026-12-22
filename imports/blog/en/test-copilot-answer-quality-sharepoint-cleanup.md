---
title: "Test Copilot Answer Quality Before and After SharePoint Cleanup"
summary: "Test Copilot answer quality with a fixed prompt set, run before and after SharePoint cleanup, and score citations, consistency and access gaps to prove it."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [copilot, copilot-grounding, sharepoint, sharepoint-governance, sharepoint-advanced-management]
video: wLz028kf3Ys
video_title: "Why AI Cannot Fix Your SharePoint Sprawl and How Governance, IA, and Labels Make Copilot Trustworthy"
video_date: 2026-10-21
keypoints:
  - "Microsoft 365 Copilot only surfaces organizational data to which the individual user has at least view permissions."
  - "Copilot responses include citations to the information used to ground them, which makes the sources of an answer measurable."
  - "Microsoft states that generative AI responses aren't guaranteed to be 100% factual, so users must review output before sharing it."
  - "Restricted Content Discovery hides a site from organization-wide search and Copilot responses without changing its permissions."
  - "Microsoft warns that excessive use of Restricted Content Discovery can reduce the completeness and relevance of Copilot responses."
  - "A repeatable Copilot test uses the same prompts, the same test accounts and the same scoring before and after a SharePoint cleanup."
faq:
  - q: "How many prompts do I need for a useful Copilot test set?"
    a: "Twenty to thirty prompts are enough for a first baseline if each one has a known correct source. Pick questions people actually ask, such as policies, processes and current figures. A small set you run every month beats a large set you run once."
  - q: "Can I automate Copilot answer testing?"
    a: "For Copilot agents, such as declarative agents, Microsoft offers the Agent Evaluations CLI, which scores responses with evaluators such as Relevance, Groundedness and Citations. For everyday Microsoft 365 Copilot Chat prompts, most teams run the set manually with test accounts and track results in a list."
  - q: "Why do two users get different Copilot answers to the same prompt?"
    a: "Copilot grounds each answer only on content the asking user can view. If one user has access to a newer policy and the other doesn't, they get different sources and therefore different answers. An access mismatch check reveals that gap."
  - q: "Should I test with an admin account?"
    a: "No. Admin and owner accounts often see more content than typical employees, so their results look better than reality. Use licensed test accounts that mirror real roles, such as a new hire, a manager and a frontline user."
  - q: "Does archiving old sites change Copilot answers?"
    a: "Yes. Microsoft states that users can't access an archived site until it is reactivated, and that Copilot isn't trained on archived content. Archiving stale sites removes them as sources, which usually means fewer outdated citations in the next run."
---

To test Copilot answer quality, run a fixed set of real business prompts with test accounts before a SharePoint cleanup, record which files each answer cites, and repeat the identical run afterward. Score citation precision, answer consistency and access mismatches. If the numbers improve, the cleanup worked. If they don't, the content is still the problem.

Most Copilot readiness projects stop at "we fixed permissions." Few check whether answers got better. Here's how to prove it.

## Why test Copilot answer quality at all?

Copilot reflects your SharePoint content as it is, so a before-and-after test shows whether governance work changed what Copilot cites.

Microsoft 365 Copilot only surfaces organizational data to which the user has at least view permissions, and its answers include citations to the information used for grounding. Microsoft also states that generative AI responses "aren't guaranteed to be 100% factual." A wrong answer usually has one of three causes: the user sees a stale copy, the current source is hidden from them, or there are too many near-identical files.

A better prompt fixes none of that; SharePoint does. For why stale files dominate answers, see [Copilot Outdated Information: Why It Happens and How to Fix It](https://www.m365.fm/community/u/mirko-p/blog/copilot-outdated-information-fix/).

## How do you build a Copilot test prompt set?

Write 20 to 30 questions employees really ask, and note the one authoritative source for each.

Good test prompts have one correct answer in SharePoint:

- "What is our current travel expense limit for hotels?"
- "Summarize the incident response process for vendors."
- "What is the escalation path for a failed customer return?"

For each prompt, record the expected source: site, library, file name and version date. That list is your answer key. Without it, you're judging tone, not accuracy.

Pick test accounts that match real roles: a new hire, a member of the owning department and someone from another department. Skip admin and site owner accounts. They see more than a typical user, so results look better than they are.

## Which metrics show whether Copilot answers improved?

Three core metrics are enough: citation precision, answer consistency and access mismatch, each pointing to a different SharePoint problem. A fourth signal, the no-citation rate, flags prompts where Copilot can't reach any relevant source.

| Metric | How to measure it | What a bad score usually means | Typical fix |
|---|---|---|---|
| Citation precision | Share of cited files that are the current, authoritative source | Duplicates, old versions and "final_v7" copies | Remove duplicates, archive stale sites, trim versions |
| Answer consistency | Run each prompt three times; count runs with the same core facts | Several competing sources for one topic | Give each topic one home in a hub, retire clones |
| Access mismatch | Compare the expected source with what the test user can open | Current content locked away, stale copy open to all | Fix permissions or move the current source |
| No-citation rate | Share of answers with no citation at all | Nothing relevant is reachable for that user | Check permissions and Restricted Content Discovery |

**Citation precision** is the share of cited files that match your answer key. Three citations with one current file give you 33%.

**Answer consistency** matters because a shifting source mix produces shifting answers. My rule of thumb: if the core facts differ between runs, the topic has too many candidate sources.

**Access mismatch** is the classic failure: the current policy sits on a locked site while a 2021 PDF is open to everyone. Copilot can only cite what the user can view, so it confidently cites the old file.

## How do you run the before-and-after test?

Freeze the variables. Same prompts, same accounts, same scoring, same week of the month.

1. **Baseline.** Run every prompt three times per test account. Record cited files, their dates and whether they match the answer key.
2. **Clean up.** Start with the sites behind your worst results, prioritized by exposure and neglect as described in [Which SharePoint sites to clean up first before a Copilot rollout](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-cleanup-before-copilot-rollout/).
3. **Wait for processing.** Changes don't show up instantly. Microsoft notes that a Restricted Content Discovery change on a site with more than 500,000 items can take more than a week to process.
4. **Rerun.** Repeat the identical run and compare metric by metric, prompt by prompt.

Keep the results in a SharePoint list with one row per prompt, account and run, so you have a trend to show management.

## What should you change when results stay poor?

Change the content, not the prompt. Each failed prompt points to a specific site, file or permission.

- **Stale file cited:** delete the file, or archive the whole site if it's no longer needed. Microsoft states that users can't access an archived site until it is reactivated, and that Copilot isn't trained on archived content.
- **Current file not cited:** check whether the test user can open it. If not, decide whether they should.
- **Many near-duplicates cited:** consolidate into one page or document in the right hub (see [SharePoint Information Architecture for Copilot](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-information-architecture-for-copilot/)).
- **No citations at all:** check whether the site has Restricted Content Discovery turned on.

Restricted Content Discovery is useful but easy to overuse. It hides a site from organization-wide search and Copilot responses while leaving permissions unchanged. It's available to organizations licensed for Copilot that have SharePoint Advanced Management. Microsoft explicitly warns that excessive use "can reduce the amount of content available" to Copilot and affect "the completeness and relevance" of responses. More on that trade-off in the [Restricted Content Discovery guide](https://www.m365.fm/community/u/mirko-p/blog/restricted-content-discovery-sharepoint-guide/).

My recommendation: if a prompt gets worse after you enable it, the current source probably lives on that site. Move it to a site the right audience can discover.

## Can Microsoft tools score Copilot answers for you?

Only partly: automated scoring exists for agents, not for everyday Copilot Chat answers. Microsoft's Agent Evaluations CLI tests Copilot agents with JSON datasets, inline prompts or interactive input and scores responses with evaluators such as Relevance, Coherence, Groundedness and Citations. Cloud evaluation needs a Microsoft Foundry project endpoint. For deployed declarative agents, Microsoft recommends starting with Work IQ Dev Tools (preview), which wraps the CLI.

For everyday Microsoft 365 Copilot Chat questions, there's no built-in scorecard for "did the answer cite the right file." The manual test fills that gap, in line with Microsoft's guidance for users: verify facts, figures, names, dates and references, and compare the output to the source material.

## How often should you rerun the test?

Rerun the test monthly during a rollout, then quarterly. Content drifts back as new sites, copies and sharing links pile up.

Tie the test to your governance cadence: run it after each larger cleanup, after site lifecycle actions and before you widen Copilot to a new department. If citation precision drops, check what changed in the sites behind those prompts. The test won't fix sprawl, but it shows where sprawl hurts answers right now.

## Sources

- [Data, Privacy, and Security for Microsoft 365 Copilot](https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [Microsoft 365 Copilot best practices with SharePoint](https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices)
- [Restrict discovery of SharePoint sites and content](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery)
- [Microsoft 365 Copilot Agent Evaluations CLI overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/evaluations-cli-overview)
- [Evaluate Copilot output for clarity, accuracy, tone, and context](https://support.microsoft.com/en-us/topic/36dcc853-61be-4913-b012-2d0a7717e2fd)
