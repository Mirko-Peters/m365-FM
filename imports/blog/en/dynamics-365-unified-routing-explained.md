---
title: "Dynamics 365 Unified Routing Explained for Beginners"
summary: "Dynamics 365 unified routing classifies each case, chat or call and assigns it to the best-suited agent by skills, presence and capacity. Here is how it works."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [unified-routing, dynamics-365-customer-service, dynamics-365-contact-center, dynamics-365-queue, copilot-service-workspace]
video: asYqkD0ncvw
video_title: "Dynamics 365 Unified Routing: A Complete Beginner's Guide"
video_date: 2026-12-10
keypoints:
  - "Unified routing is the routing and assignment engine of Dynamics 365 Customer Service and Dynamics 365 Contact Center."
  - "Every work item goes through two stages: classification adds skills and priority, then assignment picks a queue member by skills, presence and capacity."
  - "A workstream is the container for one kind of work (messaging, record or voice), and its push or pick distribution mode can't be edited later."
  - "Work goes to the workstream's fallback queue when routing hits an error or no route-to-queue rule matches, and the fallback queue's overflow settings are then ignored."
  - "Basic routing works for cases only. To route any other record type, Microsoft says you need unified routing."
  - "Agents receive work from unified routing only in the Copilot Service workspace app; Unified Service Desk isn't supported."
faq:
  - q: "Do I need machine learning to use unified routing?"
    a: "No. Rules alone are enough for most teams with clear case categories. The optional intelligent skill finder predicts required skills from text and depends on an AI Builder category classification model, so AI Builder has to be available in your region and support your languages."
  - q: "What happens if an agent ignores or declines a work item?"
    a: "The agent is removed from priority for that item, and unified routing offers it to other eligible agents. Microsoft Learn lists a default limit of three declines, configurable from one to five. If the agent is the only eligible person, the same conversation is offered up to that limit."
  - q: "Can I keep my existing queues when I switch to unified routing?"
    a: "Yes. Microsoft states that existing queues are migrated to unified routing automatically. Review them afterward anyway, because a queue built for basic routing rarely has the skill and capacity design unified routing expects."
  - q: "Should I use capacity profiles or unit-based capacity?"
    a: "Pick one. Microsoft recommends configuring either capacity profiles or capacity units in an organization, not both. Profiles are the more flexible option because you can limit work per type and reset capacity immediately or at the end of the day."
  - q: "How quickly do capacity profile changes take effect?"
    a: "Microsoft Learn states that capacity profile configuration updates can take up to 15 minutes to sync. Plan changes outside peak hours and don't judge a new limit by the first few assignments."
---

Dynamics 365 unified routing is the engine that takes every incoming case, email, chat or call, works out what it needs, and assigns it to the best-suited queue and agent. It first classifies the work item with rules or machine learning, then matches it against agents' skills, presence and free capacity. In short: unified routing replaces "whoever opens the shared inbox first" with repeatable, rule-based assignment decisions.

## What is unified routing in Dynamics 365?

Microsoft Learn defines unified routing as a routing and assignment capability that directs an incoming work item to the best-suited queue and service representative by matching the work item's requirements with the representative's capabilities. It applies to Dynamics 365 Customer Service and Dynamics 365 Contact Center.

You configure it in the **Copilot Service admin center**. Agents must use the **Copilot Service workspace** app to receive routed work; Unified Service Desk isn't supported.

The point of the word "unified" is one routing model across channels. A chat, an email case and a voice call use the same concepts (workstreams, queues, skills, capacity) instead of three separate assignment systems.

## How does unified routing work?

Unified routing runs two stages in a fixed order: classification, then assignment.

**Classification** adds information to the work item. Rules (and optionally machine learning models) tag it with attributes such as the skills required, urgency level, customer category or importance level.

**Assignment** prioritizes the work in a queue and assigns it based on the nature of the work, its related records, skills, and the current availability and workload of the agents.

A typical path for an email case:

1. The case arrives and an intake rule places it in the record workstream.
2. Classification rules add priority and required skills.
3. A route-to-queue rule sends it to the queue that owns that work.
4. The queue's prioritization ruleset sorts it against other waiting items.
5. The assignment method picks an eligible agent who has the skills, an allowed presence and enough capacity.

If no route-to-queue rule matches, or routing hits an error, the item goes to the workstream's **fallback queue**. Microsoft notes that in these cases the system ignores the fallback queue's overflow settings.

## What are workstreams, queues, skills and capacity?

Workstreams, queues, skills and capacity, plus agent presence, are the building blocks of unified routing. Each answers a different question:

| Building block | Question it answers | Key facts from Microsoft Learn |
|---|---|---|
| Workstream | How does this type of work enter and move? | Container to enrich, route and assign work; types are messaging, record and voice |
| Queue | Which team owns the work? | Types match the channel (messaging, records, voice); smaller priority number wins |
| Skill | Who is qualified? | Attached to agents and required on work items, for example product plus language |
| Capacity profile | Who has room right now? | Sets a work item limit and a reset frequency (immediate or end of day) |
| Presence | Who can receive work at this moment? | Workstream defines allowed presences for assignment |

A **workstream** is the front door for one kind of work. Messaging workstreams handle live chat, SMS, social and Teams conversations; record workstreams handle cases, emails and activities; voice workstreams handle calls.

A **queue** is a waiting area and a team boundary. A queue alone doesn't pick a person. That is why a technical support queue with ten members still needs skills and capacity to narrow the choice down.

A **skill** describes what an agent can handle. Microsoft's own example: a conversation about Xbox from Spain requires the Xbox product skill and Spanish.

A **capacity profile** defines how much and what type of work an agent can take. Microsoft recommends using either capacity profiles or capacity units in an organization, not both. You can't change a profile's reset frequency later; you have to recreate the profile.

## Push or pick: which assignment mode should you choose?

Push sends work to an eligible agent automatically; pick lets eligible agents choose work themselves. You set this as the work distribution mode on the workstream, and Microsoft states you can't edit it later. Voice supports push only.

The queue's assignment method then decides who gets pushed work:

- **Highest capacity:** the agent with the most available capacity. This is the default for fallback queues.
- **Advanced round robin:** rotates through matching agents; order starts with when users were added to the queue.
- **Least active:** the least active matching agent; the default when you create a voice or messaging queue.
- **Custom:** your own prioritization and assignment rulesets.

My rule of thumb: use push for high-volume chat and standard cases where speed matters, and pick for senior teams that need to review complex cases before accepting them. Decide before you create the workstream, because changing it means a new workstream.

## Unified routing vs. basic routing: which do you need?

Basic routing is enough for a small team that routes only cases into a few queues. Microsoft's FAQ is clear on the limit: basic routing works for cases only, so any other record type needs unified routing.

Move to unified routing when one or more of these is true:

- You serve several channels (email, chat, voice, messaging) with one team.
- Agents differ in languages, products or seniority.
- Agents get overloaded while qualified colleagues sit idle.
- Urgent customers wait behind routine requests.

Existing queues are migrated to unified routing automatically when you switch. For how routing fits into email processing, see [automating email triage in Dynamics 365 Customer Service](https://www.m365.fm/community/u/mirko-p/blog/automate-email-triage-dynamics-365-customer-service/).

## How do you set up unified routing?

Write the service policy in plain language first, then build in dependency order: users, queues, skills, capacity, and only then workstreams and rules.

Microsoft's best-practice page gives this order for bulk user setup: create users, add them to queues, create bookable resources, add skills, assign capacity profiles, assign roles. It also recommends staying at 500 change requests per 15 minutes to avoid throttling and inconsistent user data.

Practical rules that save troubleshooting later:

1. **Classify once, reuse often.** Microsoft recommends setting an attribute (such as VIP or urgent) in a classification rule and reusing it in route-to-queue and prioritization rules, because complex prioritization rules add latency.
2. **Keep queues tied to ownership.** One giant "Support" queue hides very different work.
3. **Own the fallback queue.** My recommendation: give it a named owner who reviews it daily. Items there mean your routing design has a gap.
4. **Remember the last bucket.** Work that matches no prioritization rule lands in the last priority bucket, first in, first out.
5. **Test the unhappy paths.** Try a case when every matching agent is offline, at full capacity, or when a required skill doesn't exist yet.

Agents then work these items in the [Copilot Service workspace](https://www.m365.fm/community/u/mirko-p/blog/copilot-service-workspace-sessions-inbox-vs-hub/). For the concepts behind this article, see the entity pages for [unified routing](https://www.m365.fm/entity/unified-routing/) and [Dynamics 365 queues](https://www.m365.fm/entity/dynamics-365-queue/).

## Sources

- [Overview of unified routing (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/overview-unified-routing)
- [Configure route-to-queue rules for a workstream (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-route-to-queue-rules)
- [Configure workstreams (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-workstreams)
- [Create and manage queues for unified routing (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/queues-omnichannel)
- [Manage overflow of work items in queues (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/manage-overflow)
- [Assignment methods for queues (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/assignment-methods)
- [Create and manage capacity profiles (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/capacity-profiles)
- [Overview of skill-based routing (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/overview-skill-work-distribution)
- [Best practices for unified routing (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/unified-routing-best-practices)
- [FAQ about unified routing (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/unified-routing-faqs)
