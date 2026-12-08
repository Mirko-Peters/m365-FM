# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Defender for Identity: Sensors, Alerts, Response (58 characters) |
| Meta description | How Microsoft Defender for Identity protects Active Directory: sensor v2 vs v3, licensing, detections, honeytokens, exclusions and response (Dec 2026). (151 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/defender-for-identity/` |
| Main keyword | Microsoft Defender for Identity |
| Search intent | Informational with a practical follow-up: "What is Microsoft Defender for Identity, how does it detect attacks on Active Directory, and what do I have to deploy and tune?" Audience: identity and security admins who run hybrid Active Directory and Microsoft Entra ID |
| Secondary keywords | Defender for Identity sensor v3, Defender for Identity prerequisites, Defender for Identity licensing, Defender for Identity alerts, honeytoken account, entity tags, Defender for Identity exclusions, identity security posture assessments, remediation actions, ITDR |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,578 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Microsoft Defender for Identity explained guide 2026" and "what is Microsoft Defender for Identity sensor v3 prerequisites". Page one shows Microsoft Learn ("What is Microsoft Defender for Identity", the sensor v3 prerequisite and deployment pages), the Microsoft Learn training module "Describe Microsoft Defender for Identity", the microsoft.com product page, cheat-sheet sites such as Tutorials Dojo and the m365.fm podcast episode on the topic.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "What is Microsoft Defender for Identity" (July 23, 2026) | current scope: Active Directory, Entra ID and other identity providers; attack stages | no deployment decisions, no tuning, no licensing table |
| learn.microsoft.com sensor v3 pages (October and November 2026) | exact prerequisites and migration steps | spread over several pages; no guidance on mixed v2 and v3 estates |
| Microsoft Learn training module | good beginner overview | older sensor model, no v3, no response actions |
| microsoft.com product page | positioning | marketing level, no admin paths |
| Cheat-sheet sites | short lists of features | not current, no sources, no worked examples |

**Gaps this article fills:** Nobody brings the v2 versus v3 sensor decision, licensing, detections, honeytokens, exclusions and response actions together in one practical path. This article explains how the product works, which sensor goes on which server as of December 2026, what the main alerts mean, how to tune noise without blinding yourself, and what an analyst can actually do from the Defender portal. Cloud sign-in risk belongs to Entra ID Protection (previous unit) and just-in-time admin roles to PIM (next unit); both are only linked here.

---

# Microsoft Defender for Identity: How It Protects Active Directory

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft Defender for Identity is Microsoft's identity threat detection service. Microsoft says it "helps organizations detect, investigate, and respond to identity-based attacks across on-premises, cloud, and hybrid environments" [1]. Its core is a sensor on your domain controllers and other identity servers that sends activity to a cloud service, which learns normal behavior and raises alerts for attacks such as DCSync, Golden Ticket use and Kerberoasting [1][10]. You run it from the Microsoft Defender portal, where its alerts join incidents from endpoints, mail and cloud apps [1].

> **Key takeaways**
> - Defender for Identity watches the identity layer, not files. It looks for behavior such as unusual directory queries, ticket anomalies and replication requests from machines that are not domain controllers [1][10].
> - As of December 2026 there are two sensors. Use sensor v3.x on domain controllers running Windows Server 2019 or later; use v2.x on Windows Server 2016 or earlier [2][4].
> - Sensor v3.x runs on the Defender for Endpoint platform: onboard the server to Defender for Endpoint or use the standalone identity-only package. It runs as LocalSystem only and does not support VPN integration or syslog notifications [3][13].
> - Licensing: EMS E5, Microsoft 365 E5, Microsoft Defender Suite (formerly Microsoft 365 E5 Security), the F5 Security bundles or a standalone license, as of December 2026 [2][15].
> - Tag honeytoken accounts. Any sign-in from a honeytoken account triggers an alert, which gives you a high-confidence signal for almost no effort [6].
> - Response actions for Active Directory users are disable, enable and force password change, run by the sensor on a domain controller [8].

> **About this unit:** This is unit 15 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Entra ID Protection and risk-based policies](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/). This unit is about the on-premises side: attacks on Active Directory and how Defender for Identity finds them.

## Why Active Directory still needs its own detection

Most organizations in this course run hybrid identity. Users sign in to Microsoft 365 with Entra ID, but their accounts often start life in Active Directory and sync up through Entra Connect or Cloud Sync ([unit 3](https://www.m365.fm/learn/course/identity-access-professional/entra-cloud-sync-domain-services/)). File servers, line-of-business apps, VPNs and Windows sign-ins still talk Kerberos and NTLM to domain controllers. If an attacker owns Active Directory, they usually own everything that trusts it.

The video in this unit, "Microsoft Defender for Identity Explained: How It Works", opens with the core problem: attackers do not break in, they sign in. A stolen password looks the same as a real one. Antivirus looks for bad files, and firewalls look for bad traffic. Neither knows that a help desk account has never asked a domain controller for a list of all Domain Admins before. That is the gap Defender for Identity closes. It is part of what the industry calls [identity threat detection and response (ITDR)](https://www.m365.fm/entity/identity-threat-detection-and-response/).

### What Defender for Identity is not

- It is not antivirus or endpoint protection. That is Defender for Endpoint.
- It is not a cloud sign-in risk engine. Risky sign-ins to Entra ID, leaked credentials and risk-based Conditional Access belong to [Entra ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/).
- It is not a privileged access tool. It detects misuse of admin accounts; it does not remove standing admin rights. That is [PIM, the next unit](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/), plus Active Directory tiering.

One update to the video: it says Defender for Identity focuses only on your on-premises identity infrastructure. That was the classic scope. Microsoft's overview page now says it "monitors identity signals from on-premises Active Directory and Microsoft Entra ID, other IAM solutions (for example, Okta)", using API connectors for external identity systems [1]. The domain controller sensor is still where most teams start.

## How Defender for Identity works: sensors, cloud analytics and the portal

Defender for Identity has three parts.

1. **Sensors** on your identity servers. They read network traffic, Windows events and authentication activity and forward the data. The heavy analysis does not run on the domain controller.
2. **The cloud service**, which builds behavior profiles and runs detections. Microsoft describes "real-time threat detection using analytics and behavioral intelligence" [1].
3. **The Microsoft Defender portal** at security.microsoft.com, where alerts, incidents, identity pages and settings live. Defender for Identity "streams identity signals into the Microsoft Defender portal, where they are correlated with data from endpoints, email, SaaS applications, cloud workloads, and other security sources", which produces "unified incidents that reflect the full scope of an attack" [1].

The video uses a good picture for the behavioral part: a night guard who knows every employee's routine. A user who always signs in from the same workstation between nine and five and suddenly authenticates at 3 a.m. from a new machine is not proof of an attack. It is a reason to look. Not every detection is behavioral, though. Many alerts fire on technique, not on deviation. A DCSync replication request from a machine that is not a domain controller is suspicious on day one, with no baseline needed [10].

### Which servers need a sensor

Microsoft supports sensors on four server types [2]:

| Server | Why it matters |
|---|---|
| Domain controllers | Every Kerberos and NTLM authentication, LDAP query and replication request passes through them |
| AD FS servers | Federation sign-ins and token issuance |
| AD CS servers | Certificate templates and certificate authority abuse, a common escalation path |
| Entra Connect servers | The bridge between Active Directory and Entra ID; needed for hybrid security recommendations [11] |

Put a sensor on every domain controller. A domain controller without a sensor is a blind spot [11].

## Defender for Identity sensor v2 or v3 (as of December 2026)

This is the part most older guides miss. As of December 2026, Microsoft offers two sensor generations, and the choice depends on the server.

| | Sensor v2.x | Sensor v3.x |
|---|---|---|
| Domain controllers | Windows Server 2016 or earlier [2] | Windows Server 2019 or later, recommended [2][3] |
| Install method | Download package and access key from the portal, run the installer [4] | Activated from the Defender portal on a server onboarded to Defender for Endpoint, or with a standalone onboarding package [3][13] |
| Updates | Sensor updater, with optional delayed update | Through Windows Update; delayed update does not apply [5] |
| Service identity | Directory Service Account (DSA) or gMSA recommended [2] | LocalSystem only; no DSA or gMSA [3] |
| VPN integration, syslog | Supported | Not supported [3] |
| AD FS, AD CS, Entra Connect (non-DC) | Supported [2] | Manual activation in preview [3] |

Key facts from Microsoft's v3 prerequisites, as of December 2026 [3]:

- The server "runs Windows Server 2019 or later" and needs the September 2026 or later cumulative update, which brings sensor 3.0.10 or later.
- The server "is onboarded to Defender for Endpoint", or uses a standalone package that runs v3.x "in restricted identity-only mode" without full Defender for Endpoint. Either way it needs connectivity to Defender for Endpoint cloud services [13].
- The server must not already have a v2.x sensor.
- If you deploy v3.x only on AD FS, AD CS or Entra Connect servers, "you must also install at least one v3.x sensor on a domain controller."

For new workspaces there is one more rule. The install page says that for workspaces created starting October 2026, v2.x can be onboarded only to servers running Windows Server 2016 or earlier, and that this restriction is in preview [4]. In other words, Microsoft is steering new tenants to v3 wherever the operating system allows it.

### Migrating existing v2 sensors

If you already run v2 on newer domain controllers, Microsoft offers an in-place migration. The path is **Settings** > **Identities** > **On-premises** > **Sensor Management**. Select servers marked **Ready for migration** and choose **Migrate** [5]. Microsoft says the move "typically takes up to 20 minutes" and that "the v2.x sensor continues to run until the v3.x sensor is ready" [5]. Migration is supported only for domain controllers, requires Defender for Endpoint and the September 2026 or later cumulative update, and requires the **Automatically use the sensor's local system account** option to be selected first [5].

Two traps from the migration page:

- If gMSA stays selected instead of the local system account, "response actions (including attack disruption) won't work" [5].
- Remove the old DSA or gMSA configuration only after all sensors are on v3. Until then, the credentials are still validated on all sensors [5].

### Sizing and network basics for v2

For v2 sensors, plan for resources on top of what the domain controller already uses: "two cores, 6 GB of RAM, 6 GB of disk space required, 10 GB recommended" [2]. Server clocks must be "within five minutes of each other", and on Hyper-V, dynamic memory must be off for the VM [2]. The sensor needs outbound HTTPS on port 443 to your workspace sensor API URL in the format `https://<your-workspace-name>sensorapi.atp.azure.com` [2]. The video says the sensor does not slow down the domain controller; check the numbers above on older or busy servers anyway.

### Permissions and licensing

To create the Defender for Identity workspace you need an Entra ID tenant and "a user with a Security administrator role" [2]. Response actions in the portal need a custom role with **Response (manage)** permissions [8].

Licensing, as of December 2026, per Microsoft's prerequisites page [2]:

| License | Includes Defender for Identity |
|---|---|
| Enterprise Mobility + Security E5 (EMS E5/A5) | Yes |
| Microsoft 365 E5 (E5/A5/G5) | Yes |
| Microsoft 365 E5/A5/G5/F5 Security (E5 Security is now sold as Microsoft Defender Suite) | Yes (F5 needs Microsoft 365 F1/F3 or Office 365 F3 plus EMS E3) |
| Microsoft 365 F5 Security + Compliance | Yes (same F5 prerequisite) |
| Standalone Defender for Identity | Yes |

Microsoft renamed Microsoft 365 E5 Security to **Microsoft Defender Suite**; the Defender for Identity page still uses the old name [2][15]. For small businesses, the Microsoft Defender Suite for Business Premium add-on also includes Defender for Identity [15]. Microsoft 365 E3 and Business Premium on their own do not.

## What it detects: the attack lifecycle

Microsoft maps detections to four stages [1]. The video walks through the same stages with BloodHound-style reconnaissance and pass-the-hash examples.

| Stage | What the attacker wants | Example Defender for Identity alerts |
|---|---|---|
| Reconnaissance | Learn who the admins are, which accounts have service principal names, how the domain is built | Account Enumeration reconnaissance (LDAP), security principal reconnaissance (LDAP) [10] |
| Compromised credentials | Get a usable password, hash or ticket | Suspected Brute Force attack (Kerberos, NTLM); Suspected Kerberos SPN exposure, which is Kerberoasting [10] |
| Lateral movement | Hop from machine to machine toward a privileged account | Suspected identity theft (pass-the-hash) and (pass-the-ticket); Suspected overpass-the-hash attack (Kerberos) [10]; lateral movement paths [1] |
| Domain dominance | Full control: forge tickets, replicate secrets, persist | Suspected DCSync attack (replication of directory services); several Suspected Golden Ticket usage alerts; Suspected DCShadow attack (domain controller promotion) and (domain controller replication request) [10] |

A few alerts worth knowing by name, from Microsoft's classic alert list as of December 2026 [10]:

- **Suspected DCSync attack (replication of directory services)**, external ID 2006, high severity. Someone asked a domain controller to replicate password data as if they were a domain controller.
- **Suspected Golden Ticket usage**, in several variants such as nonexistent account, time anomaly, ticket anomaly and encryption downgrade. A forged Kerberos ticket granting ticket is in use.
- **Suspected Kerberos SPN exposure**, external ID 2410, high severity. Service tickets were requested in a way that suggests offline password cracking.
- **Honeytoken authentication activity**, external ID 2014. A decoy account was used.
- **Suspicious Domain Controller certificate request (ESC8)** and **Suspicious modifications to the AD CS security permissions/settings**. AD CS abuse, which is why the AD CS sensor matters.

### Classic and Defender-format alerts

Microsoft is moving Defender for Identity detections to a unified alerting format in Defender. During the transition, some detections can appear in the classic list and the Defender-format list "with different names" [9]. Use the **Detection source** field on an alert to see which format produced it [9]. If your SOC has playbooks keyed on alert titles, check them against both lists.

### Lateral movement paths

Defender for Identity also analyzes lateral movement paths [1]: chains such as "user A is local admin on workstation B, where a Domain Admin has signed in". These paths are not attacks yet. They show where a single compromised helpdesk account could lead. Read them together with the [lateral movement](https://www.m365.fm/entity/lateral-movement/) concept and your [Active Directory tiering](https://www.m365.fm/entity/active-directory-tiering/) model.

## Posture: assessments in Microsoft Secure Score

Detection is half the product. The other half is posture. Defender for Identity feeds "identity security posture assessments available through Microsoft Secure Score" [1]. You find them at security.microsoft.com/securescore on the **Recommended actions** tab, filtered to the **Identity** category [11].

Microsoft groups them into six categories: hybrid security, identity infrastructure, certificates, group policy, accounts and cloud identities [11]. Examples on the page include NTLMv1 use, misconfigured certificate templates, weak certificate authority settings, Group Policy settings that allow privilege escalation, weak passwords, inactive accounts and missing MFA in Okta [11]. Scores and statuses update every 24 hours [11].

Two prerequisites are easy to miss [11]:

- Certificate authority assessments need a sensor on the AD CS server.
- Hybrid security recommendations need a sensor on the Entra Connect server.

The video describes an "identity security score" from 0 to 100 on a Defender for Identity dashboard. In the current product, these assessments live in Microsoft [Secure Score](https://www.m365.fm/entity/secure-score/) as recommended actions, not as a separate 0 to 100 identity score [11]. The idea is right: fix the recommendations and your posture improves.

## Tuning: entity tags, honeytokens and exclusions

A new Defender for Identity deployment is only as good as its tuning. Three settings matter most. All live under **Settings** > **Identities** in the Defender portal [6][7].

### Sensitive entities

Defender for Identity treats members of built-in privileged groups as sensitive automatically, including nested members. The list includes Administrators, Domain Admins, Enterprise Admins, Schema Admins, Account Operators, Backup Operators, Server Operators, Print Operators, Group Policy Creator Owners and others [6]. It also auto-tags high value servers such as certificate authority, DHCP, DNS and Exchange servers [6].

Add your own: Tier 0 admin groups with custom names, the Entra Connect service account, backup admin accounts, the accounts behind your privileged access workstations. The video explains why: activity of a sensitive account gets more attention, and lateral movement toward it is highlighted.

### Honeytoken accounts

Microsoft's wording is simple: "Tag honeytoken accounts to set traps for malicious actors. These accounts are usually dormant. Any sign-in from a honeytoken account triggers an alert." [6]

The classic alert list has several honeytoken alerts beyond the sign-in: honeytoken queried via LDAP, honeytoken user attributes modified and honeytoken group membership changed [10]. A good honeytoken:

- looks valuable (for example `svc-backup-admin`), with a believable description;
- is never used by any real process, so every alert is meaningful;
- has a long random password and no real privileges;
- is tagged as **Honeytoken** under **Settings** > **Identities**, using the **Tag users** button [6].

The video says this takes about 30 seconds. The tagging does; building a believable decoy account takes longer. It is still one of the cheapest high-confidence detections you can build. See also the glossary entry on [honeytoken accounts](https://www.m365.fm/entity/honeytoken-accounts/).

### Exclusions, and why to prefer tuning rules

Vulnerability scanners, backup software and monitoring tools behave like attackers. They query every account and touch every machine. Exclusions stop the noise [7]:

- **Global excluded entities** apply to all Defender for Identity detections. You can exclude IP addresses, subnets, devices or domains.
- **Exclusions by detection rule** apply to one rule. Depending on the rule, you can exclude users, devices, domains or IP addresses.

The path is **System** > **Settings** > **Identities** > **Excluded entities** [7]. But read Microsoft's own advice first: "We recommend that you tune an alert in Microsoft Defender XDR instead of using exclusions. Alert tuning rules allow more granular conditions than exclusions." [7] There is a second reason. When a detection moves to the XDR engine, "previously configured exclusions stop applying, and alerts that were previously suppressed can reappear" [7]. Keep a list of every exclusion with an owner and a reason, so you can recreate it as a tuning rule.

## Investigation and response in the Defender portal

When an alert fires, it appears in the Defender portal's incident queue together with related alerts from other Defender products. The video makes this point well: a single alert can look like a false positive, but the incident shows the whole story, from phishing mail to stolen credentials to lateral movement.

### Response actions

Microsoft lists these actions for user accounts as of December 2026 [8]:

| Identity source | Actions |
|---|---|
| Active Directory | Disable, Enable, Force password change |
| Entra ID | Disable, Enable, Revoke session, Mark as compromised, Force password change |

Notes from Microsoft's page [8]:

- For Active Directory, the sensor on a domain controller runs the action. "Only sensors installed on domain controllers perform remediation actions; sensors on AD FS, AD CS, or Microsoft Entra Connect servers don't perform remediation actions."
- Make sure **Automatically use the sensor's local system account** is selected. This is "required for sensor v3.x and recommended for all environments, including mixed (v2.x and v3.x) deployments."
- Force password change means "the user must change their password at next sign-in". There is no direct "reset password" action. The video mentions a password reset; the current action is force password change.
- Disable "doesn't delete the identity profile or associated data". Re-enable is one click.
- "If the initiating user isn't authorized, the action is blocked before execution." Entra actions need Entra roles such as Security Operator or User Administrator, depending on the action.

For a stolen password, disable or force password change is the start, not the end. Kerberos tickets that already exist stay valid until they expire. For Golden Ticket cases, reset the KRBTGT account password twice, an Active Directory recovery task outside Defender for Identity. Microsoft's forest recovery guide says to wait at least the maximum ticket lifetime (10 hours by default) between the two resets [14].

### Advanced hunting and Sentinel

Defender for Identity data appears in advanced hunting tables in the Defender portal. The ones you will use most are `IdentityLogonEvents` ("authentication events on Active Directory and Microsoft online services"), `IdentityDirectoryEvents` ("events involving an on-premises domain controller running Active Directory") and `IdentityQueryEvents` ("queries for Active Directory objects, such as users, groups, devices, and domains") [12]. The video places advanced hunting in Microsoft Sentinel. It is built into the Defender portal [12]; use Sentinel for long retention or non-Microsoft sources.

## Worked example 1: rollout for a hybrid company with old and new domain controllers

**Situation (illustrative):** one forest, two domains, six domain controllers. Four run Windows Server 2022, two still run Windows Server 2016 in a branch office. There is one AD CS enterprise CA, two AD FS servers and one Entra Connect server. The company has Microsoft 365 E5. Defender for Endpoint is deployed on servers. The workspace was created in 2024.

**Plan:**

1. **Check licensing and roles.** Microsoft 365 E5 includes Defender for Identity [2]. Assign Security Administrator for the setup, then a custom role with **Response (manage)** for the SOC [2][8].
2. **Domain controllers on 2022.** They meet the v3 requirements once the September 2026 or later cumulative update is installed and they are onboarded to Defender for Endpoint [3]. Activate v3 on all four.
3. **Domain controllers on 2016.** Install v2.x with the downloaded package and access key [4]. Configure a Directory Service Account with read access to all objects in the monitored domains [2].
4. **AD CS, AD FS and Entra Connect.** These are not domain controllers. v2.x is fully supported; v3.x manual activation is in preview as of December 2026 [2][3]. For production, we would use v2.x here today and revisit when v3 is generally available for these roles.
5. **Response settings.** Select **Automatically use the sensor's local system account** [8]. Keep the DSA configured until the 2016 domain controllers and the other v2 servers are gone [5].
6. **Tags.** Tag custom Tier 0 groups as sensitive. Create two honeytoken accounts and tag them [6].
7. **Two weeks of tuning.** Review alerts from the vulnerability scanner and backup server. Use alert tuning rules where you can and exclusions by detection rule where you must [7].
8. **Posture.** Work through the Identity recommendations in Secure Score, starting with certificates and Kerberos-related items [11].

**Result:** every identity server is covered, and the SOC has one incident queue for identity, endpoint and mail.

## Worked example 2: triaging a Kerberoasting alert

**Alert:** "Suspected Kerberos SPN exposure" (2410, high) on a user account `j.doe` from workstation `WS-0412` [10].

1. **Open the incident, not just the alert.** Are there related alerts from Defender for Endpoint on `WS-0412`, such as a suspicious PowerShell process? Did Defender for Office 365 flag a phishing message to `j.doe` that morning?
2. **Check the identity page and the source device.** Has this account ever requested service tickets for many SPNs before? Is `j.doe` a developer who tests services, or a sales user?
3. **Hunt.** Query `IdentityLogonEvents` and `IdentityQueryEvents` for the account and device over the last days [12]. Look for LDAP queries for accounts with SPNs right before the alert.
4. **Contain.** If the activity is not explained, disable `j.doe` in Active Directory from the Defender portal or force a password change [8]. Isolate the workstation with Defender for Endpoint.
5. **Fix the real weakness.** The service accounts whose tickets were requested now need new long random passwords, or better, conversion to group managed service accounts. Check the Secure Score identity recommendations for Kerberoastable accounts [11].
6. **Document.** If the alert was a known tool, create a narrow tuning rule for that device and rule, not a global exclusion [7].

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Sensors on some domain controllers only | Attackers authenticate against the unmonitored one | Sensor on every domain controller; watch the sensor health and posture gaps [11] |
| Installing v2 on new 2019+ domain controllers out of habit | More maintenance, and new workspaces may not allow it [4] | Use v3 [2][3] |
| gMSA left selected after moving to v3 | Response actions and attack disruption do not work [5] | Select the local system account option [8] |
| Global exclusion of a whole subnet | Blinds all detections for that network | Tuning rules or exclusions by detection rule [7] |
| No honeytokens | You miss the cheapest high-confidence signal | Two or three believable decoy accounts [6] |
| Ignoring AD CS | Certificate abuse is a direct path to domain dominance | Sensor on the CA; work through certificate assessments [10][11] |
| Treating the alert as the end | Existing Kerberos tickets and weak service accounts remain | Contain, then fix the root cause |

## Limits to know (as of December 2026)

- Sensor v3.x needs Windows Server 2019 or later, Defender for Endpoint onboarding or the standalone identity-only package, and a recent cumulative update [13]. It does not support VPN integration or syslog notifications and has limitations with Azure ExpressRoute [3].
- v3.x manual activation on AD FS, AD CS and Entra Connect servers is in preview [3].
- Exclusions do not carry over when a detection moves to the XDR engine [7].
- No v2.x retirement date was published on the migration page when we checked [5].

## FAQ

### What is Microsoft Defender for Identity used for?

It detects, investigates and helps you respond to identity-based attacks, mainly against on-premises Active Directory, and increasingly also Entra ID and other identity providers such as Okta [1]. Typical detections are reconnaissance, brute force, Kerberoasting, DCSync and Golden Ticket use [10].

### Is Defender for Identity the same as Entra ID Protection?

No. Entra ID Protection scores the risk of cloud sign-ins and users in Entra ID and drives risk-based Conditional Access. Defender for Identity watches domain controllers and other identity servers for attack techniques. They complement each other. See the [previous unit on Entra ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/).

### Which license includes Microsoft Defender for Identity?

As of December 2026: EMS E5/A5, Microsoft 365 E5/A5/G5, Microsoft Defender Suite (formerly Microsoft 365 E5 Security) and the A5/G5/F5 Security plans, Microsoft 365 F5 Security + Compliance, or a standalone license [2][15]. Business Premium needs the Defender Suite add-on; Microsoft 365 E3 alone does not include it.

### Should I use Defender for Identity sensor v2 or v3?

Use v3.x on domain controllers running Windows Server 2019 or later, onboarded to Defender for Endpoint or through the standalone identity-only package [13]. Use v2.x on Windows Server 2016 or earlier [2][3]. For AD FS, AD CS and Entra Connect servers, v3 manual activation is in preview as of December 2026 [3].

### How do I set up a honeytoken account in Defender for Identity?

Create a believable but unused account in Active Directory. Then go to **Settings** > **Identities** in the Defender portal, choose the **Honeytoken** tag type, select **Tag users**, pick the account and select **Add selection** [6]. Any sign-in from it triggers an alert.

### Can Defender for Identity reset a user's password?

It can force a password change at next sign-in, disable or enable an Active Directory user. For Entra ID users it can also revoke sessions and mark users as compromised [8].

## Conclusion and next steps

Microsoft Defender for Identity is the detection layer for the part of your identity estate that attackers still love most: Active Directory. It needs sensors on every domain controller, the right sensor version per server, a few honeytokens, careful tuning and a SOC that works incidents, not single alerts. Posture recommendations in Secure Score tell you what to fix before anyone attacks.

Start this week:

1. Check that your license includes Defender for Identity [2].
2. List every domain controller, AD CS, AD FS and Entra Connect server with its Windows Server version.
3. Activate v3 on domain controllers running 2019 or later; plan v2 only where you must.
4. Select the local system account option for response actions.
5. Create and tag two honeytoken accounts and your custom sensitive groups.
6. Open the Identity recommendations in Secure Score and assign owners.

Detection finds misuse of admin accounts, but standing admin rights make that misuse easy. Continue with [unit 16 on Privileged Identity Management and just-in-time admin roles](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/). For background, read [unit 1 on why identity is the new perimeter](https://www.m365.fm/learn/course/identity-access-professional/identity-is-the-new-perimeter/), listen to the episode [Microsoft Defender for Identity simply explained](https://www.m365.fm/show/episodes/microsoft-defender-for-identity-simply-explained/), or see the glossary entries [Defender for Identity](https://www.m365.fm/entity/defender-for-identity/), [Active Directory](https://www.m365.fm/entity/active-directory/), [Defender for Endpoint](https://www.m365.fm/entity/microsoft-defender-for-endpoint/) and [Active Directory Certificate Services](https://www.m365.fm/entity/active-directory-certificate-services/). All units are on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Entra, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page where available.

1. What is Microsoft Defender for Identity? (last updated July 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/what-is (S)
2. Microsoft Defender for Identity prerequisites (last updated October 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/prerequisites (S)
3. Prerequisites for Defender for Identity sensor version 3.x (last updated October 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/deploy/prerequisites-sensor-version-3 (S)
4. Install the Microsoft Defender for Identity sensor (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/deploy/install-sensor (S)
5. Migrate to Defender for Identity sensor v3.x (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/deploy/migrate-to-sensor-v3 (S)
6. Defender for Identity entity tags (last updated August 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/entity-tags (S)
7. Exclude entities from Defender for Identity detections (last updated August 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/exclusions (S)
8. Remediation actions in Microsoft Defender for Identity (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/remediation-actions (S)
9. Security alerts in Microsoft Defender for Identity, overview (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/alerts-overview (S)
10. Defender for Identity classic security alerts (ms.date November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/alerts-mdi-classic (S)
11. Defender for Identity security posture assessments (last updated August 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/security-assessment (S)
12. Understand the advanced hunting schema (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-schema-tables (S)
13. Activate the Microsoft Defender for Identity sensor v3.x (last updated November 17, 2026; section "Onboard a server without Defender for Endpoint deployment"). Microsoft Learn. https://learn.microsoft.com/en-us/defender-for-identity/deploy/activate-sensor (S)
14. AD Forest Recovery: Reset the krbtgt password (last updated May 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-reset-the-krbtgt-password (S)
15. Security Suites licensing guidance (opened December 8, 2026; "Microsoft Defender Suite (previously Microsoft 365 E5 Security)" and Defender Suite for Business Premium, both with Defender for Identity). Microsoft. https://www.microsoft.com/licensing/guidance/Security-Suites (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training module "Describe Microsoft Defender for Identity", microsoft.com Microsoft Defender for Identity product page, Tutorials Dojo Defender for Identity cheat sheet, Microsoft Tech Community post "Redefining identity security for the modern enterprise" (page body did not load).

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 15 "Defender for Identity". Video: iZFWBQ6DO0Q "Microsoft Defender for Identity Explained: How It Works" (English summary and German transcript read).
- Outdated or unconfirmed statements in the video, flagged in the text: (a) breach statistics (79% of ransomware, 70% of companies, 1.64 million average cost, 750,000 dollars for mid-size firms) not confirmed from a primary source, not repeated; (b) "focuses only on on-premises" is narrower than Microsoft's current scope [1]; (c) "identity security score 0 to 100" on a dashboard: current product shows assessments in Microsoft Secure Score [11]; (d) "reset password" response: current action is force password change [8]; (e) advanced hunting "in Sentinel": it is in the Defender portal, Sentinel is optional [12]. Honeytoken path "Settings > Identities" confirmed [6].
- Boundaries: cloud sign-in risk is unit 14 (Entra ID Protection), PIM is unit 16, tiering only linked via entity.
- Our recommendations, not from a source: use v2 on non-DC identity servers until v3 for them is GA; exclusion register; the two worked examples (illustrative); KRBTGT double reset sourced to Microsoft's forest recovery guide [14] in Round A.
- Volatile: sensor v3 scope and preview status, v2 restrictions for new workspaces, alert names during the unified alert transition, license bundles. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of iZFWBQ6DO0Q and 12 sources opened today with WebFetch (all Microsoft Learn). No pre-written source article existed for this course. Several WebFetch answers were served from stored copies retrieved between October 27 and December 8, 2026; the page dates above are the dates shown in those copies.
- The classic alerts page [10] was read only for its first 100,000 characters; pass-the-hash, pass-the-ticket and DCShadow alert names were not in that part, so they are described generically and attributed to [1].
- Internal links: course page (3x), units 1, 3, 14 (previous, 3x), 16 (next, 2x); entities identity-threat-detection-and-response, lateral-movement, active-directory-tiering, secure-score, honeytoken-accounts, defender-for-identity, active-directory, microsoft-defender-for-endpoint, active-directory-certificate-services, mirko-peters (`data/entities.json`); episode microsoft-defender-for-identity-simply-explained (`data/sidebar_related.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,563.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Corrected: sensor v3.x does not strictly require Defender for Endpoint; Microsoft now offers a standalone onboarding package that activates v3.x "in restricted identity-only mode" (still needs Defender for Endpoint cloud connectivity). Updated takeaway, sensor table, v3 key facts, limits and FAQ; new source [13] (Activate the sensor v3.x, November 17, 2026).
- Alert names verified on the classic alerts page [10] (WebFetch, full page incl. offset): Suspected identity theft (pass-the-hash) 2017, (pass-the-ticket) 2018, Suspected overpass-the-hash attack (Kerberos) 2002, Suspected DCShadow attack (domain controller promotion) 2028 and (domain controller replication request) 2029. Lateral movement and domain dominance rows now name them and cite [10] instead of [1].
- KRBTGT: now sourced to Microsoft's forest recovery guide [14]: reset twice, wait at least the maximum ticket lifetime (10 hours by default) between resets.
- Scope (Active Directory, Entra ID, other IAM such as Okta) confirmed on [1] (July 23, 2026). Licensing list, v2 resources, time sync and v2/v3 OS split confirmed on [2]; v3 prerequisites (September 2026 CU, 3.0.10, LocalSystem, no VPN/syslog, non-DC preview) confirmed on [3].
- Trimmed a few sentences to stay under 4,600 words.
- Open: [2] still says "Microsoft 365 E5 Security"; Entra licensing now calls it Microsoft Defender Suite. Left as on the Defender for Identity page.
- Word count (`wc -w`, H1 to end of conclusion): 4,582.

### Round B: critic/SEO/expert 2026-12-08

- Licensing made consistent with unit 14: Microsoft now sells Microsoft 365 E5 Security as Microsoft Defender Suite. Takeaway, licensing table, explanatory note and FAQ updated; the Defender for Identity prerequisites page [2] (October 25, 2026) still uses the old name, which the text says. New source [15] Microsoft licensing guidance "Security Suites" ("Microsoft Defender Suite (previously Microsoft 365 E5 Security)"; Defender Suite for Business Premium also includes Defender for Identity). Business Premium note corrected: it needs the Defender Suite add-on.
- SEO: main keyword added to two H2s. Removed an editorial sentence about unconfirmed video statistics (kept in editorial notes), a duplicate limit bullet and some padding to stay under 4,600 words.
- Checked: short answer before the first H2; FAQ 6 questions; course page linked 2x; prev (unit 14) and next (unit 16) links correct.
- Open: whether "Microsoft Defender Suite FLW" replaces the F5 Security plans is not stated by Microsoft; the F5 names were kept as on [2].
- Word count (`wc -w`, H1 to end of conclusion): 4,578.
