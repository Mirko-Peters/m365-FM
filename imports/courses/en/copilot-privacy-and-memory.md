# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Privacy and Memory: What It Sees and Keeps (50 characters) |
| Meta description | What Microsoft 365 Copilot sees, what it sends to Bing, what Copilot memory stores and how it differs from Windows Recall. As of December 2026. (143 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-privacy-and-memory/` |
| Main keyword | Copilot memory privacy |
| Search intent | Informational and practical: "What does Microsoft 365 Copilot do with my data, what does it remember about me, and how do I or my admin control that?" Audience: Copilot users, team leads, privacy and compliance officers, Microsoft 365 admins |
| Secondary keywords | Copilot memory, Copilot data privacy, Copilot web search privacy, enhanced personalization Copilot, delete Copilot memory, Copilot memory vs Recall, Copilot memory eDiscovery, Copilot memory retention |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,501 (`wc -w`, H1 to end of conclusion, after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft 365 Copilot memory privacy admin" and related terms. Microsoft pages fill most of the first page of results.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Copilot memory and personalization: admin overview" | 1,500 | authoritative: storage in the mailbox, retention gap, eDiscovery item class, deletion timings | admin view only, no web search, no Recall, no plain-language guidance for users |
| Zero Trust Assessment workshop guidance "Configure Microsoft 365 Copilot memory controls" (microsoft.github.io) | 400 | ties the memory decision to least privilege and data subject requests | short, no user steps, no web search or Recall, no compensating controls for the retention gap |
| support.microsoft.com "Personalize what Microsoft 365 Copilot remembers" | 900 | user steps, temporary chat, list of apps where memory applies | no admin side, no compliance facts |
| Tech Community and Message center posts on memory (2025 to 2026) | 600 to 1,200 | announcements and feature history | partly outdated, written before chat history details and current controls |

**Gaps this article fills:** no ranking page puts the three privacy questions people actually ask into one place: what Copilot sees, what leaves the Microsoft 365 boundary (web search queries, Anthropic models) and what Copilot remembers. This article does that, adds the compliance gaps of memory (no retention policies, no audit entries), a side-by-side with Windows Recall, a five-minute privacy check for users and a decision table for admins. Oversharing cleanup is left to the unit 10 article and agent governance to the unit 18 article.

---

# Copilot Memory and Privacy: What Microsoft 365 Copilot Sees, Sends and Remembers

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Microsoft 365 Copilot only shows work data you can already open, and Microsoft does not use your prompts, responses or Graph data to train foundation models [1]. Two things work differently than many people assume. Web search queries sent to Bing fall outside the Data Protection Addendum [2]. And Copilot memory, on by default in the current preview, stores saved memories and details from your chat history in a hidden mailbox folder that Purview retention policies do not cover [3]. You can review and delete memories under **Settings > Personalization**, and admins can turn memory off [3].

> **Key takeaways**
> - Copilot changes nobody's permissions. It finds faster what your permissions already allow [1].
> - Prompts, responses and retrieved data are stored under the same contractual commitments as your other Microsoft 365 content and are encrypted at rest [1].
> - Generated web search queries go to Bing with your client IP address. The DPA, HIPAA compliance and the EU Data Boundary do not apply to them [2].
> - Claude models from Anthropic are on by default in most commercial tenants outside the EU, EFTA and UK, and are excluded from the EU Data Boundary [7].
> - Copilot memory has three parts: saved memories, chat history details and custom instructions. It is in preview as of December 2026 and on by default [3].
> - Deleting a chat does not delete the saved memories that came from it [3].
> - Purview retention policies do not apply to memory, and memory actions create no audit log entries [3].
> - Windows Recall is a different feature: local screen snapshots on Copilot+ PCs, off until each user opts in [10].

> **About this unit:** This is unit 17 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers what Copilot sees, what leaves the Microsoft 365 boundary and what Copilot memory keeps. The previous unit covers [context engineering and MCP](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-context-engineering-mcp/). The next unit shows how to [control agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/).

## Three privacy questions, three different answers

Privacy worries about Copilot usually mix three questions with different answers and owners.

| Question | Short answer | Who controls it |
|---|---|---|
| What can Copilot see? | Only what you can already open [1] | Site owners and admins, through permissions |
| What leaves the Microsoft 365 boundary? | Web search queries to Bing [2], and prompts processed by Anthropic models where enabled [7] | Admins, through policies; users, through toggles |
| What does Copilot remember about me? | Saved memories, chat history details, custom instructions [3] | Users in Settings; admins through the Enhanced personalization control |

The unit's two videos cover admin privacy risks and memory vs. Recall. A few of their statements are out of date; they are flagged below.

## What Copilot sees: your permissions, nothing more

Microsoft Learn states it plainly: Copilot "only surfaces organizational data to which individual users have at least view permissions" [1]. Copilot does not get a master key to your tenant. It searches with your identity.

The catch: many people can open things they should not. A site shared with "Everyone except external users" was harmless while nobody found it. Copilot finds it in seconds. The first video makes this point well: Copilot "inherits sloppy permissions." Fixing that is a cleanup job, not a privacy setting. The [unit 10 article on Copilot permissions and business data](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/) covers the cleanup tools step by step. This article stays with what happens to your data once Copilot uses it.

**About the first video.** It says Copilot "is free in Outlook, Word, Excel, PowerPoint and OneNote." That needs context. Copilot Chat (Basic), included with eligible Microsoft 365 licenses, "can't use organizational data via Microsoft Graph," and its users "don't have access to Copilot in Word, Excel, PowerPoint, and OneNote" [11]. The [unit 1 article on which Copilot you have](https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/) explains the license tiers as of December 2026. The video's main warning still stands: wherever Copilot runs, it inherits your permission problems.

## What Microsoft commits to for prompts and responses

The Microsoft Learn page "Data, Privacy, and Security for Microsoft Copilot" (last updated November 3, 2026) holds the core commitments [1]. As of December 2026, it says:

- **No training on your data.** "Prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs, including those used by Microsoft Copilot."
- **Same commitments as your other content.** Prompts, retrieved data and responses "are processed and stored in alignment with contractual commitments with your organization's other content in Microsoft 365."
- **Encryption.** "The data is encrypted while it's stored." Microsoft 365 uses BitLocker, per-file encryption, TLS and IPsec for content at rest and in transit.
- **No human review for abuse monitoring.** Abuse monitoring with human review exists in Azure OpenAI, but "Microsoft Copilot services have opted out of it."
- **Data residency.** For EU users, "EU traffic stays within the EU Data Boundary." Customers outside the EU "may have their queries processed in the US, EU, or other regions."

Two more points on that page matter in daily work.

**Users can delete their own Copilot history.** Users "can delete their Copilot activity history, which includes their prompts and the responses Copilot returns, by going to the My Account portal" at myaccount.microsoft.com [1].

**Agents can have their own terms.** When Copilot uses an agent, Microsoft advises to "check the privacy statement and terms of use of the agent to determine how it will handle your organization's data." Admins can see an agent's permissions, data access, terms of use and privacy statement in the **Integrated apps** section of the Microsoft 365 admin center [1]. A partner agent is not automatically covered by the same commitments as Copilot itself. Unit 18 goes deeper into agent controls.

### Where prompts and responses live

Prompts and responses are stored in the user's mailbox. That is why Purview tools work on them [8]:

- **Audit.** "Prompts and responses are captured in the unified audit log," including the service where the interaction happened and references to files Copilot accessed, with their sensitivity labels.
- **Retention.** Retention policies use the location **Microsoft Copilot Experiences**. They can "automatically retain or delete user prompts and responses."
- **eDiscovery.** Admins search the user's mailbox with the condition **Type** > **Copilot activity**, or by the item class `IPM.SkypeTeams.Message.Copilot.*`.

Keep this in mind for the memory section. Chats are covered by retention and audit. Memory is not.

## The gap many people miss: web search queries

When Copilot needs current public information, it searches the web with Bing. Microsoft documents this on a separate page, "Data, privacy, and security for web search in Microsoft Copilot and Copilot Chat" (last updated November 3, 2026) [2].

### What Copilot sends to Bing

Copilot does not send your full prompt. It sends "a few words informed by the user's prompt" [2]. The query does not contain:

- your entire prompt, "unless the prompt is very short (for example, 'local weather')"
- entire emails, documents or uploaded files
- identifying information from Microsoft Entra ID, such as username, domain or tenant ID

But the query can be informed by a document you have open or name in your prompt, and Copilot "also sends the user's client IP address" so Bing can localize results [2].

### Which rules apply

This is the part many privacy reviews overlook. Prompts and responses are covered by enterprise data protection, the Data Protection Addendum (DPA) and the Product Terms, with Microsoft as a data processor. Generated web search queries are not [2]:

- "The Microsoft Products and Services Data Protection Addendum (DPA) doesn't apply to the use of generated web search queries."
- "HIPAA compliance and the EU Data Boundary don't apply to generated search queries."
- For these queries, Microsoft acts as a data controller under extra commitments in the Product Terms. The queries "aren't used to create advertising profiles or to track user behavior," "aren't shared with advertisers" and "aren't used to train generative AI foundation models."

A practical consequence: a prompt about "Project Falcon acquisition of Contoso" could send those words to Bing.

### Controls for web search

**Admins** use the policy **Allow web search in Copilot**, available only in the Cloud Policy service for Microsoft 365 [2]. It has three options:

| Option | Effect |
|---|---|
| Enabled in Microsoft Copilot and Microsoft Copilot Chat | Web search available everywhere |
| Disabled in Microsoft Copilot and Microsoft Copilot Chat | Web search off; the user toggle is dimmed |
| Disabled in Microsoft Copilot Work mode; Enabled in Microsoft Copilot Web mode and Microsoft Copilot Chat | Off for work-grounded chats, on elsewhere; "web search in Researcher and Cowork in Microsoft Copilot will be disabled" |

If the policy is not configured, web search is on, unless the policy **Allow the use of additional optional connected experiences in Office** is disabled [2]. In US government clouds (GCC and DoD), web search is off by default.

**Users** can switch it off themselves: in the Microsoft Copilot app, open **Settings** > **Personalization**, expand **Advanced** and turn off **Web search** [2]. The choice applies across Copilot clients and devices. Researcher also has its own Web search toggle in the input box.

**Compliance teams** can see the exact queries. "Web search query logging is available so that admins can perform search, audit, and eDiscovery on the exact web search queries Copilot derived from the user's prompt." The queries appear next to prompt and response in activity explorer in Purview DSPM for AI [2].

## Which AI models process your prompts

Several Copilot experiences can use models from Anthropic (Claude). The page "Anthropic models in Microsoft Online Services" (last updated November 20, 2026) sets out the rules as of December 2026 [7]:

- Claude models are "on by default for most customers in commercial cloud (excluding EU/EFTA and UK)." In the EU Data Boundary and the UK they are off by default.
- They are used in Microsoft Copilot, Researcher, Copilot Studio, Power Platform and Copilot in Microsoft 365 apps. In Microsoft Copilot, "UI indicators show when Claude models are in use."
- The Product Terms and the DPA apply, unless a model is labeled "Anthropic models with Data Retention." That variant is off by default and falls under Anthropic's own terms.
- Claude models "are currently excluded from the EU Data Boundary, and when applicable, in-country processing commitments." The general privacy page repeats this [1].

Admins with the AI Administrator or Global Administrator role control this in the Microsoft 365 admin center under **Copilot** > **Settings** > **AI providers operating as Microsoft subprocessors** [7]. Turning Anthropic off removes the Claude option for users, and "certain features may no longer be accessible."

For European organizations with strict residency rules, check this setting before rollout.

## Copilot memory: what it stores

Copilot memory lets Copilot remember facts about you across chats, such as your role, your projects or how you like answers formatted. The admin documentation (last updated November 3, 2026) describes it as follows [3].

### Three parts

| Part | What it is | How it gets there |
|---|---|---|
| Saved memories | Facts Copilot keeps about you | Copilot "automatically saves key information to its memory" from chats when the setting is on [4] |
| Chat history details | Details inferred from your past chats | Collected in the background; "dynamic," Copilot may update or discard them [3] |
| Custom instructions | Your standing preferences, for example tone and format | Written by you in Settings [3] |

Copilot memory is available "to Copilot Chat users with and without a Microsoft Copilot license" [3]. It is in preview as of December 2026 and "subject to change." According to Microsoft Support, memory applies in Copilot Chat, Copilot in Excel, Outlook, PowerPoint, Teams and Word, Copilot in Edge, Copilot Workspaces and the Learning Agent. It does not apply to Cowork, Code or Autopilot in the Copilot app [4].

For work accounts, the chat history toggle may be labeled **Chat history & work insights**. Turning it off also deletes memories based on work content [4].

### Where memory is stored

"Memories, which include saved memories, details inferred from chat history and custom instructions, are stored in the user's Exchange mailbox in a hidden folder." They "follow the same security and compliance policies as other mailbox data, such as Customer Lockbox and encryption at rest" [3].

### How deletion works

This is where most misunderstandings start. The rules differ per part [3][4]:

- **Saved memories** stay "until the end-user explicitly deletes the saved memory in Settings > Personalization." And: "Deleting a chat doesn't delete saved memories that were generated from that chat."
- **Chat history details** disappear within seven days after you delete all chats that contained a piece of information.
- **Turning off chat history** (by the user or the admin) deletes all chat history details after 30 days. Microsoft Support adds a catch: deleted memories "can return if the Chat history toggle is turned back on within 30 days" [4].
- **Custom instructions** are not removed when memory is turned off. Copilot just stops applying them.

You can also ask Copilot directly. "What do you know about me" shows what it uses. Asking it to "forget that detail" stops it from using that detail for personalization [4].

### Temporary chat

For a one-off question you do not want remembered, use **Start a new temporary chat** at the top right of the Copilot Chat page. Temporary chats "don't access or store personalized information," do not appear in chat history and cannot be referenced later [4]. They are not invisible to compliance, though. Your organization's retention policy may still keep them, and "admins can access temporary chats in Purview just like they can with regular chats" [3][4].

## The compliance gaps of Copilot memory

For privacy and compliance officers, four sentences on the admin page matter most [3]:

1. **No retention.** "Retention policies and retention labels configured in Purview by organization admins don't apply to Copilot memory." A "delete after three months" policy for Copilot interactions does not delete memories. "There are no admin controls to enforce retention rules specifically for Copilot memory."
2. **No audit trail.** "Memory and personalization actions don't generate audit log entries in Purview."
3. **No content filter.** Admins "can't restrict what type of information is added to Copilot memory."
4. **Partial eDiscovery.** Saved memories and chat history details are discoverable through eDiscovery and Microsoft Graph Explorer. Search the item class `IPM.Contact`; memory sits in the `CopilotMemory` folder. Custom instructions "aren't accessible" this way; only the user can export them.

So memory can outlive the chats it came from, and the audit log cannot show when a memory changed. For data subject requests, plan now to search memory with eDiscovery and to ask users to export custom instructions.

**About the second video.** It is a useful comparison, but three statements are out of date as of December 2026:

- It says Copilot memory stores "only what you tell it." Today Copilot saves key information automatically and infers chat history details in the background [3][4].
- It says every memory action is traceable with Purview and audit logs. Microsoft now states that memory actions create no audit log entries. eDiscovery can find saved memories, but not custom instructions [3].
- It says Microsoft ignores sensitive categories such as health or political views. We found no such statement on the current Microsoft Learn or Support pages, and the admin page says admins cannot restrict what goes into memory [3]. Do not rely on a filter you cannot verify.

The video's segment on Vision, a session-based camera and screen feature, is outside the scope of this article.

## Copilot memory vs. Windows Recall

The second video compares Copilot memory with Windows Recall, and the comparison is worth keeping because people confuse the two. Recall is a Windows feature, not part of Microsoft 365 Copilot.

| | Copilot memory | Windows Recall |
|---|---|---|
| What it stores | Saved memories, chat history details, custom instructions [3] | Periodic snapshots of your screen [10] |
| Where | Hidden folder in the user's Exchange mailbox [3] | Locally on the device, always encrypted; keys protected by the TPM and a VBS Enclave [10] |
| Default | On through the Enhanced personalization control (preview) [3] | Off; each user opts in [10] |
| Hardware | Any supported Copilot client | Copilot+ PCs only [10] |
| User control | View and delete in Settings > Personalization; temporary chat [3][4] | Pause, filter apps and websites, delete snapshots; storage limit with automatic deletion of the oldest [10] |
| Sensitive data | No admin filter for content [3] | Sensitive information filtering on by default [10] |
| Compliance | eDiscovery for saved memories; no retention policies; no audit entries [3] | Device feature; IT manages it with separate Windows policies [10] |

In short: memory is server-side and on by default; Recall is local and off by default. Memory is a decision for the Microsoft 365 and compliance team, Recall for device management.

## A five-minute privacy check for users

Do this once now and then once a month. It takes about five minutes.

- [ ] Open Copilot and ask: "What do you know about me?" Read the answer.
- [ ] Go to **Settings** > **Personalization** and review saved memories. Delete anything wrong, outdated or confidential.
- [ ] Check your custom instructions. Keep them to style, for example "short answers, US English, tables for comparisons." No customer names, no passwords, no health details.
- [ ] Decide on **Web search** under **Settings** > **Personalization** > **Advanced**. If your work is confidential and you rarely need public sources, turn it off.
- [ ] For a sensitive one-off question, use a temporary chat.
- [ ] If you want old prompts gone, delete your Copilot activity history in the My Account portal [1].
- [ ] In a regulated role, ask IT whether memory is on for you and what applies to web search.

**Rule of thumb:** do not tell Copilot anything you would not write in a work email. Memory lives in your mailbox, and your chats live there too.

## Admin decisions on Copilot privacy

Admins face five decisions. Make each on purpose and write it down.

| Decision | Options as of December 2026 | Our recommendation |
|---|---|---|
| Copilot memory | On by default; off for the tenant or for one Entra group through the Enhanced personalization control [3][5][6] | Keep on for most users. Turn off for groups whose records must follow retention rules, for example legal or HR case work |
| Web search | Enabled, disabled, or disabled in work mode only [2] | Disabled in work mode for regulated teams; enabled elsewhere |
| Anthropic models | On or off per tenant, users or groups [7] | EU and UK: decide against your data residency rules. Elsewhere: document that it is on |
| Sensitive data in prompts | DLP for the Copilot policy location; sensitive information types in prompts are in preview [9] | Pilot with one information type, for example credit card numbers |
| Labeled files | DLP with the sensitivity label condition keeps labeled content out of Copilot answers [9] | Apply to your highest label first |

### How to turn off memory

The admin page describes no switch in the Microsoft 365 admin center. The control is set through Microsoft Graph [3][5]. The resource `enhancedPersonalizationSetting` has two properties: `isEnabledInOrganization` for the whole tenant and `disabledForGroup` with the ID of a Microsoft Entra group [6]. As of December 2026, that resource is documented in the Graph beta reference [6], so test it before you script it into production.

When the control is off, users see **Custom instructions**, **Saved memories** and **Chat history** under **Settings** > **Personalization** as off and cannot turn them on [3]. Chat history details are deleted after 30 days. Saved memories and custom instructions are not deleted, only no longer used. If you need them gone, delete them through eDiscovery or ask users to remove them first.

### DLP for prompts and files

The [unit 10 article](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/) covers the DLP basics for the Copilot policy location: labeled items stay out of answers, and prompts with sensitive information types can be blocked (preview) [9]. Two details matter for privacy:

- **Block only web search.** A separate action stops the web search for such a prompt and lets Copilot answer from internal data [9]. That closes the Bing gap without blocking the answer.
- **Uploads are not scanned.** "DLP can't scan the contents of files that you upload directly into prompts" [9]. Tell users.

## Worked example: a works council asks about Copilot memory

A German manufacturer with 3,000 users plans a Copilot rollout. The works council asks three questions: does Copilot remember what employees say, can managers read it, and how long is it kept? (Illustrative example.)

**Step 1: Answer with facts.** Using the admin page [3], the team explains that memory sits in each user's mailbox, users see and delete it in Settings, managers have no view, and only admins with eDiscovery rights can search saved memories.

**Step 2: Name the gaps.** The team states openly that retention policies do not apply to memory and that memory actions are not audited [3]. That is more convincing than a vague "all covered."

**Step 3: Decide.** The company keeps memory on for most staff. For the HR and works council groups, it turns memory off through `disabledForGroup` [6]. It asks those users to delete existing saved memories first, because turning the control off does not delete them [3].

**Step 4: Add web search and models.** Because the tenant is in the EU, Claude models are off by default [7]. The team documents that it keeps them off for now. It sets web search to "Disabled in Microsoft Copilot Work mode" for HR and legal [2].

**Step 5: Communicate.** Users get the five-minute privacy check in the rollout email. The data protection officer adds the eDiscovery path for memory to the data subject request procedure.

## Common mistakes

- **Treating "Copilot respects permissions" as a privacy guarantee.** It is true [1], but it only helps if the permissions are right.
- **Assuming web search is covered by the DPA.** It is not. The queries fall under the Product Terms with Microsoft as controller [2].
- **Assuming deleted chats delete memories.** Saved memories stay until the user deletes them [3].
- **Promising retention or an audit trail for memory.** Neither exists in Purview as of December 2026 [3].
- **Turning memory off and assuming the data is gone.** Saved memories and custom instructions are kept, only unused [3].
- **Putting confidential facts in custom instructions.** eDiscovery cannot reach them, and they persist until the user changes them [3].
- **Forgetting the model setting.** In tenants outside the EU and UK, Claude models are on by default [7].

## Limits and licensing as of December 2026

- **Memory** is in preview and available to Copilot Chat users with and without a Microsoft 365 Copilot license [3]. Features and controls may change.
- **Web search controls** require the Cloud Policy service for Microsoft 365 [2].
- **DLP for prompts** with sensitive information types is in preview and rolling out [9]. Licensing for DLP and DSPM for AI follows the Microsoft 365 service descriptions; Microsoft's DLP page does not name a specific plan [9].
- **Recall** needs a Copilot+ PC and Windows Hello [10]. Microsoft announced its general availability on Copilot+ PCs on April 25, 2025, but still calls it "Recall (preview)" there and in its admin docs [12][13].
- **Anthropic models** are excluded from the EU Data Boundary [1][7].

## FAQ

### Does Microsoft 365 Copilot use my data to train AI models?

No. Microsoft states that "prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs, including those used by Microsoft Copilot" [1]. Generated web search queries are also not used to train foundation models [2].

### Does Copilot remember what I tell it?

Yes, if memory is on, which is the default in the current preview. Copilot keeps saved memories, details inferred from your chat history and your custom instructions [3]. Ask "What do you know about me" to see what it uses, and review it under **Settings** > **Personalization** [4].

### How do I delete Copilot memory?

Delete saved memories under **Settings** > **Personalization**. Deleting a chat does not delete memories created from it [3]. Turning off chat history deletes chat history details after 30 days [3]. To remove prompts and responses, delete your Copilot activity history in the My Account portal [1].

### Can my admin see my Copilot memory?

Admins with eDiscovery rights can search and export saved memories and chat history details. They are stored in the `CopilotMemory` folder of your mailbox [3]. Custom instructions are not accessible that way. Your manager has no view of your memory.

### Is Copilot web search covered by the Data Protection Addendum?

No. The DPA, HIPAA compliance and the EU Data Boundary do not apply to generated web search queries. Microsoft acts as a controller for them under the Product Terms and commits not to use them for ads, tracking or model training [2].

### How do admins turn off Copilot memory?

Through the Enhanced personalization control in Microsoft Graph, for the whole tenant or for one Microsoft Entra group [3][5][6]. Existing saved memories and custom instructions are not deleted when you turn it off [3].

### What is the difference between Copilot memory and Windows Recall?

Copilot memory stores facts from your Copilot chats in your Exchange mailbox and is on by default. Recall stores encrypted screen snapshots locally on a Copilot+ PC and is off until you opt in [3][10].

## Conclusion and next steps

Copilot sees what you can see, Microsoft does not train on your data, and your chats are stored like your mail. The real work sits in three places: clean permissions, a conscious decision on web search and models, and a clear view of memory. Memory is the newest and least governed part: useful, on by default and outside retention and audit.

**Your next steps**

- [ ] Run the five-minute privacy check on your own account today.
- [ ] Admins: decide on memory, web search and Anthropic models, and write down why.
- [ ] Compliance: add the eDiscovery path for memory to your data subject request process [3].
- [ ] Read the next unit on how to [control Copilot agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/), where memory, permissions and tools come together.
- [ ] Continue with the full [Copilot Productivity Professional course](https://www.m365.fm/learn/course/copilot-productivity-professional/).

**Further reading on m365.fm:** [Microsoft Copilot Privacy Controls: labels, permissions and audit](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/) · [Microsoft 365 Copilot memory, Work IQ and privacy](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-memory-work-iq-privacy/) · [Copilot memory vs. Windows Recall](https://www.m365.fm/community/u/mirko-p/blog/copilot-memory-vs-windows-recall-a-privacy-and-productivity-showdown/) · Glossary: [Copilot memory](https://www.m365.fm/entity/copilot-memory/) · [Windows Recall](https://www.m365.fm/entity/windows-recall/) · [EU Data Boundary](https://www.m365.fm/entity/eu-data-boundary/) · [eDiscovery](https://www.m365.fm/entity/ediscovery/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
2. Data, privacy, and security for web search in Microsoft Copilot and Copilot Chat (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/manage-public-web-access (S)
3. Copilot memory and personalization: admin overview (preview; last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-personalization-memory (S)
4. Personalize what Microsoft 365 Copilot remembers (content dated November 18, 2026). Microsoft Support. https://support.microsoft.com/topic/cba7b79a-c46f-4ca7-b46e-2fa22c563f90 (S)
5. Control enhanced personalization privacy (last updated September 15, 2026). Microsoft Learn (Microsoft Graph). https://learn.microsoft.com/graph/control-enhanced-personalization-privacy (S)
6. enhancedPersonalizationSetting resource type (beta). Microsoft Learn (Microsoft Graph). https://learn.microsoft.com/en-us/graph/api/resources/enhancedpersonalizationsetting (S)
7. Anthropic models in Microsoft Online Services (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/connect-to-ai-subprocessor (S)
8. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
9. Learn about the Microsoft 365 Copilot policy location (DLP; last updated November 10, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
10. Privacy and control over your Recall experience. Microsoft Support. https://support.microsoft.com/windows/privacy-and-control-over-your-recall-experience-d404f672-7647-41e5-886c-a3c59680af15 (S)
11. What is Microsoft Copilot? Copilot overview with license comparison (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
12. Copilot+ PCs are the most performant Windows PCs ever built, now with more AI features that empower you every day (April 25, 2025). Windows Experience Blog. https://blogs.windows.com/windowsexperience/2025/04/25/copilot-pcs-are-the-most-performant-windows-pcs-ever-built-now-with-more-ai-features-that-empower-you-every-day/ (S)
13. Manage Recall (last updated December 10, 2025). Microsoft Learn (Windows). https://learn.microsoft.com/en-us/windows/client-management/manage-recall (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 17 "Privacy and memory". Videos: 8XWScLBDfO4 (privacy risks for admins; "free in Outlook, Word ..." put into context, link to unit 1), hbBc_Y-7Axo (memory vs. Recall; three outdated claims flagged: "only what you tell it", audit trail via Purview, sensitive category filter not verifiable; Vision segment out of scope).
- Boundary to unit 10: oversharing cleanup (DAG reports, RCD, RSS) only linked. Boundary to unit 18: agent controls only linked. DLP appears here only for prompts and labeled files.
- Practical guidance without a source is our recommendation and worded as such: three-question table, five-minute check, decision table recommendations, works council example (illustrative company).
- Volatile: memory preview and controls [3][4][6], web search policy options [2], Anthropic defaults and EUDB exclusion [7], DLP prompt preview [9], Recall label ("Recall (preview)" despite the April 2025 GA announcement) [12][13].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 17 section of the big guide `microsoft-365-copilot-agents.md`, the English video summaries and the German transcript of hbBc_Y-7Axo.
- All 11 sources opened today; [11] added for the license claim in the video note. Re-verified: privacy quotes, encryption, abuse monitoring opt-out, My Account deletion, Integrated apps [1]; Bing query contents, IP, DPA/HIPAA/EUDB, three policy options, user toggle path, query logging [2]; memory parts, mailbox storage, default on, deletion timings, retention and audit gaps, eDiscovery item class and folder, temporary chats in Purview [3]. New against the big guide: user-side facts (automatic saving, "work insights" label, return of memories within 30 days, apps list, temporary chat) [4]; Graph control and properties [5][6]; Anthropic defaults, admin path, EUDB exclusion [7]; Purview retention location and eDiscovery condition [8]; DLP web-search-only action and upload limit [9].
- Internal links checked in repo data: course page (3x), units 1, 10, 16, 18; blog posts copilot-privacy-controls-labels-permissions-audit, microsoft-365-copilot-memory-work-iq-privacy, copilot-memory-vs-windows-recall-a-privacy-and-productivity-showdown (data/sidebar_related.json); entities copilot-memory, windows-recall, eu-data-boundary, ediscovery, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion, without the further-reading line): 4509.
- No exam codes, no em dashes, no YouTube links.
- Open: unit 16 article not yet published (link uses slug from the list); [10] shows no "last updated" date; [6] is a beta reference and shows no date; the GA/preview status of Recall should be rechecked against the Windows admin docs.

### Round A: fact check 2026-12-04

- Re-opened [3], [4], [5], [6], [7]. Confirmed: Claude models on by default in commercial cloud except EU/EFTA and UK (default "No users" there), excluded from the EU Data Boundary and in-country commitments, admin path and roles, "Data Retention" variant off by default [7]; memories return if the Chat history toggle is turned back on within 30 days, apps list, "Chat history & work insights" label [4]; memory preview, default on, 7 and 30 day deletion, no retention, no audit, IPM.Contact and CopilotMemory folder, Graph-only admin control [3]; `enhancedPersonalizationSetting` is documented only in the Graph beta reference ("subject to change", not supported in production) [6], as the article says.
- No corrections needed.

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line; About box aligned ("unit 17 of 20", prev 16, next 18 checked).
- Overlap with unit 10: the DLP subsection repeated unit 10's label and prompt rules; shortened to the privacy-specific points (block web search only, uploads not scanned) with a link to unit 10.
- Expert fix: Windows Recall is no longer described as preview in the limits list (released on Copilot+ PCs in 2025); the editorial "volatile" note still asks for a recheck against the Windows docs.
- Smoothed the admin-control sentence on memory. Meta title 50, description 143; FAQ 7; course page linked 2x.
- Word count (`wc -w`, H1 to end of conclusion): 4501.

### Recall status alignment 2026-12-04

- Settled during the Round A fact check of the Data Security and Compliance Professional unit 17 article: Microsoft announced general availability of Recall on Copilot+ PCs on April 25, 2025 [12], but that post and the Manage Recall page (last updated December 10, 2025) [13] still call it "Recall (preview)". The limits list now says both, in the same words as the unit 17 article `windows-recall-vs-copilot-memory`. Sources [12] and [13] opened today.

