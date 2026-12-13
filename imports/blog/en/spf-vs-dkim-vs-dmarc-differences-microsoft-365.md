---
title: "SPF vs DKIM vs DMARC: Differences and Why You Need All Three"
summary: "SPF vs DKIM vs DMARC: SPF lists allowed senders, DKIM signs the message, DMARC checks alignment with the visible From domain and sets the policy."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [spf, dkim, dmarc, email-spoofing, business-email-compromise, exchange-online-protection]
video: qEqGTSPPwFA
video_title: "SPF, DKIM, DMARC Explained: Stop Email Spoofing & BEC"
video_date: 2026-12-03
keypoints:
  - "SPF lists the servers allowed to send for the MAIL FROM (envelope) domain, but it never checks the From address that people see."
  - "DKIM signs key parts of a message, including the From address, so the receiver can detect changes. The signing domain doesn't have to match the From domain."
  - "DMARC passes a message when SPF or DKIM passes and aligns with the From domain, and it tells receivers what to do with failures."
  - "Microsoft 365 DKIM-signs mail from the onmicrosoft.com domain automatically, but custom domains aren't signed until you configure DKIM."
  - "A DMARC record on the parent domain covers all subdomains without their own record. SPF and DKIM need a separate setup per sending subdomain."
  - "Microsoft 365 sends DMARC aggregate reports to a valid rua address when your MX record points directly to Microsoft 365, but it never sends forensic (failure) reports."
faq:
  - q: "Can I use DMARC without DKIM?"
    a: "Technically yes, because DMARC passes when either SPF or DKIM passes and aligns. In practice it's fragile: SPF breaks on forwarding, and Microsoft Learn says DMARC needs SPF records and DKIM signing for every custom domain and subdomain you send from. Set up both before you enforce a policy."
  - q: "Does a DMARC pass guarantee a message is safe?"
    a: "No. DMARC only proves the message is allowed to use the domain in the From address. A criminal who registers a lookalike domain and authenticates it correctly passes DMARC. Microsoft 365 also runs its own implicit authentication checks and combines the results into a composite authentication (compauth) value."
  - q: "Where do I see SPF, DKIM and DMARC results for a received message?"
    a: "Open the message headers and look at the Authentication-Results header. It shows spf=, dkim= and dmarc= results, and Microsoft 365 adds compauth= with a reason code. dmarc=fail action=oreject means the sender's reject policy was applied."
  - q: "Can I manage DMARC records in the Microsoft 365 admin center?"
    a: "Only for the onmicrosoft.com domain. For custom domains, Microsoft Learn says there are no admin portals or PowerShell cmdlets to manage DMARC records, so you create the _dmarc TXT record at your DNS host."
  - q: "Why do my DMARC aggregate reports from Microsoft 365 not arrive?"
    a: "Microsoft 365 only sends aggregate reports when the recipient domain's MX record points directly to Microsoft 365. If inbound mail passes through a non-Microsoft filtering service first, those reports aren't sent. Check that the rua=mailto: address in your record is valid as well."
---

SPF vs DKIM vs DMARC comes down to three different questions. SPF asks whether the sending server is allowed to send for the envelope domain. DKIM asks whether the message was changed after it was signed. DMARC asks whether a passing SPF or DKIM domain matches the From domain people see, and tells receivers what to do when neither does.

Each standard on its own leaves a gap that attackers use for spoofing and [business email compromise](https://www.m365.fm/entity/business-email-compromise/). Only together do they stop a stranger from sending mail that shows your domain in the From line.

## Why can anyone send email as your domain?

SMTP has no built-in sender check. Every message carries two sender addresses, and nothing forces them to match:

- **MAIL FROM** (also called P1, 5321.MailFrom or envelope sender) is used between mail servers and for bounce messages.
- **From** (P2, 5322.From) is the address your mail app displays.

Microsoft Learn shows an example where the envelope sender is `dubious@proseware.com` while the From line reads "Woodgrove Bank Security". The message is still valid SMTP. That mismatch is [email spoofing](https://www.m365.fm/entity/email-spoofing/), and it's the gap SPF, DKIM and DMARC close.

## What is the difference between SPF, DKIM and DMARC?

SPF authorizes servers, DKIM proves integrity, and DMARC ties the result to the visible sender and adds a policy.

| | SPF | DKIM | DMARC |
|---|---|---|---|
| Question it answers | Is this server allowed to send for the MAIL FROM domain? | Was the signed content changed, and which domain signed it? | Does a passing SPF or DKIM domain align with the From domain? |
| DNS record | One TXT record at the domain | Public key in DNS (in Microsoft 365: two CNAMEs, selector1 and selector2) | One TXT record at `_dmarc` |
| Checks the visible From address | No | Signs it, but the signing domain can differ | Yes, through alignment |
| Survives forwarding | No | Usually, unless the message is modified | Through DKIM, or ARC |
| Covers subdomains | No, each sending subdomain needs its own | No, each sending subdomain needs its own | Yes, inherited unless overridden |
| Tells receivers what to do | Only a hard fail or soft fail | No | Yes: none, quarantine or reject |
| Sends reports | No | No | Yes, aggregate (and forensic, if the receiver supports it) |

My rule of thumb: SPF and DKIM are evidence, DMARC is the verdict. Without DMARC, receivers decide on their own what a failed check means.

## Do you need SPF, DKIM and DMARC, or is one enough?

You need all three. Each one closes a gap the others leave open:

- **SPF alone** never checks the visible From address and breaks when mail is forwarded.
- **DKIM alone** proves the message wasn't changed, but the signing domain can be any domain, including the attacker's.
- **DMARC alone** has nothing to evaluate. It only passes when SPF or DKIM passes and aligns with the From domain.

With DKIM as the forwarding-safe check, SPF as a second path, and DMARC at `p=quarantine` or `p=reject`, receivers can act on mail that fakes your exact domain in the From line. Lookalike domains are a separate problem that none of the three solves. Microsoft Learn says DMARC needs SPF records and DKIM signing for every custom domain and subdomain you send from.

## How does SPF work and where does it fall short?

SPF is a DNS TXT record that lists the servers allowed to send mail for a domain. For a domain that only sends through Microsoft 365, Microsoft recommends:

```text
v=spf1 include:spf.protection.outlook.com -all
```

Three limits matter. More than 10 DNS lookups (from `include:`, `a`, `mx`, `exists` and `redirect`) cause a permanent error. Only one SPF record per domain is allowed, and two records also return `permerror`. And SPF checks only the MAIL FROM domain, so an attacker can pass SPF with a domain they own while showing your name in From.

The video suggests starting with `~all` (soft fail). Microsoft recommends `-all` for Microsoft 365 domains because the DMARC policy is effectively ignored for SPF soft fails on messages without a DKIM signature. My recommendation: follow Microsoft and use `-all` once your sender list is complete.

## How does DKIM work and why isn't it enough?

DKIM signs key parts of a message, including the From address, with a private key. The receiver fetches the public key from DNS and checks that the signed parts are unchanged. Because the signature travels with the message, DKIM usually survives forwarding, which SPF doesn't.

The weak spot: the signing domain (`d=`) doesn't have to match the From domain. An attacker can sign with their own domain and still pass DKIM.

The Microsoft 365 trap: outbound mail from your `*.onmicrosoft.com` domain is signed automatically, but custom domains get no DKIM signing until you configure it. You publish two CNAME records (`selector1._domainkey` and `selector2._domainkey`) and enable signing in the Microsoft Defender portal under **Email & collaboration** > **Policies & rules** > **Threat policies** > **Email authentication settings** > **DKIM**. If your DNS sits on Cloudflare, set those CNAMEs to **DNS only**. If signing still uses the wrong domain, see [DKIM signs with onmicrosoft.com instead of your custom domain](https://www.m365.fm/community/u/mirko-p/blog/dkim-signs-with-onmicrosoft-domain-instead-of-custom-domain/).

## How does DMARC tie SPF and DKIM together?

DMARC doesn't run its own test. It takes the SPF and DKIM results and checks alignment: a message passes if SPF or DKIM passes **and** that domain matches the From domain. It fails only when both checks fail or don't align. Alignment is relaxed by default, so `mail.contoso.com` aligns with `contoso.com`.

The record lives at `_dmarc` and starts with `v=DMARC1`. The `p=` tag is the policy:

- `p=none`: no action. Use it for monitoring and tuning.
- `p=quarantine`: accept but mark the message, often by delivering it to the Junk Email folder.
- `p=reject`: reject the message. It's typically discarded.

`pct=` applies the policy to a share of failing mail (default 100), and `rua=mailto:` sets where aggregate reports go. Microsoft 365 sends aggregate reports but never forensic reports, even if you set `ruf=`. Keep exactly one `_dmarc` record per domain. Microsoft Learn lists duplicate records among the things to check when DMARC returns `temperror` or `permerror`.

On inbound mail, Microsoft 365 honors other domains' policies when **Honor DMARC record policy** is on: `p=reject` failures are rejected with `550 5.7.1`, and `p=quarantine` failures go to Junk Email (configurable to quarantine).

## In which order should you set up SPF, DKIM and DMARC?

Set up SPF and DKIM for every sending domain first, then publish DMARC at `p=none`, read the reports and move to `quarantine` and `reject`. Microsoft recommends stepping `pct` through 10, 25, 50, 75 and 100 and doing low-volume subdomains before the parent domain. The full enforcement path, including third-party senders, is in [Enforce a DMARC reject policy and fix third-party email failures](https://www.m365.fm/community/u/mirko-p/blog/enforce-dmarc-reject-fix-third-party-email-failures/).

My recommendation: send DMARC reports to a shared mailbox, not one admin's inbox, and check them weekly until every legitimate sender passes. Marketing tools, help desks and invoicing systems are the usual surprises. Review the records again whenever a new service starts sending as your domain.

## Sources

- https://learn.microsoft.com/defender-office-365/email-authentication-about
- https://learn.microsoft.com/en-us/defender-office-365/email-authentication-spf-configure
- https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dkim-configure
- https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure
