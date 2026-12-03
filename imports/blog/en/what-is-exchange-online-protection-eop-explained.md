---
title: "What Is Exchange Online Protection (EOP)? Filtering Explained"
summary: "Exchange Online Protection (EOP) explained: the order in which Microsoft 365 filters mail, what the default policies do, how quarantine and ZAP work, standalone EOP, and what you only get with Defender for Office 365."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [exchange-online-protection, exchange-online, defender-for-office-365, mail-flow-rule, email-spoofing, business-email-compromise]
video: gaMfaUmCxoY
video_title: "Exchange Online Protection EOP – Simply Explained"
video_date: 2026-12-02
keypoints:
  - "EOP is included in every organization with Exchange Online mailboxes. Microsoft Learn now calls it the built-in security features for all cloud mailboxes."
  - "Mail is checked in a fixed order: connection filtering, malware, mail flow rules, then anti-spam and anti-phishing."
  - "The default anti-malware, anti-spam and anti-phishing policies apply to everyone and can't be turned off, only overridden."
  - "In the default policy, spam, phishing and bulk mail go to the Junk Email folder. High confidence phishing and malware go to quarantine."
  - "ZAP acts on mail delivered in the last 48 hours, including Deleted Items: malware and high confidence phishing go to quarantine, spam and phishing follow your anti-spam policy."
  - "Safe Links, Safe Attachments and impersonation protection are not part of EOP. They need Defender for Office 365."
faq:
  - q: "What is Exchange Online Protection?"
    a: "Exchange Online Protection (EOP) is Microsoft's cloud filtering service against spam, malware, phishing and spoofing. Microsoft Learn now calls it the built-in security features for all cloud mailboxes. It's included in every organization with Exchange Online mailboxes and works without any setup."
  - q: "Can I turn off EOP?"
    a: "No. The default anti-malware, anti-spam and anti-phishing policies apply to all recipients and can't be turned off. You can override them with the Standard or Strict preset security policies or with custom policies."
  - q: "Where does spam go by default?"
    a: "In the default anti-spam policy, spam, high confidence spam, phishing and bulk mail go to the Junk Email folder. High confidence phishing goes to quarantine. The Standard and Strict presets quarantine more of these verdicts."
  - q: "Is EOP available without Exchange Online?"
    a: "Yes. Microsoft offers the same protection as a standalone subscription for on-premises email environments, not only Exchange. It's now sold as the Built-in security add-on for on-premises mailboxes."
  - q: "Do I need Defender for Office 365 if I have EOP?"
    a: "EOP stops broad, known, volume-based attacks. Safe Links, Safe Attachments, user and domain impersonation protection and investigation tools come only with Defender for Office 365. Plan 1 is included in Microsoft 365 Business Premium and E3, Plan 2 in E5 and A5."
---

Exchange Online Protection (EOP) is the mail filter that every Microsoft 365 tenant with Exchange Online mailboxes already has. It checks incoming mail for spam, malware, phishing and spoofing and works without any setup. That's also the risk: many admins never look at its defaults or its limits. Microsoft Learn now titles it "Built-in security features for all cloud mailboxes," but PowerShell, licensing and most admins still say EOP, so this article does too.

Below: the filter order, the default settings, quarantine and ZAP, and the gaps that Defender for Office 365 fills. If you run Exchange hybrid, routing decides whether on-premises mailboxes are protected at all. That's covered in [Hybrid Mail Security Explained](https://www.m365.fm/community/u/mirko-p/blog/exchange-online-protection-and-hybrid-mail-security-explained/).

## How Exchange Online Protection filters a message

Every inbound message passes four layers in a fixed order:

1. **Connection filtering** checks the reputation of the sending server. Microsoft says most spam is rejected at this point.
2. **Anti-malware** scans the message and its attachments. Malware goes to quarantine, and by default only admins can see it.
3. **Policy filtering** runs your Exchange [mail flow rules](https://www.m365.fm/entity/mail-flow-rule/), also called transport rules.
4. **Anti-spam and anti-phishing** classify the message as bulk, spam, high confidence spam, phishing or high confidence phishing, and anti-phishing flags spoofing.

A message that passes all four is delivered. The order matters when you troubleshoot, because mail flow rules run after the malware check but before anti-spam.

My rule of thumb: find out which layer acted before you change anything. Say a vendor invoice lands in Junk Email. Check message trace first, then look for a mail flow rule or spam verdict, and only then add an allow entry. Treat every rule that skips spam filtering as a hole you need to justify.

## What the default policies do

The default anti-malware, anti-spam and anti-phishing policies apply to all recipients. You can't turn them off, but you can override them with preset security policies or custom policies. The defaults are more lenient than many admins assume:

| Setting | Default policy | Standard preset | Strict preset |
|---|---|---|---|
| Spam | Junk Email folder | Junk Email folder | Quarantine |
| High confidence spam | Junk Email folder | Quarantine | Quarantine |
| Phishing | Junk Email folder | Quarantine | Quarantine |
| High confidence phishing | Quarantine | Quarantine | Quarantine |
| Bulk email threshold (BCL) | 7 | 6 | 5 |
| Spoofed sender detected | Junk Email folder | Junk Email folder | Quarantine |
| First contact safety tip | Off | On | On |

In all three, ZAP for malware and spoof intelligence are on, and EOP honors the sender's DMARC policy: quarantine for `p=quarantine`, reject for `p=reject`. The common attachments filter is on in the presets and in new policies. In the default anti-malware policy it's on only in organizations created after December 1, 2023, so older tenants should check it.

Microsoft describes Standard as a baseline suitable for most users and Strict as a more aggressive profile for high value targets or priority users. Both work without Defender for Office 365. In the Microsoft Defender portal, you find them under **Email & collaboration** > **Policies & rules** > **Threat policies** > **Preset Security Policies**.

My recommendation: turn on Standard for all recipients and Strict for finance and executives. It moves phishing out of the Junk Email folder, where users look for lost mail.

## Quarantine and ZAP

Quarantine is where EOP holds messages instead of delivering them. Retention depends on why the message landed there:

- **Malware:** 30 days, not configurable.
- **Mail flow rule with the Quarantine action:** 30 days, not configurable.
- **Spam and phishing:** 15 days in the default anti-spam policy (configurable from 1 to 30 days), 30 days in the Standard and Strict presets.

After that, messages are permanently deleted. By default, users can view, release and delete their own spam, high confidence spam, bulk, phishing and spoofed messages. Malware, high confidence phishing and mail flow rule quarantines are for admins.

**Zero-hour auto purge (ZAP)** covers the time after delivery. When a message delivered in the last 48 hours is later identified as malicious, ZAP acts on it:

- Malware and high confidence phishing are quarantined, read or unread.
- Phishing follows the phishing action in your anti-spam policy, read or unread.
- Spam follows the spam action, but ZAP only touches spam that hasn't been read yet.

ZAP also acts on messages in Deleted Items. It's on by default and needs no extra license for mail. ZAP for Teams messages does need Defender for Office 365.

## Standalone EOP

Organizations that keep their mailboxes on-premises, on Exchange Server or another mail server, can buy the same filtering as a standalone subscription. It's now called the Built-in security add-on for on-premises mailboxes. ZAP doesn't work for those mailboxes.

## What EOP does not cover

Microsoft describes EOP as protection against broad, volume-based, known email attacks. Defender for Office 365 targets zero-day malware, phishing and business email compromise.

| Capability | EOP | Defender for Office 365 |
|---|---|---|
| Connection, spam, malware and spoof filtering | Yes | Yes |
| ZAP for email | Yes | Yes |
| Safe Attachments (detonating unknown files) | No | Plan 1 and 2 |
| Safe Links (URL check at click time) | No | Plan 1 and 2 |
| User and domain impersonation, mailbox intelligence | No | Plan 1 and 2 |
| Real-time detections, URL trace | No | Plan 1 (Plan 2: Threat Explorer) |
| Attack simulation training, automated investigation and response | No | Plan 2 |

Plan 1 is included in Microsoft 365 Business Premium and E3, Plan 2 in E5 and A5. Both are also available as add-ons.

My rule of thumb: EOP alone is enough only if nobody in your company can move money or approve payments by email. CEO and vendor fraud ([business email compromise](https://www.m365.fm/entity/business-email-compromise/)) usually carries no malware and often passes authentication, so EOP's malware and reputation checks have little to catch. If you have Business Premium or E3, check whether Plan 1 is already in your licenses.

## A short checklist

- Review mail flow rules that bypass spam filtering, and remove broad ones.
- Check the common attachments filter in the default anti-malware policy.
- Publish SPF, DKIM and DMARC for every domain. Our guide to [enforcing DMARC reject](https://www.m365.fm/community/u/mirko-p/blog/enforce-dmarc-reject-fix-third-party-email-failures/) shows how.
- Set quarantine notifications so users know when mail is held.
- Confirm which Defender for Office 365 plan your licenses include.

EOP is a solid base that already runs in your tenant. Tighten its defaults, then decide whether your risk needs Defender on top.

## Related

- [Exchange Online Protection](https://www.m365.fm/entity/exchange-online-protection/)
- [Defender for Office 365](https://www.m365.fm/entity/defender-for-office-365/)
- [Email spoofing](https://www.m365.fm/entity/email-spoofing/)

## Sources

- [Built-in security features for all cloud mailboxes (Microsoft Learn)](https://learn.microsoft.com/defender-office-365/eop-about)
- [Recommended settings for EOP and Defender for Office 365 (Microsoft Learn)](https://learn.microsoft.com/defender-office-365/recommended-settings-for-eop-and-office365)
- [Preset security policies (Microsoft Learn)](https://learn.microsoft.com/defender-office-365/preset-security-policies)
- [Quarantined email messages (Microsoft Learn)](https://learn.microsoft.com/defender-office-365/quarantine-about)
- [Find and release quarantined messages as a user (Microsoft Learn)](https://learn.microsoft.com/defender-office-365/quarantine-end-user)
- [Zero-hour auto purge (Microsoft Learn)](https://learn.microsoft.com/defender-office-365/zero-hour-auto-purge)
- [Microsoft Defender for Office 365 overview (Microsoft Learn)](https://learn.microsoft.com/defender-office-365/mdo-about)
