---
title: "Microsoft 365 Copilot Prompt Injection: What Admins Can Control"
summary: "Microsoft 365 Copilot prompt injection hides instructions in mail, files or web pages. Microsoft runs classifiers; admins add DLP, mail and web controls."
status: approved
publish: true
author: mirko-p
date: 2026-12-21
render: v2
topics: [copilot, prompt-injection, dlp, purview, defender-for-office-365, copilot-web-search]
video: Hxx6fg2jt-Y
video_title: "Microsoft 365 Copilot: The Security Risk Nobody Is Talking About"
video_date: 2026-12-12
keypoints:
  - "Prompt injection is an attack in which instructions hidden in content, not in the user's own prompt, try to steer Microsoft 365 Copilot into doing something malicious."
  - "Microsoft distinguishes direct prompt injection, typed by the user, from indirect prompt injection, hidden in files, images, code, emails or encoded text that Copilot reads."
  - "Microsoft operates the jailbreak and Responsible AI classifiers for Microsoft 365 Copilot on behalf of customers; the prompt defense documentation names no tenant switch for them."
  - "A Purview DLP policy for the Copilot location can stop Microsoft 365 Copilot and Copilot Chat from processing email received from external users (preview)."
  - "Purview DLP for Copilot cannot scan files that users upload directly into a prompt; it only checks the typed prompt text."
  - "Prompt injection attempts appear in the Copilot audit records through the JailbreakDetected flag."
  - "Copilot only reaches data the user can already open, so tight permissions limit what a successful injection can expose."
faq:
  - q: "Is prompt injection the same as a jailbreak?"
    a: "They overlap. A jailbreak is usually a direct attempt by the user to make the model ignore its rules. Indirect prompt injection is more dangerous for companies, because the instructions come from a third party through content Copilot reads, while the user only asked for a normal summary."
  - q: "Can I turn off Microsoft's prompt injection classifiers for my tenant?"
    a: "Microsoft's prompt defense documentation describes the jailbreak and Responsible AI classifiers as controls Microsoft implements and operates for customers. It names no tenant setting to switch them on or off. Your levers are the controls around them: DLP, web grounding, email protection, permissions and monitoring."
  - q: "Does blocking web search stop prompt injection?"
    a: "It removes one source of untrusted text, the public web, but not email, chats or shared files from inside or outside the company. Treat it as one layer. If you keep web search on, a DLP rule can block web search for prompts that contain sensitive information types."
  - q: "Which licenses do the Copilot DLP controls need?"
    a: "Per Microsoft Learn, the sensitivity label condition and the sensitive information type condition with the Performing Web Searches action need an E5 license in the tenant. Microsoft also notes that the availability of some prompt defenses depends on your licensing, so check each control before you plan around it."
  - q: "How long does a new Copilot DLP policy take to work?"
    a: "Microsoft states that changes to a DLP policy for the Copilot location can take up to four hours to take effect. Test with a pilot group first and do not judge a new rule in the first hour."
---

Microsoft 365 Copilot prompt injection is an attack in which instructions hidden in an email, file, chat or web page try to make Copilot leak data or act against the user. Microsoft filters these attempts with classifiers it runs for you. Admins add the other layers: Purview DLP, web grounding controls, email protection, tight permissions and audit monitoring.

The user does nothing wrong in this scenario. They ask Copilot to summarize their inbox, and one of those emails was written for the model, not for them. That is why oversharing cleanup alone does not close the risk. For the permission side, see [Copilot leaking data? Find the cause](https://www.m365.fm/community/u/mirko-p/blog/copilot-leaking-data-find-cause-fix/).

## What is prompt injection in Microsoft 365 Copilot?

[Prompt injection](https://www.m365.fm/entity/prompt-injection/) is text that tries to override what the user asked Copilot to do. Microsoft's prompt defense guidance names two kinds:

- **Direct:** the user types a prompt designed to coerce Copilot into doing something malicious.
- **Indirect:** the user's prompt refers to content that carries the malicious instructions. Per Microsoft, these can sit in text files, images, code, files or encoded text, but not in the prompt itself.

The Microsoft Security Response Center (MSRC) adds that the text can come from any source the attacker can influence: a web page, an email, a shared document or tool output.

### Why is indirect prompt injection the bigger risk?

Indirect injection needs no access to your tenant, only a way to get text in front of Copilot. An external email is enough. The model reads retrieved content and instructions in the same context, so it can mistake one for the other.

The classic payload tries to move data out. MSRC documents Markdown image exfiltration: the model is pushed to output an image link whose URL points to the attacker's server and carries the user's data. Microsoft states that it took steps to deterministically block the security impact of that exfiltration technique.

## How does Microsoft protect Microsoft 365 Copilot against prompt injection?

Microsoft runs a layered defense along the whole prompt path. You do not configure it. Microsoft's prompt defense documentation lists, among others:

- **Prompt ingress:** block list, Responsible AI classifier filtering, protected materials, and blocking of hidden Unicode instructions in copy-paste prompts
- **Grounding:** tool chain analysis that evaluates tool usage, assesses the risk of a prompt injection attack and decides whether to block or allow a request
- **Response egress:** classifier filtering on output, citations, user awareness about external content, and the user in the loop
- **Proactive:** spam, scam and suspicious content blocking, and no grounding in spam mail or chats
- **Attack response:** Microsoft operates jailbreak classifiers on behalf of customers

"User in the loop" matters. In Outlook, MSRC notes, the user must approve generated text and send the email themselves.

My rule of thumb: these layers reduce risk; they don't remove it. Microsoft's own wording is "reduce", and classifiers are probabilistic. Plan your controls as if some injections will get through.

## Which Microsoft 365 Copilot prompt injection controls can admins configure?

Admins control what untrusted content Copilot reads, what sensitive data it processes and how fast you notice an attempt.

| Control | Where | What it does against injection | Limits |
|---|---|---|---|
| Block external email processing | Purview DLP, Copilot location | Stops Microsoft 365 Copilot and Copilot Chat from processing email received from external users | Preview; not yet supported for Cowork |
| Block sensitive prompts | Purview DLP, Copilot location | Stops processing of prompts that contain sensitive information types | Preview; checks typed text only |
| Block labeled files and emails | Purview DLP, Copilot location | Keeps labeled content out of Copilot processing, so an injection cannot summarize it | Needs E5; item can still appear in citations; calendar invites not supported |
| Web search with sensitive data | Purview DLP, Copilot location | Blocks external web search as a grounding source when the typed prompt contains sensitive information types | Needs E5 |
| Web grounding on or off | Copilot admin settings | Removes the public web as an untrusted source; on by default in commercial tenants | Email and files remain |
| Prompt injection protection for email | Defender for Office 365 Plan 2 | Detects prompt injection content in inbound email before it reaches a user or an AI assistant | Needs Defender for Office 365 Plan 2 |
| Restricted Content Discovery | SharePoint | Hides sites from Copilot discovery without changing permissions | Does not fix the permissions |
| JailbreakDetected audit flag | Purview Audit | Shows detected injection attempts in Copilot audit records | Detection, not prevention |

### Should you block Copilot from processing external email?

For high-risk groups, yes. External mail is the cheapest channel for an attacker, and the DLP condition **Email is received from** > **External users** with the action **Prevent Copilot from processing content** targets exactly that. The trade-off: users lose Copilot summaries of customer and partner mail.

Apply it first to finance, HR, legal and executive assistants: they hold the data an attacker wants.

### What can Purview DLP not catch?

Microsoft documents several gaps. DLP cannot scan files uploaded directly into a prompt. In Word, Excel and PowerPoint the policy is evaluated when the file opens, so a label change mid-session applies next time. Labeled emails count only if sent on or after January 1, 2025. Changes can take up to four hours. For the full Purview setup, see [Purview DSPM for AI](https://www.m365.fm/community/u/mirko-p/blog/purview-dspm-for-ai-secure-prompts-and-grounding-data/).

## Do permissions limit what a prompt injection can expose?

Permissions set the blast radius. Microsoft states that Copilot only accesses data the user is authorized to access. An injected instruction runs with the victim's access, never more. A user who can open 40,000 overshared files gives a successful injection 40,000 files to work with.

Oversharing turns one malicious email from an annoyance into an incident. Clean up broad access to sensitive sites first.

## How do you detect prompt injection attempts in Copilot?

Microsoft's jailbreak classifiers expose signals in the Microsoft Defender portal and in Purview audit logging. Search the Copilot audit records for the Boolean `JailbreakDetected` flag and route hits to your security team. Microsoft lists Defender XDR and Microsoft Sentinel for alert investigation and [Insider Risk Management](https://www.m365.fm/community/u/mirko-p/blog/insider-risk-management-copilot-risky-ai-usage/) for risky AI usage.

In practice, one flagged attempt is noise; repeated flags on one user or from one sender domain are a campaign. Check the source mail, block the sender and review what that user's Copilot could reach.

## What should admins do first?

1. **Shrink the blast radius.** Clean up oversharing on sensitive sites and use Restricted Content Discovery where cleanup takes longer.
2. **Cut untrusted input for high-risk users.** Block Copilot processing of external email for finance, HR, legal and executive assistants, and decide whether web grounding stays on.
3. **Keep sensitive data out.** Add DLP rules for sensitivity labels and sensitive information types.
4. **Watch the signals.** Route `JailbreakDetected` audit hits to your security team and look for repeat patterns.

## Sources

- [Microsoft Copilot prompt defense in depth (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/plan/copilot-prompt-defense-in-depth)
- [Learn about using DLP to protect interactions with Microsoft 365 Copilot and Copilot Chat (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about)
- [Microsoft 365 Copilot AI security (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-ai-security)
- [How Microsoft defends against indirect prompt injection attacks (Microsoft Security Response Center)](https://www.microsoft.com/msrc/blog/2025/07/how-microsoft-defends-against-indirect-prompt-injection-attacks)
- [Secure and governed data foundation for Microsoft Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/plan/secure-govern-copilot-foundational-deployment-guidance)
