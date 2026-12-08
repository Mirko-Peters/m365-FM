---
title: "Dynamics 365 Customer Insights Data: What the CDP Does"
summary: "Dynamics 365 Customer Insights - Data is Microsoft's customer data platform: it unifies customer records from many systems into profiles, measures and segments."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-customer-insights-data, unified-customer-profile, dynamics-365-customer-insights-journeys, dynamics-365-sales, customer-segment, churn-prediction]
video: 3ia_F2HARoY
video_title: "Dynamics 365 Customer Insights Data   Simply Explained"
video_date: 2026-11-01
keypoints:
  - "Dynamics 365 Customer Insights - Data is Microsoft's customer data platform (CDP), built on Microsoft Azure and licensed per tenant."
  - "It connects six source types, including Fabric OneLake and Azure Data Lake Delta tables, Dataverse, Azure Synapse Analytics (preview) and Power Query connectors."
  - "Unification runs in four steps: describe customer data, remove duplicates, define matching conditions and build the unified data view."
  - "Each unified profile gets a CustomerId that stays stable between runs unless profiles merge or split."
  - "Out-of-box models cover customer lifetime value, product recommendation, subscription churn, transactional churn and sentiment analysis."
  - "Customer Insights - Data prepares profiles and segments; Customer Insights - Journeys uses them to send email, SMS and push messages."
faq:
  - q: "Does Customer Insights - Data replace Dynamics 365 Sales or Customer Service?"
    a: "No. Sales and Customer Service stay the systems where people work on deals and cases. Customer Insights - Data reads their records, unifies them with other sources and can link Dataverse contacts and leads to the unified profile, so profile attributes and measures are available there."
  - q: "How much historical data do the prediction models need?"
    a: "Microsoft lists at least 12 months of transaction or subscription history, preferably two to three years. Unification must be complete with at least 1,000 profiles, or 500 for transactional churn, and required fields should have less than 20% missing values."
  - q: "Who can create a Customer Insights - Data environment?"
    a: "According to Microsoft's getting-started guide, a global tenant admin usually creates the environment in the Power Platform admin center. Creating it from inside the Customer Insights - Data app also requires the global tenant admin role."
  - q: "Why do some segments and measures stop refreshing on their own?"
    a: "Every day the system deactivates segments that aren't used in exports, measures, other segments or Journeys and were created or updated more than 45 days ago. Measures that aren't used in exports, other measures or segments and are older than 45 days are deactivated the same way. Admins can exclude a segment from this cleanup with Disable auto cleanup."
  - q: "Can I see a customer's activity timeline inside Dynamics 365 apps?"
    a: "Yes. Activities configured in Customer Insights - Data appear on the profile's Activity timeline, and Microsoft documents the Customer Insights Timeline Integration solution to show that timeline in Dynamics 365 apps."
---

Dynamics 365 Customer Insights - Data is Microsoft's customer data platform (CDP). It pulls customer records from sales, service, web, order and other systems into one place, matches records that belong to the same person, and builds a unified customer profile. Teams then use that profile for measures, predictions, segments and exports to other apps.

The typical problem it solves: sales sees an open deal, support sees two complaints, and marketing sees a webinar sign-up. All three records belong to the same customer, but nobody sees that on one screen. This guide explains what the product does, how it differs from a CRM and from Customer Insights - Journeys, and where projects usually go wrong.

## What is Dynamics 365 Customer Insights - Data?

Customer Insights - Data is a CDP that creates a 360-degree view of customers from transactional, behavioral and demographic data. Microsoft describes it as unifying customer data with operational and IoT data, enriching profiles with Microsoft and partner data, and offering prebuilt AI models.

Three terms help:

- **Customer data platform:** a system that collects customer data from many sources, links records that belong together and keeps a lasting profile that other tools can use.
- **Unified customer profile:** one record per customer, built from approved source records and identified by a CustomerId.
- **360-degree view:** one profile that shows more than one type of interaction, such as purchases, cases and web activity.

The product runs on Microsoft Azure, includes privacy, security and governance tools, and is licensed per tenant with add-on licenses for extra capacity.

## How is a CDP different from a CRM like Dynamics 365 Sales?

A CRM is where people do their daily customer work. A CDP is where records from many systems become one profile. [Dynamics 365 Sales](https://www.m365.fm/entity/dynamics-365-sales/) tracks leads, opportunities, activities and accounts. Customer Insights - Data reads those records plus service, web and order data, and does not replace any of them.

| Question | Dynamics 365 Sales (CRM) | Customer Insights - Data (CDP) | Customer Insights - Journeys |
|---|---|---|---|
| Main job | Manage deals and relationships | Unify data into profiles, measures, segments | Run messages and journeys |
| Typical user | Salesperson, sales manager | Data or CRM admin, analyst | Marketer |
| Data scope | Its own records | Many sources, including Dataverse, data lakes, Power Query | Audiences from Data plus its own interaction data |
| Output | Opportunities, quotes, activities | CustomerId, measures, predictions, segments, exports | Email, SMS, push notifications |

My rule of thumb: if the question is "who is this customer across all our systems?", it belongs in Customer Insights - Data. If it is "what do we send next?", it belongs in Journeys. If it is "how do I close this deal?", stay in the CRM. Sales teams that want deeper relationship signals inside the CRM itself should also look at [relationship intelligence in Dynamics 365 Sales](https://www.m365.fm/community/u/mirko-p/blog/what-is-relationship-intelligence-dynamics-365-sales/).

## Which data sources can Customer Insights - Data connect to?

Microsoft lists six source types: Delta tables in Fabric OneLake, Delta tables in Azure Data Lake Storage, Azure Data Lake Storage Common Data Model tables, Microsoft Dataverse, Azure Synapse Analytics (preview) and Power Query connectors.

The difference that matters is attach versus copy. Attached sources are read directly when processing runs. Power Query connectors copy data, which can delay updates, so Microsoft recommends them only when no attaching connector fits or when you need to transform data. If your Dynamics 365 data sits in Dataverse, start there. The basics are in [What is Microsoft Dataverse?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

Two documented limits: a data preparation task can run for at most three hours before it is marked failed, and incremental unification only works when every unification input is in Delta format.

## How does data unification build a unified customer profile?

Unification runs in four steps and produces one profile per customer with a CustomerId.

1. **Customer data:** select tables with profile information (name, phone, address) and map columns to types. Leave one-to-many activity data such as purchases out of this step.
2. **Deduplication:** rules find several rows for one customer inside a table and keep the best row.
3. **Matching conditions:** rules match customer records across tables, for example on email combined with name and phone.
4. **Unified data view:** decide which columns to include, exclude or merge, such as six email columns into one.

The CustomerId stays the same between runs unless profiles merge or split after data or rules change. A `PreviousCustomerId` field then records the earlier ID. My recommendation: tell downstream teams about this before they store CustomerIds in other systems.

Purchases, cases and web visits come back in as **activities**. Each activity table needs a date or datetime field and a relationship to a source customer table used in unification. The activities then appear on the profile's activity timeline.

## What can you do with measures, enrichment and predictions?

Measures turn activity into shared numbers. A measure summarizes values from unified profiles, such as total spend per customer, and you build it with the measure builder or from predefined templates. Microsoft notes that too many active measures slow refreshes and recommends weekly or monthly schedules where daily isn't needed.

Enrichment adds data from Microsoft or partner sources, for example enhanced addresses or location data from Azure Maps (preview). Several options are still in preview, so check the label before you plan on one.

The out-of-box prediction models are customer lifetime value, product recommendation, subscription churn, transactional churn and sentiment analysis. They need at least 1,000 unified profiles (500 for transactional churn) and at least 12 months of history.

My rule of thumb: treat a churn score as a reason to look at the profile, not as a verdict. An open service case can explain a drop in purchases better than any model.

## How do segments get profiles into action?

A segment is a rule-based group of customers. Dynamic segments refresh on a schedule, static segments only when you refresh them manually. A rule such as "opened a case in the last 30 days and bought nothing in 90 days" keeps the audience current without exported spreadsheets.

Activation runs three ways. **Exports** send segments to advertising platforms or full tables to Azure Data Lake Storage Gen2. **Automatic linking** connects Dataverse contacts, leads and other unified source records to their customer profile, so profile attributes and measures can be used in Sales or service apps. Linking works only in environments set up for individual customers, not business (B2B) environments. **Customer Insights - Journeys** uses segments once both apps share the same Dataverse environment and Dataverse data sharing is on.

A segment answers "who fits these rules?". It doesn't decide whether contacting them is right. Consent and access rules belong in the design from day one, not after the first campaign.

## Where do Customer Insights - Data projects usually go wrong?

Most problems come from limits that are documented but easy to miss:

- **Copied instead of attached data:** Power Query connectors copy data, which can delay updates. Attach Dataverse or Delta tables where you can.
- **Changing CustomerIds:** profiles that merge or split get a new CustomerId. Systems that stored the old ID need to read `PreviousCustomerId`.
- **Too little history for predictions:** the models need at least 12 months of history and 1,000 unified profiles (500 for transactional churn).
- **Silent cleanup:** unused segments and measures older than 45 days are deactivated. Use Disable auto cleanup for segments you still need.
- **Wrong environment type:** automatic linking to Dataverse contacts and leads doesn't work in business (B2B) environments.
- **Consent as an afterthought:** a segment shows who fits the rules, not who may be contacted.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/overview
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/get-started
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/data-sources
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/data-unification
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/activities
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/measures
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/enrichment-manage
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/predictions
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/segments
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/export-destinations
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/integrate-d365-apps
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/marketing-get-started
