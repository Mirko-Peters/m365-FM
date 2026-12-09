---
title: "Customer Insights Segmentation: Build Behavioral Segments"
summary: "Customer Insights segmentation that goes past demographics: combine interaction data, transactions and measures in Data and Journeys segments, with the limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [dynamics-365-customer-insights-data, dynamics-365-customer-insights-journeys, customer-segment, unified-customer-profile]
video: lVj1nlznTkg
video_title: "Dynamics 365 Customer Insights: Master Advanced Segmentation"
video_date: 2026-10-31
keypoints:
  - "Customer Insights - Data builds segments from rules on the unified customer profile and its related tables, combined with the set operators Union, Intersect and Except."
  - "Journeys interactions such as emails opened, links clicked and forms submitted are automatically available in Customer Insights - Data segments and measures."
  - "Interaction data in Customer Insights - Data is processed in batch with each system refresh, so those segments don't reflect interactions in real time."
  - "The Customer Insights - Journeys segment builder has a Behavioral tab where interactions get a time window and a frequency count."
  - "Dynamic and Expansion segments in Customer Insights - Data refresh automatically with the system refresh, weekly or monthly; static segments must be refreshed manually."
  - "Learn warns of potential performance degradation above 1,000 active segments and measures combined."
  - "Segments and measures that are unused and older than 45 days are deactivated automatically every day."
faq:
  - q: "Why does my behavioral segment show no member preview in Customer Insights - Journeys?"
    a: "Microsoft Learn states that the members preview isn't available with behavioral segments. To see the exact member count and the full member list, mark the segment as Ready to use and use it in a live journey."
  - q: "Why doesn't a Customer Insights - Data segment appear in my journey?"
    a: "Learn lists Dataverse sync as the usual cause: data sharing must be enabled under Settings > Data sharing. Check that the segment's members exist in the msdynci_segmentmembership table in Power Apps. If the segment shows 0 members, wait for the next scheduled refresh."
  - q: "Can I use a customer measure inside a Journeys segment?"
    a: "Yes, when the segment targets unified profiles from Customer Insights - Data. That requires Customer Insights - Journeys and Customer Insights - Data in the same environment, with data sharing to Dataverse enabled."
  - q: "Why did one of my segments stop refreshing?"
    a: "Customer Insights - Data deactivates unused segments every day. A segment counts as unused when no export, measure, other segment or journey uses it and it was created or updated more than 45 days ago. Deactivated segments are tagged AutoDeactivated and show the status Skipped in scheduled refreshes. An administrator can disable auto cleanup for segments that must keep running."
  - q: "How many static contacts can a Journeys segment hold?"
    a: "Learn documents up to 2,000,000 static members in total, up to 200,000 members per static group and a maximum of 10 static groups. Static members can be picked from the grid or uploaded as a CSV file and mixed with dynamic criteria."
---

Customer Insights segmentation becomes advanced when segments combine what customers do with what they buy. In Dynamics 365 Customer Insights - Data you build rules on the unified profile, its transaction tables, measures and Journeys interaction data. In Customer Insights - Journeys you add behavioral conditions with time windows and frequency counts, then use the segment in a journey.

A behavioral segment groups customers by what they did, such as opening an email, clicking a link, submitting a form or registering for an event, a set number of times within a time window. Demographic filters are easy to build and easy to report on. Two customers with the same city, job title and age can still behave completely differently, and the segment can't tell them apart. This guide shows where behavioral and transactional signals live in the current product and which limits shape the design.

## Where do you build segments in Dynamics 365 Customer Insights?

You build them in two places. Customer Insights - Data has segments under **Insights** > **Segments**. Customer Insights - Journeys has its own segment builder under **Audience** > **Segments**. Both feed journeys, but they work on different data and refresh differently.

| | Customer Insights - Data segments | Customer Insights - Journeys segments |
|---|---|---|
| Built on | Unified customer profile and related tables | Contacts, leads or unified profiles |
| Behavioral data | Journeys interactions, batch with each system refresh | **Behavioral** tab with time window and frequency |
| Transactional data | Related tables (orders, returns) and measures | Related-table attributes; customer measures when targeting unified profiles |
| Combine sets | Union, Intersect, Except between rules | Groups and subgroups with and/or, nested segments |
| Refresh | System refresh, weekly, monthly or manual | Automated by usage: every 30 minutes in active journeys (60 with behavioral data), 24 hours when unused; **Static snapshot** possible |
| Typical use | Cross-system targeting, exports, measures | Journey entry, branching, exclusion, exit by segment |

My rule of thumb: if the signal comes from a system outside marketing (ERP, web shop, support), build the segment in Customer Insights - Data. If it comes from emails, forms and events you send in Journeys, the Journeys builder is quicker.

## How do you combine behavioral and transactional data in a segment?

Create rules on related tables and join them with **AND**. In Customer Insights - Data go to **Segments** > **New** > **Build your own**. Each rule holds one or more conditions, and Learn recommends AND for conditions across different tables and OR for conditions on the same table.

For a rule on any table other than *Customer*, select **Set relationship path**. Different paths can give different results, and each rule can have its own path. When one table can't sit in a rule because of the path, add a second rule and combine both with a set operator:

- **Union** joins two groups.
- **Intersect** keeps only customers in both groups.
- **Except** keeps customers in group A that are not in group B.

Example: "frequent site visitors without a purchase this quarter" is rule A (visits) **Except** rule B (orders this quarter). Use **Project attributes** to add columns such as purchase date to the output table. This only works for tables with a one-to-many relationship to *Customer*.

Behavioral data from Journeys needs no import. Emails opened, links clicked, forms submitted, event registrations and text message interactions are automatically available in Customer Insights - Data segments and measures, provided Journeys and Data run in the same environment and Journeys contacts or leads are part of [unified profiles](https://www.m365.fm/entity/unified-customer-profile/).

## How do you build a behavioral segment in Customer Insights - Journeys?

Open **Customer Insights - Journeys** > **Audience** > **Segments**, select **+ New Segment**, pick the target audience, then open the **Behavioral** tab under **Elements**. Microsoft's example is **Email** > **Opened**: contacts who opened a specific email at least once in the past seven days.

Each interaction starts with a default time window and a frequency count. Change them with **Edit interaction**, then select the email, form or event to check. You can mix these conditions with demographic and firmographic attributes, for example everyone in one city who registered for a given event.

The members preview isn't available for behavioral segments, so you only see exact membership once the segment is marked **Ready to use** and runs in a live journey. And attribute conditions on related tables need **Track changes** enabled on that table. The Query Assist copilot suggests criteria and automates parts of segment creation, which helps when you don't know the table relationships.

## How do measures make segments more predictive?

Measures turn raw transactions into one value per customer, which a segment can then filter. Learn's example pairs total spend per customer with total returns per customer to find a group with high spend and high returns. You create measures under **Insights** > **Measures**, from scratch, from predefined templates or from Journeys interaction data.

Typical measures for behavioral targeting, as used in the video, are average order value, days since last transaction and number of interactions without a purchase. A segment such as "high engagement, low recent spend" then becomes two simple conditions instead of a spreadsheet exercise.

My recommendation: define measures first and keep segments thin. A threshold in a measure is easier to review and reuse than ten nested conditions repeated in five segments.

## Should a Customer Insights segment be static or dynamic?

Use dynamic for anything ongoing and static for a fixed list. In Customer Insights - Data, dynamic and Expansion segments refresh automatically, by default with every scheduled system refresh, or on a weekly or monthly schedule. Static segments only change when you refresh them manually. Journeys segments refresh on their own, based on usage; for a fixed audience set the refresh rate to **Static snapshot**.

A static list fits a one-off follow-up after an event or a reporting snapshot that must not change mid-process. Nurture journeys, cross-sell and churn prevention need dynamic membership. Learn recommends a daily system refresh, and a custom segment schedule must align with the system refresh, or the segment won't refresh as planned.

## What limits should you plan around?

These numbers come from Microsoft Learn and decide how many segments you can keep alive:

- Active segments and measures combined above **1,000** can degrade performance.
- Unused segments and measures older than **45 days** are deactivated automatically every day.
- Interaction data in Customer Insights - Data is **batch**, not real time. Initial ingestion can take 30 minutes to several hours in large environments.
- Journeys segments accept up to **2,000,000** static members, **200,000** per static group and **10** static groups.
- Relationship paths in Customer Insights - Data can have up to **20** hops.
- Journeys segments that no active journey uses move to a 24-hour refresh and expire after **120 days** unused.

Learn also warns that changes to unification rules can break live journeys, and recommends aligning journey quiet times with the Customer Insights - Data refresh.

## How do segments get into journeys and other tools?

A Customer Insights - Data segment reaches Journeys through Dataverse. Enable data sharing, check that members appear in the `msdynci_segmentmembership` table, then pick the segment in the journey. Journeys can also use a segment for exclusion or under **Exit criteria** > **Exit by segment**. For other systems, select **Manage exports** on the segment. If Dataverse tables are new to your team, the [Dataverse beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) explains the table model behind segment membership.

My recommendation: launch every new [segment](https://www.m365.fm/entity/customer-segment/) with a small pilot journey and check member counts against the source before you scale it.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/segments
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/segment-builder
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/segments-schedule
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/journeys-interaction-data-segments-measures
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/measures
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/service-limits
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-segments
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-build-segments
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-redesigned-segment-builder
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-ci-profile
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/auto-segment-management
