---
title: "Customer Insights Journeys Emails Not Sending: Fix Consent Blocks"
summary: "Customer Insights Journeys emails not sending? Check the purpose, its enforcement model, the topic and the consent record for that exact email address."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [dynamics-365-customer-insights-journeys, dynamics-365-customer-insights, consent-management, dataverse, power-automate]
video: 9HPWyPc7GMA
video_title: "Who Killed the Customer Journey Real Time Journeys, Consent, and Power Automate Forensics in Microso"
video_date: 2026-12-05
keypoints:
  - "Customer Insights - Journeys checks consent immediately before each send, so a person can be in the segment and still not get the email."
  - "Under a restrictive purpose, a missing consent record blocks the email. Under a non-restrictive purpose, only an opt-out blocks it."
  - "A message with a topic needs valid consent for both the topic and its parent purpose. A topic opt-in can't override an opted-out purpose."
  - "Consent is stored per email address or phone number, not per contact, lead or profile."
  - "DoNotEmail and DoNotBulkEmail are ignored by default. They only count if the contact consent feature switch is on."
  - "The Disabled enforcement model skips consent checks entirely and sends even to people who opted out, so it is not a troubleshooting tool."
  - "Suppression lists and frequency caps also block emails, even when the consent record is correct."
faq:
  - q: "Does a blocked email stop the customer's journey?"
    a: "For the frequency cap, Microsoft states that the message is blocked but the person continues down the journey and may get a later message. That is why a journey can look healthy while emails are missing."
  - q: "Can I resend the email after I fix the consent record?"
    a: "The Microsoft pages listed under Sources don't describe an automatic resend of messages that were already blocked. Plan a follow-up yourself, for example a new segment of the affected people. First confirm that the Communication tab shows Will send for each address."
  - q: "Why does the email reach the contact's old address but not the new one?"
    a: "Consent belongs to the email address, not to the person. The new address has no consent record until one is created, and a restrictive purpose blocks an address without an opt-in. Collect or load consent for the new address."
  - q: "Can I delete a compliance profile, purpose or topic that causes problems?"
    a: "No. Compliance profiles, purposes and topics can't be deleted, only set to inactive. Inactive records are hidden from the email editor's consent picker, but existing journeys and messages can still rely on a deactivated compliance profile. Change the message settings or the consent value instead."
  - q: "Do SMS messages follow the same consent rules as email?"
    a: "Not by default. Commercial text messages and commercial custom channel messages always need an opt-in, while the default commercial purpose for email is non-restrictive. Text messages also ignore the DoNotEmail, DoNotBulkEmail and DoNotTrack fields."
---

When Customer Insights Journeys emails are not sending to people who are clearly in the journey, check consent first. The app sends an email only if the exact address passes the check for the message's purpose and optional topic. Typical causes are a missing opt-in under a restrictive purpose, an opt-out on the parent purpose, or a topic that is opted out or lacks its own opt-in under a restrictive purpose.

This guide covers real-time journeys in [Dynamics 365 Customer Insights - Journeys](https://www.m365.fm/entity/dynamics-365-customer-insights-journeys/). If nobody enters the journey, the trigger or segment is the problem, not consent. See [triggering real-time journeys from Dataverse changes](https://www.m365.fm/community/u/mirko-p/blog/trigger-customer-insights-real-time-journeys-from-dataverse-changes/).

## Why are Customer Insights Journeys emails not sending?

Customer Insights - Journeys emails are not sent when the final check before delivery fails for that address. Consent, the frequency cap or the suppression list can block people who are in the segment. This table is my own shortcut.

| What you see | Likely cause | Where to fix it |
|---|---|---|
| Almost everyone is blocked, few consent records exist | Restrictive purpose, no opt-in records | Load or collect consent |
| Only emails with a topic are blocked | Topic opted out, or restrictive purpose without a topic opt-in | Consent record of the topic |
| Topic is opted in, email still blocked | Parent purpose opted out, or restrictive without an opt-in | Consent record of the purpose |
| Contacts are blocked, leads are not | Feature switch evaluates DoNotEmail and DoNotBulkEmail | Contact fields or feature switch |
| Consent is opted in, commercial email still blocked | Frequency cap reached | Frequency cap settings |
| Address bounced or complained before | Suppression list | **Communication** tab (complaints can't be removed) |
| Sent and delivered, but not in the inbox | Spam filter or quarantine | Domain authentication, allowlisting |

## How do you find out why an email was blocked?

1. Select the email tile in the journey. In the analytics pane, select **View details** under **Delivery funnel** or **Delivery issues**. You see blocked and bounced messages with their reasons.
2. Pick one affected person and note the exact address used.
3. Open the contact or lead and go to the **Communication** tab. Select the compliance profile and the address.
4. Read the evaluated result for the purpose. **Will send** means the consent record and the enforcement model allow the email. **Will not send** means they block it.
5. Open the **Email header** settings and compare the **Compliance Profile**, **Purpose** and **Topic** with what you just checked.
6. If the status surprises you, check **Audit history** under the consent record's **Related** tab.

## Which consent settings block emails in Customer Insights - Journeys?

The enforcement model on the purpose decides what a missing consent record means. "Allowed" means the email passes this check; the frequency cap or suppression list can still block it.

| Enforcement model | Opted out | No record | Opted in |
|---|---|---|---|
| Restrictive | Blocked | Blocked | Allowed |
| Non-restrictive | Blocked | Allowed | Allowed |
| Disabled | Allowed | Allowed | Allowed |

By default, the commercial purpose is non-restrictive and the transactional purpose is disabled. Microsoft calls these product defaults, not legal recommendations.

Don't switch a purpose to Disabled to "test" a journey. It bypasses the consent check, so people who opted out get the email too. Several compliance profiles can share a purpose, and a change to its enforcement model affects all of them.

### Why is an opted-in topic still blocked?

A topic is a finer category under one purpose, such as a newsletter under commercial communication. A message with a topic is checked at both levels, and the topic inherits the purpose's enforcement model. If the parent purpose is opted out, the topic opt-in has no effect. If the purpose is restrictive, the address needs an opt-in record for the purpose and another one for the topic. If it is non-restrictive, a missing topic record doesn't block the email, but a topic opt-out does.

### Do "Do not email" fields on the contact matter?

Only if you turned them on. By default, real-time journeys ignore `DoNotEmail`, `DoNotBulkEmail` and `DoNotTrack`. The toggle "Check contact consent in real-time journeys" is under **Settings** > **Overview** > **Feature switches**.

With the switch on, a commercial email needs both `DoNotEmail` and `DoNotBulkEmail` to allow sending. A transactional email needs only `DoNotEmail`. The check applies to contacts, not to leads or Customer Insights - Data profiles. The preference center never updates these fields, so a customer can opt in there and stay blocked by the contact field.

## How do you fix missing consent records?

Only create opt-ins for people who gave consent.

- **On contacts or leads:** Go to **Audience** > **Consent center** and use **Load consent**. It loads only the email field defined in the audience configuration. For the commercial purpose, it creates an opt-out if Email or Bulk Email is set to *Do not Allow*.
- **In another field or system:** Use **Import from Excel** in the consent center.
- **Continuous imports or API-created contacts:** Use a [Power Automate](https://www.m365.fm/entity/power-automate/) cloud flow that creates or updates the consent record. Monitor the flow for failures.

Four details can explain why consent you collected doesn't count:

- **Shared addresses.** If several contacts share an email address, Load consent sets it to opted in only if all of them allow bulk email.
- **Old, unnormalized records.** Journeys look up consent by the normalized value, which is lowercase and without extra spaces for email. A record stored differently might not be found.
- **Business units.** With business unit scoping on, the app looks in the purpose's business unit, then in the compliance profile's. If it finds nothing in either, consent is unknown.
- **Double opt-in.** Form entries don't reach the record until the person confirms. The confirmation link is valid for 28 days.

## Why is an email still blocked when consent is correct?

The **frequency cap** blocks commercial messages above your limit. Transactional messages are always excluded. The affected people appear under delivery and interaction details, where you can export them as CSV.

The **suppression list** blocks addresses after hard bounces, after five soft bounces in a row, or after a spam complaint. On the **Communication** tab, you can remove addresses marked **On suppression list** (limited attempts), but not **Permanently blocked** ones.

## How do you prevent silent consent blocks?

Before you publish a new journey, I recommend this check:

1. Write down the purpose, topic and enforcement model of each email.
2. Check three real records: one opted in, one opted out, one without a record.
3. Confirm that the **Communication** tab shows the result you expect for each.
4. Review blocked messages on the first day after go-live.

For the journey logic itself, see [adaptive customer journeys in Dynamics 365](https://www.m365.fm/community/u/mirko-p/blog/adaptive-customer-journeys-dynamics-365-real-time/).

## Sources

- [Manage consent for email and text messages (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-email-text-consent)
- [Consent management overview (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/compliance-overview)
- [Migrate consent records (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/real-time-marketing-migrate-consent)
- [Create a consent record using a cloud flow (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/consent-record-creation)
- [How contact point values are normalized for consent (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/consent-contact-point-normalization)
- [Consent management for business units (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/real-time-marketing-consent-business-units)
- [Double opt-in in real-time journeys (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/real-time-marketing-double-opt-in)
- [Access and interpret analytics (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-analytics)
- [Frequency cap (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-frequency-cap)
- [Suppression lists (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/suppression-lists)
- [Troubleshoot email deliverability issues (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/dynamics-365/customer-insights/journeys/email/email-troubleshoot-delivery)
