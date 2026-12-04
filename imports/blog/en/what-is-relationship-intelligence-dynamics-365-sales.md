---
title: "What Is Relationship Intelligence in Dynamics 365 Sales?"
summary: "Relationship intelligence in Dynamics 365 Sales turns emails, meetings and calls into KPIs, a health score and who knows whom suggestions. Licenses and setup."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [dynamics-365-sales, dynamics-365-sales-insights, exchange-online, sales-opportunity, sales-lead]
video: BWjIHbe6Q-k
video_title: "Dynamics 365 Relationship Intelligence – Simply Explained"
video_date: 2026-12-01
keypoints:
  - "Relationship intelligence combines relationship analytics, a relationship health score and who knows whom suggestions."
  - "Basic insights work out of the box for Sales Hub users and update in near real time once an activity is marked complete."
  - "Enhanced insights add health, hourly investment, similar won deals and response time, need a specific Sales license and refresh every 24 hours."
  - "The native Exchange integration was deprecated in April 2025. Exchange data now comes in through server-side synchronization."
  - "Microsoft says the feature must not be used for employment decisions such as compensation or seniority."
faq:
  - q: "What is relationship intelligence in Dynamics 365 Sales?"
    a: "It is a set of Sales Insights features that turns emails, meetings and phone calls on leads, contacts, accounts and opportunities into KPIs, a relationship health score and suggestions for colleagues who can introduce you to a lead or contact."
  - q: "Is who knows whom included in Sales Enterprise?"
    a: "Not on Microsoft's pricing comparison. Sales Enterprise includes relationship analytics with included capacity only, Sales Premium includes relationship analytics and who knows whom, and Sales Professional includes neither. Confirm against the current licensing guide."
  - q: "How often is the relationship health score updated?"
    a: "Basic KPIs update in near real time when a related activity is marked complete in Dynamics 365. Enhanced KPIs, which include relationship health, update every 24 hours. A change to the health score grading can take up to 24 hours to apply."
  - q: "Does relationship intelligence still read Exchange mail directly?"
    a: "No. Microsoft deprecated the native Exchange integration for relationship intelligence in April 2025. To use Exchange emails and meetings, enable server-side synchronization. Otherwise insights use only data stored in Dynamics 365."
  - q: "How many colleagues does who knows whom suggest?"
    a: "The widget shows up to five colleagues who have communicated with the lead or contact. Basic suggestions rank by email and appointment frequency, so a colleague who only phoned the person will not appear."
---

Relationship intelligence in Dynamics 365 Sales is a set of Sales Insights features that reads the emails, meetings and calls attached to your leads, contacts, accounts and opportunities. It turns them into KPIs, a relationship health score and suggestions for colleagues who can introduce you. It answers a question the timeline cannot: is the customer still talking to us?

The feature is current, but one part changed. Effective April 2025, Microsoft deprecated the native Exchange integration for relationship intelligence. If you want insights from Exchange emails and meetings, you now need server-side synchronization for Exchange. Without it, insights use only emails and data stored in Dynamics 365.

## What does relationship intelligence in Dynamics 365 Sales include?

Microsoft groups three capabilities under the name:

- **Relationship analytics.** Graphical KPIs and a 60-day activity history for contacts, accounts, leads and opportunities.
- **Relationship health.** An enhanced widget with the overall health and its recent trend for contacts, leads and opportunities. Microsoft's overview also lists health on opportunity forms, list views and charts.
- **Who knows whom.** Up to five colleagues who have communicated with the lead or contact, with a **Get introduced** button that sends a template email (the button appears only when server-side sync is set up).

## Basic vs enhanced insights: what is the difference?

Basic insights work out of the box and update in near real time. Enhanced insights add more widgets and, with server-side sync, Exchange data. They refresh every 24 hours and depend on the license and admin setup, not on a seller switch.

| | Basic insights | Enhanced insights |
|---|---|---|
| Setup | None, available out of the box in all regions for Sales Hub users | Admin enables relationship intelligence, specific Sales license required |
| Data source | Emails and appointments in Dynamics 365 | Dynamics 365 plus Exchange, if server-side sync is configured |
| KPI refresh | Near real time, when a related activity is marked complete | Every 24 hours |
| Extra widgets | None | Relationship health, hourly investment, similar won deals, response time |
| Who knows whom | Ranks by email and appointment frequency in Dynamics 365 | Adds Exchange data. First suggestions within a day, complete after about four days. |

## Which relationship analytics KPIs should you read first?

These three:

- **Email sent/received ratio.** "By them" compares customer emails with seller emails. A low value suggests a less responsive customer. "By us" works the other way and can point at a slow seller.
- **Relationship activities.** A 60-day view of emails, meetings and calls by date and type.
- **Most contacted** (basic) or **Customer contacts and your colleagues** (enhanced). The top three active people on each side. If the decision maker is missing, that is a finding.

My rule of thumb: never read one KPI alone. A low reply ratio plus a 60-day gap is a signal. A low reply ratio with regular meetings may just mean the customer prefers calls.

## How does the relationship health score work?

Relationship health looks at activity, recency, engagement and sentiment of activities between sellers and customers. Admins tune it in three places:

1. **Activity influence.** A value from 3 to 9 per activity type. Lower means more important. To rank email above phone call above appointment, set 3, 4 and 5.
2. **Communication frequency.** How often your teams are expected to contact customers. A higher expectation makes the score stricter about recent contact.
3. **Health score grading.** The ranges for **Good**, **Fair** and **Poor**. Changing one grade's minimum adjusts the neighbor's maximum. New grading can take up to 24 hours.

**Example (my recommendation):** a team selling multi-month projects meets a buyer every few weeks, with little email in between. With a high expected communication frequency, those deals drop to Poor between meetings and sellers stop trusting the score. Set communication frequency to a lower level, and give appointments a low activity influence value (for example 3) so meetings count most.

## Which license do you need for relationship intelligence?

Basic relationship analytics is included for Sales Hub users. Enhanced insights need a specific Dynamics 365 Sales license, according to Microsoft Learn. Microsoft's pricing comparison table places the features like this:

- **Sales Professional:** neither relationship analytics nor who knows whom.
- **Sales Enterprise:** relationship analytics through the "Sales engagement" row, with included capacity only.
- **Sales Premium:** relationship analytics and who knows whom ("Advanced sales engagement"). Microsoft Learn training says enhanced who knows whom needs server-side sync and a qualifying Sales Premium license.

Microsoft also notes that Sales Insights licensing options have changed, so check the current licensing guide before you buy.

**My recommendation:** pilot with basic insights first. Buy Premium only once sellers log activities reliably, because enhanced insights can't fix missing data.

## How do you enable relationship intelligence?

An admin enables it in Sales Hub under **Sales Insights settings**, once these prerequisites are in place:

- **Advanced Sales Insights features enabled** under **Sales Insights settings**, including accepting the terms and conditions.
- **Server-side synchronization for Exchange**, if you want Exchange emails and meetings in the insights. For the mail side, see [What Is Exchange Online?](https://www.m365.fm/community/u/mirko-p/blog/what-is-exchange-online-mailboxes-mail-flow-and-limits/).
- **Seller tracking.** Sellers set **Settings > Personalization settings > Emails > Track** to **All email messages**.
- **Data location.** Office 365 data must be in a supported geography (for example EMEA: Austria, Finland, France, England, Ireland, Netherlands). Outside them, only Dynamics 365 data is used.

Then enable it: in Sales Hub, select **Change area > Sales Insights settings > Relationship insights > Overview**, select **Enable** under **Get started with Relationship Intelligence**, and **Save**. Pick an email template for introduction requests under **Who knows whom**.

## Access, privacy and admin settings

The Salesperson and Sales Manager roles see who knows whom by default. Other roles need read access on the `wkwcolleaguesforcompany`, `wkwcolleaguesforcontact` and `wkwconfig` tables.

Microsoft's terms set three limits:

- Don't use the feature for employment decisions such as compensation, rewards or seniority.
- Tell users that their communications with sellers may be monitored, recorded or stored.
- Get consent where the law requires it.

When server-side sync is on, Dynamics 365 stores the Exchange data, and that copy falls under the Dynamics 365 terms. Turning off relationship analytics hides the scores, but health data is still collected.

## Limits of relationship intelligence

- Basic who knows whom ignores phone calls and shows at most five colleagues. Every seller sees the same list.
- Enhanced KPIs lag up to a day, so yesterday's reply may not show yet.

## My rollout order

1. Fix activity tracking: sellers track all email and link activities to the right records.
2. Run basic insights for a month and see whether sellers act on them.
3. Clear privacy with your data protection officer and works council.
4. Then license and enable enhanced insights with server-side sync.

## Related

- [Dynamics 365 Sales](https://www.m365.fm/entity/dynamics-365-sales/)
- [Dynamics 365 Sales Insights](https://www.m365.fm/entity/dynamics-365-sales-insights/)

## Sources

- [Relationship intelligence overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/ri-overview)
- [Enable and configure relationship intelligence (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/enable-ri)
- [Relationship analytics and KPIs overview (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/sales/relationship-analytics-overview)
- [Relationship intelligence FAQs (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/sales/faq-relationship-intelligence)
- [Who knows whom (Microsoft Learn)](https://learn.microsoft.com/en-in/dynamics365/sales/who-knows-whom)
- [Grant access to who knows whom information (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/grant-access-wkw)
- [Configure Sales Insights features (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/intro-admin-guide-sales-insights)
- [Configure intelligence in Dynamics 365 Sales (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/configure-dynamics-365-sales/configure-intelligence)
- [Deprecations in Dynamics 365 Sales (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/deprecations-sales)
- [Dynamics 365 Sales pricing (Microsoft)](https://www.microsoft.com/dynamics-365/products/sales/pricing)
