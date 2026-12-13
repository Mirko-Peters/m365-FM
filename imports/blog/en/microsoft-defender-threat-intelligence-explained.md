---
title: "Microsoft Defender Threat Intelligence: What It Is in 2026"
summary: "Microsoft Defender Threat Intelligence now lives in the Defender portal. Where to find it, how to read its signals and what is included at no extra cost."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [microsoft-defender-threat-intelligence, threat-intelligence, threat-actor, microsoft-sentinel, threat-analytics, defender]
video: _3P2SKFdDSo
video_title: "Microsoft Defender Threat Intelligence: Who Is Attacking You?"
video_date: 2026-12-05
keypoints:
  - "Microsoft retired the standalone Microsoft Defender Threat Intelligence product and portal on August 1, 2026. The capability now lives in the Microsoft Defender portal."
  - "Threat intelligence in the Defender portal has two main pages: Overview for the threats most relevant to you, and Intel explorer for search and investigation."
  - "The Threat Intelligence Insights tab (preview) shows reputation and threat reports for all four entity types, infrastructure relationships for IPs and domains, and sandbox results for URLs and files."
  - "Reputation scores run from 0 to 100: 75-100 malicious, 50-74 suspicious, 25-49 neutral, 0-24 unknown."
  - "Microsoft names threat actors after weather: Typhoon for China, Blizzard for Russia, Sandstorm for Iran, Sleet for North Korea, Storm-#### for groups in development."
  - "Defender XDR customers get entity enrichments with public Microsoft threat intelligence at no extra cost; Microsoft IOCs in Sentinel need the premium connector."
faq:
  - q: "Can I still open ti.defender.microsoft.com?"
    a: "No. Microsoft retired the standalone Microsoft Defender Threat Intelligence product on August 1, 2026. Use Threat intelligence in the Microsoft Defender portal instead."
  - q: "Where did the Relationships tab go?"
    a: "Relationship information moved from the separate Relationships tab into the entity details. When you open an IP address or domain, the related infrastructure now appears directly on that entity's page."
  - q: "What happened to the old types like Actor, Technique and Activity?"
    a: "Microsoft maps the previous Threat Analytics types to new threat intelligence types. Technique became Attack patterns, Actor became Threat actor, Activity became Campaign, and OSINT and Core threat became Report. Tools, vulnerabilities, indicators and identities keep their names."
  - q: "Is a reputation score of 80 enough to block a domain?"
    a: "It is a strong signal: scores from 75 to 100 mean confirmed links to known malicious infrastructure on Microsoft's blocklist. Microsoft still advises judging the combination of indicators rather than one value, so check the attributed reports and related infrastructure before you block in production."
---

Microsoft Defender Threat Intelligence is Microsoft's threat intelligence capability that explains who is behind an alert, what infrastructure they use and how relevant a threat is to your organization. Since August 1, 2026, it no longer has its own portal. It lives as **Threat intelligence** inside the Microsoft Defender portal, next to incidents and Microsoft Sentinel.

This guide covers where it sits now, how to read its two most useful signals, and what costs extra.

## What is Microsoft Defender Threat Intelligence today?

Microsoft Defender Threat Intelligence is now the Threat intelligence area of the Defender portal. Microsoft describes it as bringing together Microsoft threat research, threat intelligence from your organization and security context from across Microsoft Defender.

**Threat intelligence** is evidence-based context about attackers: who they are, how they operate and which infrastructure they use. An alert says something happened. Threat intelligence helps you decide what it means and what to do next.

The experience has two primary pages:

- **Overview** shows the latest threats, high-impact threats, threats with the highest exposure in your environment, threat articles and an executive summary from the Threat Intelligence Briefing Agent.
- **Intel explorer** is keyword search across campaigns, indicators, attack patterns, identities, threat actors, tools, vulnerabilities and reports, with filters for targeted industry, targeted geography and source.

| Question | Short answer |
|---|---|
| Where is it? | Threat intelligence in the Microsoft Defender portal (standalone product retired August 1, 2026) |
| Main pages | Overview and Intel explorer |
| Key signals | Reputation score (0-100), attributed threat reports, sandbox results, infrastructure relationships |
| Actor names | Weather-based families such as Typhoon, Blizzard, Sandstorm and Sleet |
| Cost | Entity enrichments with public Microsoft threat intelligence at no extra cost for Defender XDR customers; Microsoft IOCs and Microsoft-enriched OSINT in Sentinel need the premium connector |

See the entity page for [Microsoft Defender Threat Intelligence](https://www.m365.fm/entity/microsoft-defender-threat-intelligence/) for related topics.

## What changed when the standalone portal was retired?

Several names changed, and threat analytics reports are now available directly in Intel explorer.

| Previous name (Threat Analytics type) | Now in Threat intelligence |
|---|---|
| Technique | Attack patterns |
| Actor | Threat actor |
| Activity | Campaign |
| Tool | Tool |
| Vulnerability | Vulnerability |
| OSINT, Core threat | Report |
| Indicators, Identities | Unchanged |

The separate **Relationships** tab is gone. Relationships now appear directly in the entity details. Update runbooks and analyst training first, because older screenshots and click paths no longer match the portal.

## How do you use Microsoft Defender Threat Intelligence in an investigation?

Start from the incident, not from the intelligence page. Open the incident, select an entity such as an IP address, domain, URL or file, and read its **Threat Intelligence Insights** tab (in preview). What you see depends on the entity type:

| Entity | Reputation | Attributed threat reports | Infrastructure relationships | Sandbox analysis |
|---|---|---|---|---|
| IP address | Yes | Yes | Yes (DNS, WHOIS, host pairs, subdomains) | No |
| Domain | Yes | Yes | Yes (DNS, WHOIS, host pairs, subdomains) | No |
| URL | Yes | Yes | No | Yes |
| File | Yes | Yes | No | Yes |

IP addresses and domains also show services, TLS/SSL certificates, components, trackers and cookies. All Defender XDR customers get these enrichments with publicly available Microsoft threat intelligence at no extra cost.

The practical consequence: pivot on IP addresses and domains, detonate URLs and files. One suspicious domain links to related infrastructure, and that infrastructure links to an actor or campaign you can then look up in Intel explorer. Attackers reuse servers, registrars and certificates, so a single clue often reveals more of the same operation.

My rule of thumb: never act on one indicator alone. An IP address can be shared or recycled, and a file hash changes when a single byte changes. Act when several indicators point to the same actor or campaign. If one noisy rule keeps firing, see [how to reduce false positive alert storms in Defender XDR and Sentinel](https://www.m365.fm/community/u/mirko-p/blog/reduce-false-positive-alert-storms-defender-xdr-sentinel/).

## How does Microsoft's reputation score work?

The reputation score rates an entity from 0 to 100 using machine learning rules. Each rule has High, Medium or Low severity and looks at factors such as the top-level domain, hosting provider, name server, registrar and TLS certificate characteristics.

| Score | Category | Meaning (per Microsoft) |
|---|---|---|
| 75-100 | Malicious | Confirmed links to known malicious infrastructure on Microsoft's blocklist |
| 50-74 | Suspicious | Matches three or more machine learning rules |
| 25-49 | Neutral | Matches at least two rules |
| 0-24 | Unknown | One or zero rule matches |

"Unknown" does not mean safe, only that evidence is thin. A domain registered yesterday for phishing will often land there. Microsoft advises looking at the combination of indicators rather than one score.

## How does Microsoft name threat actors?

Microsoft names [threat actors](https://www.m365.fm/entity/threat-actor/) after weather. The family name tells you the origin or motivation, and the adjective identifies the group.

- **Nation-state actors:** Typhoon (China), Blizzard (Russia), Sandstorm (Iran), Sleet (North Korea)
- **Financially motivated actors:** Tempest
- **Private sector offensive actors:** Tsunami
- **Influence operations:** Flood
- **Groups in development:** Storm plus a four-digit number, such as Storm-0249

A Storm label means Microsoft is not yet confident about who is behind the activity. Microsoft also lists other vendors' names, so Forest Blizzard maps to APT28 or Fancy Bear.

## Is Microsoft Defender Threat Intelligence free?

Partly. There is no standalone product anymore, so you need Microsoft Defender XDR or Microsoft Sentinel. Defender XDR customers get entity enrichments with publicly available Microsoft threat intelligence at no extra cost. Two things still cost money: Sentinel bills threat intelligence ingestion at standard log ingestion rates, and Microsoft IOCs and Microsoft-enriched OSINT need the premium version of the Defender Threat Intelligence data connector.

| Data | Free | Premium |
|---|---|---|
| Public IOCs | Yes | Yes |
| Open-source intelligence (OSINT) | Yes | Yes |
| Microsoft IOCs | No | Yes |
| Microsoft-enriched OSINT | No | Yes |

A free Defender Threat Intelligence threat analytics rule gives a sample of the premium data, but it only ingests indicators that match the rule.

My recommendation: start with the included data and the analytics rule. Consider premium only once your team regularly pivots on Microsoft IOCs and finds the free data too thin. If you also use Security Copilot, [Microsoft Security Copilot explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-security-copilot-what-it-is-how-it-works/) shows how it summarizes the same intelligence.

## Sources

- [Threat intelligence in the Microsoft Defender portal (Microsoft Learn)](https://learn.microsoft.com/defender-xdr/defender-threat-intelligence)
- [Transition to the new Threat intelligence experience (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/threat-intelligence-transition)
- [Intel explorer (Microsoft Learn)](https://learn.microsoft.com/defender-xdr/threat-intelligence-explorer)
- [View threat intelligence in entity pages (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/entity-page-threat-intelligence)
- [Reputation scoring (Microsoft Learn)](https://learn.microsoft.com/en-us/defender/threat-intelligence/reputation-scoring)
- [How Microsoft names threat actors (Microsoft Learn)](https://learn.microsoft.com/en-us/unified-secops/microsoft-threat-actor-naming)
- [Threat intelligence in Microsoft Sentinel (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/understand-threat-intelligence)
- [MDTI is converging into Microsoft Sentinel and Defender XDR (Microsoft Tech Community)](https://techcommunity.microsoft.com/t5/microsoft-defender-threat/mdti-is-converging-into-microsoft-sentinel-and-defender-xdr/ba-p/4427991)
