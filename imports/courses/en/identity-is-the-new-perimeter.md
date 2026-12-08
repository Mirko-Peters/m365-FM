# SEO metadata

| Field | Value |
|---|---|
| Meta title | Identity Is the New Perimeter: Entra ID and AD Attack Paths (59 characters) |
| Meta description | Why attackers go after identities and Active Directory first, how one stolen login becomes tenant takeover, and the first controls to put in Entra ID. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/identity-is-the-new-perimeter/` |
| Main keyword | identity is the new perimeter |
| Search intent | Informational with a practical follow-up: "Why do people say identity is the new perimeter, what does that mean for my Microsoft 365 and Active Directory setup, and what do I fix first?" Audience: identity, security and Microsoft 365 admins who are starting to own Entra ID |
| Secondary keywords | identity-based attacks, Active Directory attack paths, hybrid identity security, Entra Connect Tier 0, control plane, Zero Trust identity, password attacks, phishing-resistant MFA, single identity trap, ransomware Microsoft 365 |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,554 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "identity is the new perimeter Microsoft Entra". Page one shows Microsoft Security Blog posts (for example "Identity security is the new pressure point for modern cyberattacks", March 2026), Tech Community discussions, and vendor blogs (Veza, Veeam).

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Security Blog, "Identity security is the new pressure point" (March 25, 2026) | current Microsoft framing, lateral movement between fragmented tools | product announcement, no admin steps, no on-premises angle |
| Tech Community discussion "What Microsoft Entra really means for identity and security" | community explanation of Entra's role | opinion level, no sources, no checklist |
| Vendor blogs (Veza, Veeam) | identity risk and recovery views | written to sell a product, little on Active Directory and hybrid sync |

**Gaps this article fills:** Most pages repeat the slogan. Few explain the actual attack chain from one stolen login to tenant takeover, why on-premises Active Directory and the sync bridge still decide cloud security, and why backups fail when the same admin identity controls production and recovery. This article connects those three stories, maps them to Microsoft's enterprise access model, and ends with a checklist and a worked example. MFA methods, Conditional Access, PIM and Defender for Identity each have their own unit in this course and are only introduced here.

---

# Identity Is the New Perimeter: Why Attackers Go After Entra ID and Active Directory First

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** "Identity is the new perimeter" means that the sign-in, not the network edge, now decides who reaches your data. Microsoft's Zero Trust guidance says "network location alone is no longer a sufficient basis for trust" [1]. Attackers know this: Microsoft reports that "more than 97% of identity attacks are password attacks" [2]. In a Microsoft 365 organization the identity perimeter is Microsoft Entra ID plus everything that can change it, including on-premises Active Directory and the sync server that connects them [4][5].

> **Key takeaways**
> - Firewalls still matter, but they do not judge a valid sign-in. Zero Trust asks you to verify explicitly, use least privilege and assume compromise [1].
> - Most identity attacks are password attacks, and phishing-resistant MFA "can stop over 99% of this type of attack" [2].
> - Active Directory is still the crown jewel in hybrid organizations. Microsoft names federation trust and account sync as the two main paths from an on-premises breach into Microsoft 365 [4].
> - Treat the Microsoft Entra Connect server as a Tier 0, or control plane, asset [5][6].
> - Privileged cloud roles belong to cloud-only accounts. No synced account should hold admin rights in Microsoft 365 [4][8].
> - If one identity can delete production data and its backup, your backup is not a recovery plan. Separate the identities.

> **About this unit:** This is unit 1 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains why identity became the perimeter and where attackers start. The next unit covers [Microsoft Entra tenant governance basics](https://www.m365.fm/learn/course/identity-access-professional/microsoft-entra-tenant-governance/): roles, defaults and settings every tenant needs.

## Why identity replaced the network perimeter

For a long time, security followed a castle model. You built a wall (the firewall), dug a moat (the DMZ), and trusted everyone inside. That model assumed that users, devices and data all sat behind one edge. The first video in this unit, "Why Identity is the New Perimeter in Microsoft 365", uses exactly this picture and then takes it apart: cloud apps moved the data out, remote work moved the users out, and personal devices joined the network without asking.

Microsoft's Zero Trust overview says the same in plain terms. Traditional approaches "treated systems or activity inside a trusted perimeter differently from those outside it". Those controls "remain useful, but network location alone is no longer a sufficient basis for trust" [1]. Microsoft's guidance is: "Don't assume that an identity, device, workload, network connection, or other entity should be trusted simply because of its location, ownership, or previous activity" [1].

Zero Trust rests on three principles. Microsoft defines them as follows, updated November 2026 [1]:

| Principle | Microsoft's definition (short) | What it means for identity |
|---|---|---|
| Verify explicitly | Decide access with "identity, device, resource, environmental, behavioral, and risk signals rather than relying on implicit trust" | A correct password is one signal, not a decision |
| Use least privilege access | Limit access "to what is required, for only as long as required" | Few admins, scoped roles, time-bound elevation |
| Assume compromise (formerly "assume breach") | Expect attackers in part of the environment, "limit potential impact and support rapid detection, response, and recovery" | Design so that one stolen account cannot take everything |

Note the name change. Microsoft now calls the third principle "assume compromise" and says it was "previously referred to as assume breach" [1]. Older material, including some videos, still uses the old name. The meaning is the same.

What does the identity perimeter consist of in a Microsoft 365 organization? It is not one product. It is:

- **Microsoft Entra ID**, which authenticates every user, guest, app and agent and issues the tokens that Exchange, SharePoint, Teams and Azure accept.
- **On-premises Active Directory**, if you run hybrid identity, because synced users and their passwords come from there.
- **The sync and federation components** that connect the two: Microsoft Entra Connect or Cloud Sync, and AD FS if you still federate [4].
- **The admin accounts and devices** that can change any of the above.

If any of these four falls, the others usually follow. That is the core message of this unit.

## What the numbers say about identity attacks

Microsoft's Digital Defense Report 2025, summarized by Microsoft on October 16, 2025, gives three figures that matter for this course [2]:

| Finding | Figure | Source |
|---|---|---|
| Share of identity attacks that are password attacks | "more than 97%" | [2] |
| Growth of identity-based attacks in the first half of 2025 | 32% | [2] |
| Effect of phishing-resistant MFA on these attacks | "can stop over 99% of this type of attack even if the attacker has the correct username and password combination" | [2] |
| Share of attacks with known motive driven by extortion or ransomware | at least 52% | [2] |

The same report notes a surge in infostealer malware, which collects credentials and session tokens for resale [2]. This matters because a stolen session token can skip the password and MFA prompt entirely. We cover token theft and phishing-resistant methods in later units on [why MFA matters](https://www.m365.fm/learn/course/identity-access-professional/why-mfa-matters/) and [passkeys and FIDO2](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/).

A second Microsoft source points at a different weakness: fragmentation. In March 2026, Microsoft wrote that "identity attacks no longer hinge on who a cyberattacker compromises, but on what that identity can access", and that "cyberattackers don't have to break defenses, they just move between them" [3]. The same post reports that 32% of organizations say their access management tools are duplicative [3]. Read that as a warning about seams: the gap between your on-premises directory, your cloud tenant and your security tools is where attackers move.

Microsoft's security defaults page gives an older but often quoted figure: MFA "can block over 99.2% of identity-based attacks" [7]. Both numbers point the same way. Strong authentication removes most of the cheap attacks. It does not fix over-privileged accounts or weak hybrid design, which is why the rest of this article exists.

## How one stolen login becomes a tenant takeover

The second video, "Why Active Directory is a Hacker's Favorite Target", makes a point that many admins underestimate: attackers do not need dozens of accounts. They need one ordinary user. A phishing mail, a reused password from a breached site, or a vendor login that was never changed is enough to start.

From there, the chain looks like this. The stages are general and match how Microsoft describes lateral movement and privilege escalation [3]. The examples in the right column come from the video.

| Stage | What the attacker does | Typical examples |
|---|---|---|
| 1. Initial access | Signs in with a stolen password or token | Phishing page, password reuse, infostealer log |
| 2. Discovery | Reads the directory to find admins, groups and paths | Any member user can read most directory data by default |
| 3. Lateral movement | Uses cached credentials and tokens on other machines | Pass-the-hash, token replay, shared local admin passwords |
| 4. Privilege escalation | Reaches an account or system with broad rights | Domain admin, over-privileged service account, misconfigured certificate template |
| 5. Persistence | Creates backdoors that survive a password reset | New admin accounts, forged tickets, malicious app consent, federation changes |
| 6. Impact | Steals data, deploys ransomware, deletes backups | Mass encryption through Group Policy, mailbox exfiltration |

Stage 2 surprises people. In Entra ID, member users can by default "read all directory information (with a few exceptions)" [12]. That is a design choice for collaboration, not a bug. It means a phished user account can list your admins in minutes. Unit 2 explains which of these defaults you can tighten.

Why does this work so well? The video gives the honest answer: attackers rarely need zero-day exploits. They use boring mistakes. Old accounts with broad rights, privileges that were never separated, service accounts with passwords in scripts, and legacy protocols that nobody wanted to touch. Each step in the chain also looks normal to monitoring. A valid sign-in does not trigger a brute-force alert.

### Why Active Directory is still the crown jewel

In a hybrid organization, on-premises Active Directory still owns most identities. It decides passwords, group memberships and, through sync, much of what Entra ID sees. The video calls it a key ring that opens every lock in the building. That is fair.

The video names three structural weaknesses attackers test first:

1. **Too many domain admins.** Every extra account with full rights is another way to "game over".
2. **No tier separation.** Junior admins and senior architects with the same control, and privileged accounts signing in to normal workstations where their credentials can be harvested.
3. **Forgotten service accounts and legacy protocols.** Service accounts with domain-wide rights, hardcoded passwords that never change, and old SMB or RPC endpoints.

The video adds a fourth, quieter one: **certificate templates in Active Directory Certificate Services**. A template created years ago for a printer or service might allow any domain user to request a certificate and authenticate as someone else. The video correctly adds nuance here: certificates do not break MFA in general, but a certificate-based sign-in can satisfy primary authentication, so weak templates can make extra checks useless. We go deeper into certificate-based authentication in the unit on [Cloud PKI and certificate authentication](https://www.m365.fm/learn/course/identity-access-professional/cloud-pki-certificate-authentication/).

How to defend Active Directory itself is a large topic. For this course, the key idea is the tier model, which Microsoft has since extended into the enterprise access model (next section). These techniques are not just video folklore. Microsoft Defender for Identity ships alerts named, for example, "Suspected pass-the-ticket attack", "Possible overpass-the-hash attack", "DCSync attack (replication of directory services)", "Possible golden ticket attack" and "Suspicious Active Directory Certificate Services (AD CS) misconfigured certificate template abuse (ESC1)" [13]. Detection is covered in the unit on [Defender for Identity](https://www.m365.fm/learn/course/identity-access-professional/defender-for-identity/).

## Hybrid identity: the bridge goes both ways

Many teams believe that moving to Microsoft 365 moved their identity risk to Microsoft. It did not. Microsoft's architecture guide "Protect Microsoft 365 from on-premises attacks" states the problem directly: in hybrid deployments, "many organizations delegate trust to on-premises components", and if attackers compromise on-premises, "these trust relationships become opportunities for them to also compromise your Microsoft 365 environment" [4].

Microsoft names two primary threat vectors [4]:

- **Federation trust.** If a SAML token-signing certificate is compromised, "federation allows anyone who has that certificate to impersonate any user in your cloud". Microsoft recommends moving away from federation for Microsoft 365 authentication [4].
- **Account synchronization.** Sync can be used "to modify privileged users, including their credentials, or groups that have administrative privileges". The mitigation: "synced objects hold no privileges beyond a user in Microsoft 365" [4].

The video uses the image of a ghost bridge or an unguarded supply tunnel between two castles. It works in both directions. A stolen on-premises password is valid in Microsoft 365 if passwords are synced. A compromised cloud tenant can push changes back on-premises through writeback features. Note that the video still says "Azure AD" and "Azure AD Connect". The current names are Microsoft Entra ID and Microsoft Entra Connect; the risks are the same.

### Treat the sync server as Tier 0

The most important single sentence for hybrid admins is in the Entra Connect prerequisites: "The Microsoft Entra Connect server must be treated as a Tier 0 component" [5]. The same page recommends "hardening the Microsoft Entra Connect server as a Control Plane (formerly Tier 0) asset" [5]. In practice, that means:

- Only Tier 0 admins can sign in to it.
- It is patched and monitored like a domain controller.
- It does not run other workloads.
- Its service accounts are not reused anywhere.

Whether you use Entra Connect or Cloud Sync is covered in [unit 3 on cloud sync and Domain Services](https://www.m365.fm/learn/course/identity-access-professional/entra-cloud-sync-domain-services/). The Tier 0 rule applies to whatever component can write your identities.

### Microsoft's four principles for hybrid organizations

Microsoft's guide gives four principles to protect Microsoft 365 from on-premises compromise [4]:

1. **Fully isolate your Microsoft 365 administrator accounts.** They should be cloud-native, use phishing-resistant credentials, be protected by Conditional Access and be used only from cloud-managed privileged access workstations.
2. **Manage devices from Microsoft 365.** Use Microsoft Entra join and cloud MDM to remove dependencies on on-premises device management.
3. **Ensure no on-premises account has elevated privileges to Microsoft 365.** Service accounts and accounts that need NTLM, LDAP or Kerberos stay out of privileged cloud roles and groups.
4. **Use Microsoft Entra cloud authentication** with phishing-resistant methods such as Windows Hello for Business, passkeys or certificate-based authentication.

Microsoft's role best practices say the same in one line: "Avoid using on-premises synced accounts for Microsoft Entra role assignments. If your on-premises account is compromised, it can compromise your Microsoft Entra resources as well" [8].

One detail from the same guide is easy to miss. The default Entra password expiration policy sets synced accounts to "Never Expire" in the cloud. If Active Directory is compromised and you disable sync, Microsoft points to the `CloudPasswordPolicyForPasswordSyncedUsersEnabled` setting [4]. Put that in your incident runbook now, not during the incident.

## The control plane: tiers in a cloud world

The classic Active Directory tier model had three tiers. Tier 0 held domain controllers and the accounts that control them. Tier 1 held servers. Tier 2 held workstations and users. The rule was simple: higher tiers never sign in to lower tiers, so their credentials cannot be stolen there.

Microsoft's enterprise access model, last updated November 2026, keeps the idea but widens it for cloud and hybrid estates [6]:

| Old AD tier | Enterprise access model | What lives there |
|---|---|---|
| Tier 0 | **Control plane** | Identity systems (Entra ID, Active Directory, sync, federation, PKI) and access control |
| Tier 1 | **Management plane** and **Data/Workload plane** | Enterprise IT management; per-workload management of apps and data |
| Tier 2 | **User access** and **App access** | Employees, B2B, B2C, public access, and API access paths |

Microsoft writes that the model "builds on the AD tier model, which focused on containing unauthorized escalation of privilege in an on-premises Windows Server Active Directory environment" and that Tier 0 "expands to become the control plane" [6].

Why this matters for you: anything that can change identities or access policy is control plane. That includes Global Administrators, Privileged Role Administrators, Conditional Access Administrators, the Entra Connect server, AD FS servers, certificate authorities and the devices admins use to manage them. Protect all of them at the same level. A Global Administrator who reads email on the same laptop is a Tier 0 account on a Tier 2 device.

## The single identity trap: when one admin can delete everything

The third video in this unit, "The M365 Ransomware Trap: How the 501 Version Attack Wipes Data", looks at the same problem from the data side. Its argument: native versioning, recycle bins and sync give a false sense of safety, because the same identity that attackers steal can also remove these safety nets.

The "501 version" idea works like this. Document libraries keep a limited number of versions. If a script edits a file more times than the limit allows, the oldest clean versions roll off. Microsoft's documentation confirms the mechanism: versions deleted by limit enforcement or by trimming "are permanently deleted" and do not go to the recycle bin [9]. The video's number 500 matches a common manual setting; Microsoft's page uses 500 versions and 365 days as an example of a manual limit [9]. Be careful with the number, though. Version limits are configurable per organization and per library, and Microsoft now recommends an **Automatic** setting that manages versions by age and usage [9]. Check your own settings rather than assuming 500.

The more important point in the video is what it calls **the single identity trap**. If one Global Administrator account can change retention, empty the recycle bins and delete the backup, then a stolen admin token can destroy both production and recovery. The video's answer is an isolated recovery vault in a separate tenant, with separate admins, immutable storage and four-eyes approval for destructive actions. Its cost comparison and its mention of specific storage vendors are the video's view and are not checked here.

For identity, the lesson is clear and does not depend on the backup product:

- The identities that can delete backups must not be the same as the identities that run production.
- They should not be synced from Active Directory.
- They should need phishing-resistant authentication and, ideally, approval from a second person.

Backup design itself is covered in the M365 Administration Professional course unit on [Microsoft 365 backup and ransomware](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-backup-ransomware/).

## A first-week identity perimeter checklist

This checklist is a first pass, not a replacement for the later units. Paths are for the Microsoft Entra admin center (entra.microsoft.com), as of December 2026.

| # | Check | Where to look | Good state |
|---|---|---|---|
| 1 | Who holds Global Administrator | Entra ID > Roles and administrators > Global Administrator | Fewer than five, all cloud-only [8] |
| 2 | Are any admins synced from AD | Entra ID > Users, add the column "On-premises sync enabled" and check each admin | None [4][8] |
| 3 | Do admins use phishing-resistant sign-in | Entra ID > Authentication methods > User registration details | Passkeys, Windows Hello or certificates for all admins [4] |
| 4 | Is legacy authentication blocked | Security defaults or a Conditional Access policy | Blocked; legacy protocols do not support MFA [7] |
| 5 | Is MFA required for everyone | Security defaults (Entra ID > Overview > Properties) or Conditional Access | On for all users [7] |
| 6 | Is the sync server treated as Tier 0 | On-premises: who can sign in, what else runs there | Tier 0 admins only, no other workloads [5] |
| 7 | Is federation still in use for Microsoft 365 | Entra ID > Entra Connect, check the federated domains | Managed (cloud) authentication preferred [4] |
| 8 | Who can delete backups and retention | Backup tool roles, Purview retention roles | Separate, non-synced identities with approval |
| 9 | How many domain admins on-premises | AD group Domain Admins and Enterprise Admins | A handful, used only from admin workstations |
| 10 | Do you log sign-ins long enough | Entra sign-in log retention and export | Exported to a SIEM or Log Analytics |

Items 4 and 5 are the cheapest wins. Security defaults are free for every tenant and turn on MFA registration for all users, MFA for admins and a block on legacy authentication [7]. Security defaults and Conditional Access do not run side by side: organizations that replace security defaults with Conditional Access policies must disable security defaults [7]. The unit on [Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/) shows how.

## Worked example: tracing one phished account

This example is illustrative. It combines patterns from the three videos with Microsoft's guidance. Contoso has 2,000 users, hybrid identity with password hash sync, AD FS still configured for one domain, and three Global Administrators.

**Monday 09:12.** A finance clerk enters her password on a fake sign-in page. Contoso uses Authenticator push with number matching. The fake page relays everything to the real Microsoft sign-in, so she sees a genuine number, types it into Authenticator and approves. The proxy captures her session cookie. The attacker now has a valid session.

**Monday 09:40.** From the cloud session, the attacker reads the directory and finds that one Global Administrator, "adm-jsmith", is a synced account. The attacker also sees that the IT group uses the same naming pattern on-premises.

**Monday 11:00.** The clerk's laptop is hybrid joined. Malware from a second phishing mail runs there. It harvests cached credentials. A helpdesk admin signed in to that laptop last week to fix a printer; his hash is still in memory.

**Monday 15:30.** With the helpdesk credentials, the attacker reaches a file server where "adm-jsmith" has a scheduled task. That account is a domain admin on-premises and, because it is synced, a Global Administrator in Entra ID.

**Tuesday 02:00.** The attacker adds a new federation trust setting and creates a new app registration with high Graph permissions. Then they shorten retention, empty recycle bins and start encrypting file servers through Group Policy.

Now replay the story with the checklist applied:

- Phishing-resistant MFA stops the first sign-in, because a passkey or Windows Hello key only signs for the real Microsoft domain [2]. Number matching did not help here: the proxy showed the real number.
- A cloud-only Global Administrator means the on-premises domain admin compromise does not give cloud admin rights [4][8].
- Tier separation means the helpdesk admin never signs in to user laptops with a privileged account [6].
- Managed authentication instead of AD FS removes the federation backdoor [4].
- A separate backup identity means the attacker cannot delete recovery data.

No single control stops everything. Together, they turn a two-day takeover into a contained incident on one laptop.

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| "We moved to the cloud, so AD no longer matters" | Synced passwords and groups still flow from AD [4] | Treat AD and sync as control plane |
| Synced accounts in admin roles | On-premises compromise becomes cloud compromise [8] | Cloud-only admin accounts |
| Global Administrator for daily work | One phished session controls the tenant | Least privileged roles and just-in-time elevation |
| Entra Connect server managed like any server | Whoever controls it can change identities [5] | Tier 0 hardening |
| Push MFA seen as "done" | Fatigue attacks and token theft still work | Phishing-resistant methods for admins first |
| Same admin for production and backup | One stolen token deletes both | Separate identities and approvals |
| Counting on version history as backup | Versions trimmed by limits bypass the recycle bin [9] | Real backup with separate access |
| Old AD certificate templates left alone | Any user may request a privileged certificate | Review templates and enrollment rights |

## Limits and licensing (as of December 2026)

The controls in this unit fall into three license levels. Check your agreement, because bundles change.

| Control | License needed | Note |
|---|---|---|
| Security defaults (MFA for all, block legacy auth) | Free, all tenants [7] | Must be disabled when Conditional Access replaces it [7] |
| Conditional Access | Microsoft Entra ID P1 (included in Microsoft 365 E3 and Business Premium) [10] | Risk-based policies need P2 |
| Privileged Identity Management | Microsoft Entra ID P2 or Microsoft Entra ID Governance [10] | Included in Microsoft 365 E5 |
| ID Protection risk policies | Microsoft Entra ID P2 [10] | Covered in unit 14 |
| Cloud-only admin accounts, emergency accounts, role cleanup | No extra license | Process, not product |

Microsoft's licensing page also notes that Microsoft Entra P1 is included in Microsoft 365 E3 and Business Premium, and P2 in Microsoft 365 E5 [10]. Two more limits to keep in mind:

- Sign-in and audit logs are kept for 7 days on the free tier and 30 days with P1 or P2, unless you export them [11]. Unit 2 covers this.
- None of these controls protect a tenant you do not know exists. That is the topic of the next unit.

## FAQ

### What does "identity is the new perimeter" mean?

It means that access decisions now depend on who signs in and under what conditions, not on whether a request comes from inside the corporate network. Microsoft's Zero Trust guidance says network location alone is "no longer a sufficient basis for trust" [1]. In Microsoft 365, Entra ID is the gate that checks every sign-in.

### Why do attackers target identities instead of firewalls?

Because a valid sign-in is easier and quieter than breaking a firewall. Microsoft reports that more than 97% of identity attacks are password attacks [2]. A stolen password or token lets an attacker look like a normal employee, so network controls do not raise an alarm.

### Why is Active Directory a target if we use Microsoft 365?

In hybrid setups, Active Directory still creates and controls most user accounts and passwords, and sync carries them to the cloud. Microsoft names federation trust and account sync as the two main paths from an on-premises breach into Microsoft 365 [4].

### Is the Entra Connect server really Tier 0?

Yes. Microsoft states that "the Microsoft Entra Connect server must be treated as a Tier 0 component" and recommends hardening it as a control plane asset [5].

### Does MFA solve identity security?

It solves a large part. Phishing-resistant MFA can stop over 99% of password attacks, according to Microsoft [2]. It does not fix over-privileged accounts, weak hybrid design, token theft from infected devices or a single admin who can delete backups.

### Should admin accounts be synced from on-premises?

No. Microsoft recommends cloud-only accounts for Entra and Microsoft 365 privileged roles, so an on-premises compromise does not give cloud admin rights [4][8].

### What is the enterprise access model?

It is Microsoft's extension of the AD tier model. Tier 0 becomes the control plane, Tier 1 splits into management and data/workload planes, and Tier 2 splits into user access and app access [6].

## Conclusion and next steps

Identity became the perimeter because users, devices and data left the network, and attackers followed the easiest path: valid sign-ins. In a Microsoft 365 organization, that perimeter includes Entra ID, on-premises Active Directory, the sync and federation components, and the admins and devices that control them. Attackers need one ordinary account to start and one weak link to escalate. Your job is to remove the weak links in the right order: strong authentication, cloud-only admins, a protected sync server, separated tiers and separate recovery identities.

Start this week:

1. Count your Global Administrators and remove any synced admin accounts.
2. Turn on security defaults or equivalent Conditional Access policies for MFA and legacy authentication.
3. Give admins phishing-resistant sign-in methods first.
4. Review who can sign in to the Entra Connect server and treat it like a domain controller.
5. Check who can delete backups and separate those identities from production admins.

Next, continue with [unit 2 on Microsoft Entra tenant governance](https://www.m365.fm/learn/course/identity-access-professional/microsoft-entra-tenant-governance/), which covers the roles, defaults and settings every tenant needs. Later units go deeper into [MFA fatigue attacks](https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/), [PIM and just-in-time access](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/) and [Entra ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/). Glossary entries on m365.fm: [Zero Trust](https://www.m365.fm/entity/zero-trust/), [Active Directory tiering](https://www.m365.fm/entity/active-directory-tiering/), [Entra Connect](https://www.m365.fm/entity/entra-connect/), [phishing-resistant MFA](https://www.m365.fm/entity/phishing-resistant-mfa/) and [ransomware](https://www.m365.fm/entity/ransomware/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and identity.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in the page source where available.

1. Zero Trust overview (last updated November 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview (S)
2. Amy Hogan-Burney: Extortion and ransomware drive over half of cyberattacks (Microsoft Digital Defense Report 2025 summary; October 16, 2025). Microsoft On the Issues. https://blogs.microsoft.com/on-the-issues/2025/10/16/mddr-2025/ (S)
3. Rob Lefferts, Nadim Abdo: Identity security is the new pressure point for modern cyberattacks (March 25, 2026). Microsoft Security Blog. https://www.microsoft.com/en-us/security/blog/2026/03/25/identity-security-is-the-new-pressure-point-for-modern-cyberattacks/ (S)
4. Protect Microsoft 365 from on-premises attacks (ms.date January 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/architecture/protect-m365-from-on-premises-attacks (S)
5. Microsoft Entra Connect: prerequisites (ms.date January 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites (S)
6. Enterprise access model (last updated November 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/security/privileged-access-workstations/privileged-access-access-model (S)
7. Security defaults in Microsoft Entra ID (ms.date July 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults (S)
8. Best practices for Microsoft Entra roles (ms.date June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices (S)
9. Overview of version history limits for document libraries and OneDrive (last updated April 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/document-library-version-history-limits (S)
10. Microsoft Entra licensing (ms.date October 7, 2026; Conditional Access and PIM sections). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/licensing (S)
11. Microsoft Entra data retention (ms.date January 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention (S)
12. What are the default user permissions in Microsoft Entra ID? (ms.date June 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/users-default-permissions (S)
13. Microsoft Defender for Identity XDR security alerts (ms.date November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article except [3]): Microsoft Security Blog identity posts, Tech Community discussion "What Microsoft Entra really means for identity and security", Veza and Veeam identity blogs.

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 1 "Identity is the new perimeter". Videos: 0Ffdf21ZgCQ "Why Identity is the New Perimeter in Microsoft 365" (18:40), bK6qVnzKWqU "Why Active Directory is a Hacker's Favorite Target" (20:38), OGB5MbeNn9c "The M365 Ransomware Trap: How the 501 Version Attack Wipes Data" (18:14). German transcripts read for all three (castle/gatekeeper model, AD key-ring model, three structural AD weaknesses, ADCS templates, ghost bridges); English summary available only for OGB5MbeNn9c.
- Flagged in text: videos use "Azure AD" and "Azure AD Connect" (now Microsoft Entra ID and Microsoft Entra Connect); "assume breach" is now "assume compromise" [1]; the 500-version figure is a configurable manual limit, not a fixed default, and Microsoft recommends automatic limits [9]. Vault cost comparison and vendor mentions in OGB5MbeNn9c not checked.
- Pass-the-hash, DCSync, golden tickets and certificate template abuse come from the video; Round A backed the names with Defender for Identity alert names [13]. Detection is deferred to unit 15.
- Our recommendation, not from a source: the attack chain table framing, the checklist order, the worked example (illustrative), the backup identity separation rules.
- Boundaries: MFA methods (units 4 to 6), certificate auth (7), Conditional Access (8), ID Protection (14), Defender for Identity (15), PIM (16) only introduced. Tenant defaults, emergency access and guest settings are in unit 2.
- Volatile: licensing bundles (Microsoft 365 E7 mentioned in [10] but not used here), log retention, version history defaults.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the three German transcripts, the English summary of OGB5MbeNn9c and 12 sources opened today (Microsoft Learn via raw.githubusercontent.com MicrosoftDocs/entra-docs source files and WebFetch; Microsoft blogs via WebFetch). No pre-written source article existed.
- Internal links: course page (3x), unit 2 (next), units 3, 4, 5, 6, 7, 8, 14, 15, 16 (slugs from `artikel-slugs.txt`, written in parallel); M365 Administration Professional unit 16 (file exists in `imports/courses/en/`); entities zero-trust, active-directory-tiering, entra-connect, phishing-resistant-mfa, ransomware, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,493.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against sources opened today: Zero Trust principles and the "assume compromise" rename [1] (page updated November 15, 2026), Digital Defense Report figures 97%, 32%, over 99%, at least 52% [2], March 2026 Security Blog quotes [3], Entra log retention 7/30 days [11]. All confirmed.
- Added [13] Defender for Identity XDR alert list to back the attack technique names that were sourced only from the video (pass-the-ticket, overpass-the-hash, DCSync, golden ticket, ESC1 certificate template abuse).
- Source [11] was listed but not cited; now cited in the limits section.
- Consistency with units 2 to 4: security defaults path, 99.2% figure, P1/P2 bundles, Entra Connect Tier 0 wording match.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2 (definition, Zero Trust quote, 97% figure, scope of the identity perimeter). Meta lengths rechecked (title 59, description 150). Course page linked 2x, next unit link correct (no previous unit).
- SEO: first H2 renamed to "Why identity replaced the network perimeter" so the keyword also appears in an H2 besides the checklist heading.
- Expert fix in the worked example: the story had a fake sign-in page defeated by a routine push approval, and the replay claimed number matching would help. With an adversary-in-the-middle page the user sees the real number, so number matching does not stop it. Story now describes the relayed number and stolen session cookie; replay says only phishing-resistant MFA stops it.
- Checklist item 2: path corrected (the role page has no sync column; use Entra ID > Users with the "On-premises sync enabled" column).
- Two filler sentences cut. Overlap with units 2 and 4 checked: security defaults and Global Administrator counts only mentioned briefly here and point to those units.
- Word count (`wc -w`, H1 to end of conclusion): 4,554.
- No exam codes, no certification names, no em dashes, no YouTube links.
