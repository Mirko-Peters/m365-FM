# SEO metadata

| Field | Value |
|---|---|
| Meta title | Entra Cloud Sync vs Connect Sync, Plus Domain Services (54 characters) |
| Meta description | Cloud Sync or Connect Sync? Feature limits, the 2027 Connect deadline, a safe pilot, and when legacy apps need Entra Domain Services. (133 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-cloud-sync-domain-services/` |
| Main keyword | Entra Cloud Sync vs Connect Sync |
| Search intent | Commercial investigation with a practical follow-up: "Should we use Cloud Sync or stay on Connect Sync, how do we test it safely, and what do we do with old apps that still need a Windows domain?" Audience: identity admins and architects running hybrid Active Directory tenants |
| Secondary keywords | Microsoft Entra Cloud Sync, Microsoft Entra Connect Sync, provisioning agent, Cloud Sync device sync, Cloud Sync migration tool, Entra Connect upgrade 2027, hybrid identity, Microsoft Entra Domain Services, managed domain, legacy apps LDAP Kerberos |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,556 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Entra Cloud Sync vs Connect Sync 2026". Page one shows the Microsoft Learn decision guide and "What is Microsoft Entra Cloud Sync?", a Microsoft training module, a Directions on Microsoft report, and blog comparisons (CloudThat, TechyGeeksHome).

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn decision guide (October 21, 2026) | the official feature table, readiness profiles | no pilot plan, no link to Domain Services, does not mention that Domain Services still needs Connect Sync |
| Microsoft Learn "What is Microsoft Entra Cloud Sync?" | architecture and capabilities | no limits, no hands-on order of work |
| Blog comparisons | quick tables | often outdated on device sync and Exchange writeback; rarely mention the April 7, 2027 Connect Sync deadline |

**Gaps this article fills:** It puts the current limits (150,000 objects per domain, 50,000 members per group), the guided migration tool's narrow eligibility and the April 7, 2027 Connect Sync upgrade deadline into one decision. It explains a test plan that accounts for a detail most guides skip: on-demand provisioning ignores scoping filters. And it links the sync decision to Microsoft Entra Domain Services, because Microsoft's own tutorial says Cloud Sync isn't supported with Domain Services. Tenant setup and governance (unit 2) and MFA (unit 4) are only linked.

---

# Entra Cloud Sync vs Connect Sync: Choosing Your Hybrid Sync and When You Need Domain Services

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Microsoft Entra Cloud Sync is the newer, cloud-managed way to sync users, groups and contacts from Active Directory to Entra ID, and Microsoft calls it its "strategic direction" for hybrid sync [1][2]. It now also syncs computer objects for hybrid join [7]. Connect Sync is still needed for very large domains, large groups, advanced sync rules, cross-forest references and, as of December 2026, for hybrid tenants that use Microsoft Entra Domain Services [2][15]. If none of those apply, Cloud Sync is the better default for a single-forest tenant with password hash sync. Domain Services is a separate, managed Windows domain in Azure for old apps that need LDAP, Kerberos, NTLM or Group Policy [11].

> **Key takeaways**
> - Cloud Sync runs lightweight provisioning agents on-premises and keeps all configuration in Entra ID. Several agents run active at once, so one failed server doesn't stop sync [1][3].
> - Hard numbers decide a lot: Cloud Sync supports up to 150,000 objects per AD domain and groups up to 50,000 members, as of December 2026 [2].
> - Connect Sync is not going away tomorrow, but it must be on version 2.6.84.0 or later with application-based authentication by April 7, 2027, or sync stops [10].
> - The guided migration tool only takes small, simple setups today: one forest, up to 2,000 in-scope objects, no device sync and no custom rules [9].
> - On-demand provisioning tests one user, but it ignores your scoping filters. It proves mappings, not scope [5].
> - Domain Services is one-way: data flows from Entra ID into the managed domain, never back. Cloud-only users must change their password before they can use it [13][15].

> **About this unit:** This is unit 3 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 2 covered [Entra tenant governance](https://www.m365.fm/learn/course/identity-access-professional/microsoft-entra-tenant-governance/). This unit covers how on-premises identities reach Entra ID and how old apps keep working in Azure. The next unit explains [why MFA matters](https://www.m365.fm/learn/course/identity-access-professional/why-mfa-matters/).

## Why hybrid identity sync still matters in 2026

Most long-running Windows shops still have on-premises [Active Directory](https://www.m365.fm/entity/active-directory/) for PCs, file servers and line-of-business apps. Microsoft 365 and every SaaS app behind [Entra ID](https://www.m365.fm/entity/entra-id/) need the same people as cloud identities. Sync is the bridge. Without it, you run two account lists and two offboarding processes, and you will forget one.

Microsoft has two sync engines for this bridge today:

- **Microsoft Entra Connect Sync**, the classic engine. You install a full sync server on-premises, with its own database and rule engine. All configuration lives on that server.
- **Microsoft Entra Cloud Sync**, the newer engine. You install small provisioning agents on-premises. The sync logic and configuration live in Entra ID [1].

The first video in this unit, "Microsoft Entra Cloud Sync Explained: Setup and Limits", compares a small delivery van with a heavy truck. That picture still holds in December 2026, but the van has grown. Device sync and Exchange hybrid writeback, two classic reasons to keep the truck, are now in Cloud Sync's documentation [7][8].

## How Cloud Sync works

Cloud Sync has two parts [1]:

| Component | Where it runs | What it does |
|---|---|---|
| Microsoft Entra provisioning agent | On a domain-joined Windows server or a domain controller | Keeps an outbound connection to Entra, reads Active Directory on request, applies scoping and mappings |
| Microsoft Entra provisioning service | In Entra ID | Holds the configuration, schedules sync, writes changes to Entra ID |

The agent keeps a persistent outbound connection to Microsoft through Azure Service Bus. When a sync cycle runs, the cloud service sends SCIM requests to the agent, the agent queries Active Directory, filters and transforms the data, and sends it back. Microsoft says synchronization runs on a scheduler "every two minutes" [1]. Because the connection is outbound only, you don't open inbound firewall ports.

Configuration lives in the Microsoft Entra admin center, so admins can troubleshoot "from any location without VPN access" [1]. Nobody has to remote into a sync server to see why a user didn't appear.

### Several agents, no single point of failure

With Connect Sync, one server does the work. You can keep a second server in staging mode, but switching over is a manual step. Cloud Sync supports multiple active agents on different servers. If one stops, others carry on "without configuration changes" [1][2]. Microsoft recommends three active agents for high availability [3].

### Disconnected forests

After a merger, two companies often have separate AD forests with no network path between them. Cloud Sync puts agents near each forest, and each connects outbound to the same tenant [1]. In the video, a London agent syncs London accounts and a Toronto agent syncs Toronto accounts into one Entra ID. "Disconnected Forest Support" is a Cloud Sync only feature [2].

## Cloud Sync vs Connect Sync: the feature table that decides

Microsoft's decision guide has a long comparison table [2]. These are the rows that most often decide the choice, as of December 2026:

| Capability | Connect Sync | Cloud Sync | What it means for you |
|---|---|---|---|
| Users, groups, contacts | Yes | Yes | Parity for the basics |
| Disconnected forests | No | Yes | Mergers without forest trusts |
| Multiple active instances | No | Yes | Automatic failover |
| Objects per AD domain | Unlimited | 150,000 | Large domains stay on Connect Sync for now |
| Group size | 250,000 members | 50,000 members | Check your biggest groups first |
| Password hash sync | Yes | Yes | Parity |
| Password writeback | Yes | Yes | Parity for self-service password reset |
| Pass-through authentication and AD FS setup | Yes | No | Cloud Sync doesn't configure them; they keep working but are managed separately |
| Device sync for hybrid join | Yes | Yes | Enable separately in Cloud Sync |
| Exchange hybrid attributes | Yes | Yes | Writeback supported, see below |
| Advanced sync rules | Yes | No | Cloud Sync uses an expression builder instead |
| Attribute-based filtering | Yes | Limited | OU filtering works in both |
| Cross-forest references, merging attributes from several domains | Yes | No | Complex multi-forest designs stay on Connect Sync |
| Group provisioning to AD | No | Yes | Cloud-to-AD groups only in Cloud Sync |
| On-demand provisioning | No | Yes | Test one user before a full cycle |
| Device writeback | Yes | No | Microsoft replaced it with Cloud Kerberos Trust |

Microsoft writes that "new identity and synchronization features are being developed primarily on the Cloud Sync platform" [2]. Staying on Connect Sync means a stable engine with fewer new features.

### The 2026 changes: devices and Exchange

The video lists two 2026 additions. Here is where they stand in the documentation on December 8, 2026:

- **Device sync.** Cloud Sync can now sync AD computer objects so they become [Microsoft Entra hybrid joined](https://www.m365.fm/entity/hybrid-entra-join/) [1][7]. It's off by default. You need provisioning agent 1.1.1107 or later, a service connection point (SCP) in each forest, and the Hybrid Identity Administrator role [7]. Microsoft's What's new lists it as generally available since September 2026 [18].
- **Exchange hybrid writeback.** The video says this is in public preview. The current how-to page says the scenario "is now supported in cloud sync" and lists the attributes written back [8]. The page still links to a Graph section labeled public preview, so treat the Graph route with care. Read the page for your exact scenario before you move an [Exchange hybrid](https://www.m365.fm/entity/exchange-hybrid-deployment/) setup.

### The Connect Sync deadline you can't ignore

If you stay on Connect Sync, keep it current. Microsoft's version history page carries a banner: upgrade Connect Sync to version 2.6.84.0 or later and configure application-based authentication by April 7, 2027. Legacy authentication is being retired, and "synchronization services will stop working after this date" if you miss it [10]. Each 2.x version also retires 12 months after a newer version ships, and all 1.x versions are already unsupported [10]. The installer is now only available in the Microsoft Entra admin center [10].

Microsoft is also notifying some tenants about Cloud Sync migration windows. The migration tool page says eligible organizations get a tenant-specific notification with a deadline. It warns that Connect Sync version retirement, authentication changes and Cloud Sync migration "can have different timelines" [9]. Check your message center and admin center notifications rather than relying on a date from a blog.

## Which engine fits your tenant

Turn the table into a short checklist. Answer each question for your environment and write the answer down.

| Question | If the answer is yes | Lean toward |
|---|---|---|
| Do you have more than 150,000 objects in one AD domain? | Cloud Sync is over its limit | Connect Sync |
| Do any synced groups have more than 50,000 members? | Cloud Sync is over its limit | Connect Sync |
| Do you rely on custom sync rules, attribute merges across forests or reconciliation? | Cloud Sync has no equivalent | Connect Sync |
| Do you use Entra Domain Services with on-premises users? | Microsoft's tutorial says Cloud Sync isn't supported there | Connect Sync |
| Do you have disconnected forests after a merger? | Only Cloud Sync supports them | Cloud Sync |
| Do you want sync to survive the loss of one server without manual failover? | Cloud Sync has active-active agents | Cloud Sync |
| Do you need to provision cloud groups back into AD for old apps? | Only Cloud Sync does this | Cloud Sync |
| Do you use pass-through authentication or AD FS? | Both keep working, but Cloud Sync won't configure them | Either; plan separately |

Microsoft's "ready for immediate migration" profile: under the size limits, password hash sync (or PTA and AD FS managed separately), OU-based filtering, and a single forest or connected forests [2].

You can also run both during a pilot. Microsoft's manual pilot tutorial has one warning that many blog guides get wrong: don't remove the pilot OU from Connect Sync's scope. Removing it can delete references such as group memberships. Keep the objects in scope and add the documented `cloudNoFlow` and `JoinNoFlow` rules so Connect Sync stops writing them [17].

## Prerequisites and setup

Before you install anything, check the prerequisites page [3]. As of December 2026:

- A domain-joined server running Windows Server 2016, 2019, 2022 or 2025 with at least 4 GB RAM and .NET 4.7.1 or later. Microsoft recommends Windows Server 2025 or 2022. Server Core isn't supported.
- TLS 1.2 enabled on the agent server before installation.
- Domain Admin or Enterprise Admin credentials during setup, to create the group managed service account (gMSA) the agent runs as. It appears as `domain\provAgentgMSA$`.
- The AD schema must include the `msDS-ExternalDirectoryObjectId` attribute (Windows Server 2016 schema or later).
- Treat the agent server as tier 0. Installing the agent on a domain controller is supported.
- Correct AD sites and DNS, because the agent uses normal domain controller discovery.

Then, in the admin center [4]:

1. Sign in to the Microsoft Entra admin center as at least a Hybrid Identity Administrator.
2. Go to **Entra ID** > **Entra Connect** > **Cloud sync**.
3. Download and install the provisioning agent on at least two servers. Install a third for production if you follow Microsoft's high-availability advice [3].
4. Create a new **AD to Microsoft Entra ID** configuration, pick your domain and decide whether to enable password hash sync.
5. Under **Scoping filters**, choose **All users**, **Selected security groups** or **Selected organizational units** [4].
6. Under **Properties**, set a notification email and turn on **Prevent accidental deletions** with a threshold [4][6].
7. Leave the default attribute mappings unless you have a documented reason to change them.

### Scoping: OUs for production, groups for pilots

Microsoft's configuration page notes that nested groups don't work with group scoping, and you should "only use group scope filtering for pilot scenarios", because syncing large groups has limits [4]. Use OUs for production scope. Use a small security group for the first pilot.

### Attribute mapping

Cloud Sync ships with default mappings, and you can use expressions for simple transformations. As the video advises, keep the defaults unless there is a clear business reason. If your current Connect Sync setup has many custom rules, list them first. Each one needs either an expression, a cleanup in AD, or a reason to stay on Connect Sync.

## Testing safely: on-demand provisioning and accidental-delete protection

### On-demand provisioning

On-demand provisioning pushes one user through the configuration and shows each step: found in AD, matched in Entra ID, created or updated, and which attributes change [5].

There is a catch the video misses. In the video, a pilot group accidentally contains hundreds of users, and on-demand provisioning reveals the scope problem. Microsoft's documentation says the opposite: "When you use on-demand provisioning, the scoping filters are not applied to the user that you selected" [5]. You can provision a user who is outside your scoped OUs. So on-demand provisioning tests mappings and matching, not scope. Check scope separately, for example by comparing the member count of your scope group or OU with what you expect before you start provisioning. On-demand provisioning from AD to Entra ID also supports only user objects, not groups [5].

### Accidental-delete protection

The accidental-delete feature stops sync when a cycle would delete more objects than your threshold. The job goes into quarantine and an email goes to the address you set [6]. The status then reads **Delete threshold exceeded**, and you decide whether to allow the deletes. One detail matters: for group provisioning, the protection only prevents the group from being deleted, not its members. To protect members, set the threshold on users too [6].

### Worked example: a 1,200-user pilot

Here is how a mid-sized company with one forest, 1,200 users and Connect Sync 2.5 could approach the decision. This is an illustration, not a Microsoft procedure.

1. **Week 1, inventory.** The team lists forests, domains, the current Connect Sync version, custom sync rules, hybrid joined devices and the Exchange setup. They find two custom rules for an extension attribute and no group over 5,000 members.
2. **Week 1, urgent fix.** Several 2.5 builds are already retired and the last one, 2.5.190.0, retires on February 2, 2027 [10]. They upgrade to the latest 2.6 build and configure application-based authentication first. That removes the April 7, 2027 risk regardless of what they decide next [10].
3. **Week 2, pilot.** They install three provisioning agents, add the pilot rules to Connect Sync as the manual tutorial describes, and create a Cloud Sync configuration scoped to a pilot OU with 20 IT users [17]. They run on-demand provisioning for three users and compare attributes in Entra ID.
4. **Week 3, protection.** They set the accidental-delete threshold and an alert mailbox, then test by moving a test user out of the OU.
5. **Week 4 onward, decision.** The guided migration tool isn't an option because of the custom rules [9]. They rebuild the two rules as expressions, move OUs in waves, and keep Connect Sync installed in staging mode for two weeks after the last wave, in line with Microsoft's validation advice [9].

### The guided migration tool

Microsoft now offers a **Transition to Cloud Sync** task inside the Connect Sync wizard. It assesses your setup, creates Cloud Sync configurations, runs a provisioning check, puts Connect Sync in staging mode and activates Cloud Sync [9]. As of December 2026 its eligibility is narrow: one AD forest with no more than 2,000 in-scope objects, additive OU scoping with up to 30 containers per domain, and none of these blockers: custom sync rules, group filtering, a custom UPN, directory extensions, device sync or unsupported writeback [9]. It moves user and group sync, password hash sync, password writeback, Exchange hybrid writeback and supported OU scoping. Microsoft asks for a two-week validation period with Connect Sync still installed [9].

## Microsoft Entra Domain Services: a managed domain for legacy apps

Sync gets identities into Entra ID. It doesn't help old applications that need a classic Windows domain. The second video, "Microsoft Entra Domain Services Explained for Legacy Apps", covers this gap.

Entra ID speaks OpenID Connect, OAuth and SAML. A 15-year-old finance app looks up users over LDAP, uses Kerberos or NTLM, and expects Group Policy. Move it to an Azure VM and those needs move with it.

You have three options:

| Option | How it works | Cost of ownership |
|---|---|---|
| Keep using on-premises AD over VPN or ExpressRoute | Azure VMs join the on-premises domain across the link | The app depends on the network link and your on-premises DCs |
| Run your own domain controllers on Azure VMs | Extend your AD into Azure | You patch, monitor, back up and secure more DCs |
| Microsoft Entra Domain Services | Microsoft runs a managed domain in your Azure virtual network | Less control, much less to operate |

Microsoft describes Domain Services as managed "domain join, group policy, lightweight directory access protocol (LDAP), and Kerberos/NTLM authentication" without the need to "deploy, manage, and patch domain controllers" [11]. When you create a managed domain, Microsoft deploys two domain controllers into your chosen region as a replica set. In regions with availability zones they are spread across zones, and you can add replica sets in other regions for disaster recovery [11].

### How identity flows into the managed domain

Sync into Domain Services is one way: from Entra ID into the managed domain. Users, group memberships and credential hashes flow in automatically. Nothing flows back [13]. Microsoft says the managed domain "is largely read-only except for custom OUs that you can create". You can't change user attributes, passwords or group memberships there [13]. If a user came from on-premises AD, you manage them in AD. If they were created in Entra ID, you manage them in Entra ID.

In a hybrid tenant, the chain is: on-premises AD, then sync to Entra ID, then Entra ID to the managed domain [11][13]. Here is where the two halves of this unit meet. Microsoft's Domain Services tutorial says: "Microsoft Entra Cloud sync isn't supported with Domain Services. On-premises users need to be synced using Microsoft Entra Connect sync in order to be able to access domain-joined VMs" [15]. That tutorial was last updated in February 2025, while Cloud Sync has changed a lot since. But as of December 8, 2026, we found no newer Microsoft statement that changes it. If you plan to move to Cloud Sync and you also run Domain Services for synced users, check this with Microsoft before you migrate.

### The password hash surprise

Kerberos and NTLM need password hashes in a format that Entra ID doesn't create by default. Entra ID only starts generating them once Domain Services is enabled for the tenant [14]. The effect:

- **Cloud-only users** must change their password after Domain Services is enabled. Until they do, they can sign in to Microsoft 365 but can't sign in to a domain-joined VM or legacy app. Microsoft says the account isn't even synced to the managed domain until the password changes [13][14].
- **Synced users** need Connect Sync configured to sync the legacy hashes [14].
- **Federated users** (AD FS) without password hash sync have no current hash in Entra ID, so they can't authenticate to the managed domain [12].

As the video puts it, the account exists and works in Teams, but the legacy app refuses it. Plan a password change campaign before go-live, and set up self-service password reset first so users can do it themselves [15]. If your apps don't use NTLM or LDAP simple binds, Microsoft recommends turning off NTLM password hash sync for Domain Services [14].

### What you give up

Domain Services is a subset of AD DS, not a copy. As of December 2026, the comparison page lists these differences [12]:

| Feature | Managed domain | Self-managed AD DS |
|---|---|---|
| Domain or Enterprise Admin rights | No | Yes |
| Schema extensions | No | Yes |
| Kerberos constrained delegation | Resource-based only | Resource-based and account-based |
| LDAP write | Only for objects created in the managed domain | Yes |
| Forest trusts | Yes, with the Enterprise SKU | Yes |
| Group Policy, LDAPS, domain join, DNS | Yes | Yes |

You also can't sign in to the domain controllers. You manage the domain from a management VM joined to it, with the normal AD tools [14]. And the managed domain is "a stand-alone domain", not an extension of your on-premises domain [11]. Old apps that need schema extensions, Domain Admin rights or account-based delegation won't run there.

### SKUs and cost

You choose a SKU when you create the managed domain and can switch later [14]:

| SKU | Recommended objects | Recommended authentications per hour | Backup |
|---|---|---|---|
| Standard | Up to 25,000 | Up to 3,000 | Every five days |
| Enterprise | 25,001 to 100,000 | 3,001 to 10,000 | Every three days |
| Premium | 100,001 to 500,000 | 10,001 to 70,000 | Daily |

Microsoft calls these "recommended capacity guidance rather than enforced limits" [14]. Charges accrue per hour based on the SKU [16]. Check the Azure pricing page for your region, as prices change.

### When Domain Services fits, and when it doesn't

Microsoft lists lift-and-shift of legacy apps, cutting the VPN that only carries authentication traffic, and cloud-only companies with a single app that needs LDAP as typical cases [11]. Microsoft also says to use it "as a transitional capability", not as a general replacement for on-premises AD [11].

Choose something else when:

- The app supports SAML or OpenID Connect. Then connect it to Entra ID directly (unit 10 covers [SSO with SAML and OIDC](https://www.m365.fm/learn/course/identity-access-professional/sso-saml-oidc-explained/)).
- The app is a web app that only needs Kerberos or header-based sign-in on-premises. Entra application proxy or Private Access may be better (unit 19 covers [Global Secure Access and Private Access](https://www.m365.fm/learn/course/identity-access-professional/global-secure-access-private-access/)).
- The app needs schema extensions or Domain Admin rights. Then you need self-managed domain controllers.

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Treating "newer" as "better for us" | Large groups or custom rules break after the switch | Check the limits and rules table first [2] |
| Running one provisioning agent in production | The van has one wheel | Two agents minimum, three recommended [3] |
| Trusting on-demand provisioning to prove scope | It ignores scoping filters | Verify scope counts separately [5] |
| No accidental-delete threshold | One wrong OU change deletes hundreds of accounts | Set a threshold and an alert mailbox [6] |
| Moving Domain Services users to Cloud Sync | Microsoft's tutorial says it isn't supported | Keep Connect Sync for those users until Microsoft confirms otherwise [15] |
| Enabling Domain Services without a password plan | Cloud-only users can't sign in to legacy apps | Run a password change campaign with SSPR [13][15] |

## Limits and licensing as of December 2026

- **Cloud Sync:** 150,000 objects per domain, 50,000 members per group; Hybrid Identity Administrator role for setup [2][4].
- **Migration tool and Connect Sync:** see the limits and the April 7, 2027 deadline above [9][10].
- **Licensing:** Microsoft lists Entra Connect among the free-tier features in its licensing overview [16]. Domain Services is billed per hour by SKU in Azure [16].
- **Domain Services:** no schema extensions, no Domain Admin rights, forest trusts only with the Enterprise SKU [12].

## FAQ

### Is Entra Cloud Sync replacing Entra Connect Sync?

Microsoft calls Cloud Sync its strategic direction and develops new sync features mainly there [2]. Connect Sync is still supported, but you must upgrade to 2.6.84.0 or later with application-based authentication by April 7, 2027 [10]. Some tenants also get notices with a Cloud Sync migration window [9].

### Can I run Cloud Sync and Connect Sync at the same time?

Yes, for a pilot or a staged migration. Microsoft's manual pilot keeps the pilot OU in Connect Sync's scope and adds two custom rules so that only Cloud Sync writes those objects [17].

### Does Cloud Sync support hybrid join devices?

Yes. Device sync syncs AD computer objects so they become Microsoft Entra hybrid joined. It's off by default and needs agent version 1.1.1107 or later and an SCP in each forest [7]. The guided migration tool still treats device sync as a blocker [9].

### How many objects can Cloud Sync handle?

Up to 150,000 objects per AD domain and groups with up to 50,000 members, as of December 2026 [2]. Above that, stay on Connect Sync for now.

### Does Entra Domain Services work with Cloud Sync?

Microsoft's Domain Services tutorial says Cloud Sync isn't supported and that on-premises users need Connect Sync to use domain-joined VMs [15]. That page dates from February 2025, so confirm with Microsoft before you plan around it.

### Why can't my users sign in to a Domain Services VM?

Most often the password hashes for Kerberos and NTLM don't exist yet. Cloud-only users must change their password after Domain Services is enabled. Synced users need legacy hash sync in Connect Sync [13][14].

### Is Entra Domain Services the same as Active Directory in Azure?

No. It is a managed, stand-alone domain with a subset of AD DS features. You get no Domain Admin rights, no schema extensions and one-way sync from Entra ID [11][12][13].

## Conclusion and next steps

For most single-forest tenants with password hash sync, OU filtering and normal group sizes, Cloud Sync is now the default choice. Connect Sync remains the right engine for very large domains, large groups, complex rules and, today, hybrid tenants that use Domain Services. Whatever you choose, upgrade Connect Sync before April 7, 2027.

Next steps:

1. Open **Entra ID** > **Entra Connect** and note your Connect Sync version and any migration notice.
2. Fill in the decision table above for your environment.
3. If Cloud Sync fits, run a pilot with three agents, a pilot OU, on-demand provisioning for mappings, a separate scope check and an accidental-delete threshold.
4. List every app that still needs LDAP, Kerberos or NTLM in Azure, and decide per app: modern SSO, private access, Domain Services or your own DCs.

The next unit explains [why MFA matters](https://www.m365.fm/learn/course/identity-access-professional/why-mfa-matters/) once your identities are in Entra ID. Later, [Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/) and [sign-in troubleshooting](https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/) build on the identities you sync here. Related glossary entries: [Entra Cloud Sync](https://www.m365.fm/entity/entra-cloud-sync/), [Entra Connect](https://www.m365.fm/entity/entra-connect/), [password hash synchronization](https://www.m365.fm/entity/password-hash-synchronization/) and [Entra Domain Services](https://www.m365.fm/entity/entra-domain-services/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Entra, security and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/entra-docs GitHub repository; "last updated" is the page's ms.date.

1. What is Microsoft Entra Cloud Sync? (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/what-is-cloud-sync (S)
2. Migrate from Microsoft Entra Connect Sync to Cloud Sync: decision guide (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/connect-to-cloud-sync-decision-guide (S)
3. Prerequisites for Microsoft Entra Cloud Sync (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-prerequisites (S)
4. Configure provisioning from Active Directory to Microsoft Entra ID with Cloud Sync (last updated March 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-configure (S)
5. On-demand provisioning in Microsoft Entra Cloud Sync (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-on-demand-provision (S)
6. Microsoft Entra Cloud Sync accidental deletes (last updated April 9, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-accidental-deletes (S)
7. Configure device sync with Microsoft Entra Cloud Sync (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/device-sync (S)
8. Exchange hybrid writeback with cloud sync (last updated August 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/exchange-hybrid (S)
9. Migrate with the guided migration tool, including "Request more time to migrate" (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/migrate-connect-sync-cloud-sync-tool (S)
10. Microsoft Entra Connect: Version release history (last updated September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-version-history (S)
11. What is Microsoft Entra Domain Services? (last updated February 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/overview (S)
12. Compare Active Directory-based services in Azure (last updated June 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/compare-identity-solutions (S)
13. How objects and credentials are synchronized in a Domain Services managed domain (last updated February 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/synchronization (S)
14. Management concepts for user accounts, passwords and administration in Domain Services, including SKUs (last updated June 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/administration-concepts (S)
15. Tutorial: Create and configure a Microsoft Entra Domain Services managed domain (last updated February 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/tutorial-create-instance (S)
16. Microsoft Entra licensing (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/licensing (S)
17. Tutorial: Migrate to Microsoft Entra Cloud Sync for a synced Active Directory forest (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/tutorial-pilot-aadc-aadccp (S)
18. What's new in Microsoft Entra, September 2026 entry "General Availability - Device synchronization with Microsoft Entra Cloud Sync" (last updated December 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/whats-new (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft training module "Microsoft Entra Cloud Sync", Directions on Microsoft "Entra Cloud Sync replacing Connect Sync: what to expect" (June 27, 2026), CloudThat "Microsoft Entra Cloud Sync vs Entra Connect", TechyGeeksHome "Entra Connect vs Cloud Sync: Which Should You Use in 2026?".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 3 "Hybrid identity". Videos: OMChkLFANTU "Microsoft Entra Cloud Sync Explained: Setup and Limits" (20:31; English summary and German transcript read) and 0CI-mzhWEWE "Microsoft Entra Domain Services Explained for Legacy Apps" (17:21; English summary and German transcript read in parts).
- Video statements checked: Exchange hybrid writeback "public preview" is outdated; the how-to page [8] says supported (only the Graph route still shows a preview label). The pilot story where on-demand provisioning reveals a too-large scope group contradicts [5] (scoping filters aren't applied); corrected in text. Device sync confirmed [1][7]. Multiple agents, multi-forest, OU/group scoping, accidental deletes confirmed [1][3][4][6]. Domain Services one-way sync and password change confirmed [13][14][15].
- Open point: [15] (February 2025) says Cloud Sync isn't supported with Domain Services. No newer statement found; may change as Cloud Sync gains features. Recheck before publishing updates.
- Learn pages were read via raw.githubusercontent.com (MicrosoftDocs/entra-docs, main branch) because learn.microsoft.com blocks curl; URLs given are the published Learn URLs.
- Our recommendation, not from a source: the decision checklist wording, the worked 1,200-user example (illustrative), the common mistakes table, "verify scope counts separately".
- Volatile: Cloud Sync limits, migration tool eligibility, Connect Sync deadline (April 7, 2027), Domain Services SKUs. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summaries and German transcripts of both videos and 17 Microsoft Learn sources opened today. No pre-written source article existed for this course.
- Internal links: course page (3x), units 2 and 4 (previous and next), units 8, 9, 10, 19 (slugs from `artikel-slugs.txt`); entities active-directory, entra-id, hybrid-entra-join, exchange-hybrid-deployment, entra-cloud-sync, entra-connect, password-hash-synchronization, entra-domain-services, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,525.
- Self-check: the first draft said a pilot OU is removed from Connect Sync scope; the manual pilot tutorial [17] warns against that (reference deletes). Corrected in the coexistence paragraph, worked example and FAQ.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Domain Services with Cloud Sync: rechecked [15] (February 19, 2025, still says Cloud Sync isn't supported), the Domain Services overview and sync pages, the Cloud Sync decision guide (no Domain Services row), a code search of the entra-docs repo for Entra Domain Services in the Cloud Sync docs, What's new and a web search. No newer Microsoft statement found; article wording ("as of December 2026", confirm with Microsoft) kept.
- Exchange hybrid writeback: [8] (August 25, 2026) says "now supported in cloud sync", agent 1.1.1107.0 or later; only the Graph route links to a public preview section. Decision guide lists Exchange hybrid attributes with full support. Article correct.
- Device sync: added [18], GA in September 2026, replacing "the page doesn't call it preview".
- Connect Sync: April 7, 2027 deadline and 2.6.84.0 confirmed [10]; worked example now gives the real 2.5 retirement date (2.5.190.0 on February 2, 2027) instead of "close to retirement".
- Limits (150,000 objects, 50,000 members), migration tool limits (2,000 objects, device sync blocker) confirmed [2][9].

### Round B: critic/SEO/expert 2026-12-08

- Short answer now states the verdict for the "vs" query (Cloud Sync is the better default for a single-forest tenant with password hash sync unless a listed blocker applies) before the first H2.
- Meta title count corrected to 54. Course page linked 2x, previous and next unit links correct.
- Expert read of the feature table, prerequisites, pilot rules, deadline, Domain Services hashes and SKUs: no further corrections. Open point from Round A kept: Domain Services with Cloud Sync per the February 2025 tutorial.
- Word count (`wc -w`, H1 to end of conclusion): 4,556.
- No exam codes, no certification names, no em dashes, no YouTube links.
