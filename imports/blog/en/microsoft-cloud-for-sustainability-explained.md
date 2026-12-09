---
title: "Microsoft Cloud for Sustainability: Dynamics 365 Sustainability"
summary: "Microsoft Cloud for Sustainability explained: Microsoft Learn now points to Dynamics 365 Sustainability, a Dataverse app to record, report and reduce emissions."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [microsoft-cloud-for-sustainability, esg, dynamics-365, dataverse, power-platform]
video: fn0_vbZIv2s
video_title: "Microsoft Cloud for Sustainability Simply Explained"
video_date: 2026-10-31
keypoints:
  - "The Microsoft Learn hub is now called Microsoft for Sustainability, and its overview and Microsoft Sustainability Manager links open the Microsoft Dynamics 365 Sustainability documentation."
  - "Dynamics 365 Sustainability helps organizations record, report and reduce emissions, water and waste impact on top of Microsoft Dataverse."
  - "Data comes in through Excel templates, Power Query guided flows and templates, data provider connectors, or manual entry."
  - "Emission factor libraries such as Defra, EPA, IEA, ADEME and EXIOBASE are loaded from the Power Platform admin center; only demo factors are loaded by default."
  - "Essentials covers Scope 1, Scope 2 and most Scope 3 categories; Premium adds Copilot (preview), what-if analysis, allocations, reporting metrics and product carbon footprint."
  - "CSRD, GRI, IFRS S1 and S2, SASB, BRSR and ASRS reporting templates are all marked as preview in Microsoft's documentation."
faq:
  - q: "Is Microsoft Sustainability Manager discontinued?"
    a: "No retirement notice appears in the current documentation. The same capabilities (data imports, calculation models, scorecards and goals, dashboards, external reporting) are documented under Microsoft Dynamics 365 Sustainability, which received releases in January, February, April and July 2026. Microsoft asks customers to stay within N-2 versions to qualify for support."
  - q: "Does Dynamics 365 Sustainability need its own Dataverse environment?"
    a: "It runs on Microsoft Dataverse and is deployed into a Power Platform environment, and both plans include a Dataverse capacity allotment. My recommendation: give it a dedicated production environment plus a sandbox, so you can test each new release before it matters in production."
  - q: "Can I use my own emission factors?"
    a: "Yes. Under Factor libraries you can create a custom library, add factors manually or import them through a data connection. Microsoft recommends this when the standard EPA, Defra or IPCC sets don't cover your calculation needs. Greenhouse gas units must belong to the Weight/mass unit group."
  - q: "Can I try it before buying?"
    a: "Yes. A trial gives you access to most Premium features for 30 days. After the trial you can convert the environment to production once you have Premium licenses."
  - q: "What happens to my data if I move from Premium to Essentials?"
    a: "Data that depends on Premium features stops being displayed but is not deleted. If you buy Premium again later, you can restore the functionality by updating the environment in the Power Platform admin center."
---

Microsoft Cloud for Sustainability is Microsoft's ESG data platform, and its core app, previously documented as Microsoft Sustainability Manager, is now documented as **Microsoft Dynamics 365 Sustainability**. It collects activity data, calculates Scope 1, 2 and 3 emissions plus water and waste, tracks goals and maps the results to reporting frameworks such as CSRD, all on Microsoft Dataverse.

If you watched the video or read older blog posts, the names may confuse you. On Microsoft Learn, the documentation hub is now titled Microsoft for Sustainability, and its overview page and its Microsoft Sustainability Manager link both open the Dynamics 365 Sustainability documentation. The name Microsoft Cloud for Sustainability no longer appears there. The idea is the same as before, but the documentation uses different names and marks many features as preview. This guide uses the current names.

## What is Microsoft Cloud for Sustainability today?

Today it is mainly one app: Dynamics 365 Sustainability, built on the Microsoft for Sustainability data model. Microsoft for Sustainability is also the current name of the Learn documentation hub. Microsoft describes the app as "an extensible solution that unifies data intelligence" and lets organizations "record, report, and reduce" emissions and water or waste impact.

Three parts matter for a buying or design decision:

- **The app** with data imports, calculation models, dashboards, scorecards and goals, and external reporting.
- **The Microsoft for Sustainability data model**, which covers shared, carbon, water and waste data plus a product carbon footprint model based on the WBCSD Pathfinder Framework. It lives in [Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) and other Dataverse apps can use it too.
- **Copilot in Dynamics 365 Sustainability**, still in preview.

| What you heard in older content | What Microsoft Learn shows now (December 2026) |
|---|---|
| Microsoft Cloud for Sustainability | Learn hub titled Microsoft for Sustainability; its overview opens the Microsoft Dynamics 365 Sustainability docs |
| Microsoft Sustainability Manager | The Learn link of that name opens Microsoft Dynamics 365 Sustainability (Essentials or Premium) |
| Value chain portal | Supplier data collection through a Power Pages template is documented as the ESG value chain solution (Premium); Learn does not describe it as a rename |
| Copilot in Sustainability Manager | Copilot in Dynamics 365 Sustainability (preview), Premium |
| Data trail report (deprecated) | Calculation data trail report (preview) |

## How does data get into Dynamics 365 Sustainability?

You choose from four documented methods. All of them land in the same data model, so units and categories line up before calculation.

1. **Excel templates** for each data type. These are the easiest start and need no connectors.
2. **Power Query**, either as a guided flow or as Power Query templates. Use this when the source is an ERP, a database or a file share that you want to refresh on a schedule. If your team already uses [Power Query in Excel](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/), the editor will look familiar.
3. **Data provider connectors.** Microsoft lists Ecolab, EcoVadis Assessments and the Emissions Impact Dashboard connector.
4. **Manual entry** for single values.

For data that sits with people, not systems, data collection sends requests to data owners. Since the April 2026 release they can bulk-upload responses with standard Excel templates. The July 2026 release added a data export job (preview) that exports activity, emissions, water and waste records to Excel.

My rule of thumb: start with Excel templates for one reporting year, then move the biggest sources (energy and fleet first) to Power Query once the categories are stable.

## How are emissions calculated?

Activity data is multiplied by emission factors through calculation models and calculation profiles. You don't write formulas for each row. The app ships with only a basic demo set of factors. You load the real libraries from the Power Platform admin center:

- Defra, EPA, IEA, NGER, ADEME, EXIOBASE, NEEFE, NGA and the Taiwan Ministry of Environment Carbon Footprint library

When none of them fits, you create a custom factor library under **Factor libraries > New**. Recent releases updated the EPA 2025 libraries and added a "Direct CO₂e (GWP=1)" option for sources such as IEA that publish CO₂-equivalent factors.

Scope 1 covers direct emissions you own or control, Scope 2 covers purchased energy, and Scope 3 covers the value chain. For supplier data, the **ESG value chain solution** collects structured answers from partners. It is Premium-only and billed by consumption.

## What is the difference between Essentials and Premium?

Both plans share the core and differ in advanced analysis and AI. Check this before you buy, because many features shown in demos are Premium-only.

| Capability | Essentials | Premium |
|---|---|---|
| Carbon, water, waste, energy, social and governance data model | Yes | Yes |
| Data ingestion, data collection, Power BI dashboards, goals | Yes | Yes |
| Scope 1 and 2, Scope 3 categories 1-9, 12, 13 | Yes | Yes |
| Scope 3 categories 10, 11, 14, 15 (calculated from activity data) | Precalculated emissions only | Yes |
| What-if analysis, static and dynamic allocations | No | Yes |
| Reporting metrics, report versioning, carbon fee | No | Yes |
| Product carbon footprint, IEA factor library | No | Yes |
| Copilot (preview) | No | Yes |
| ESG value chain solution | No | Yes, consumption-based |

A 30-day trial gives you access to most Premium features, which makes it a low-risk way to test whether you need them. If you later switch from Premium to Essentials, Premium data is hidden, not deleted.

My recommendation: decide by Scope 3 exposure. If categories 10, 11, 14 or 15 (processing and use of sold products, franchises, investments) are material for you, you need Premium or a provider that delivers precalculated numbers.

## Which reporting frameworks does it support?

External reporting maps your data to assessment templates. All of them carry a preview label:

- CSRD (May 2024 and June 2024 versions), ASRS exposure drafts and BRSR Annexures I and II, available to all users
- GRI (February 2024), IFRS S1 and S2 (June 2023) and SASB (December 2023), for Dynamics 365 Sustainability users

Alternate-standard emissions calculation (preview) lets you calculate emissions for different standards, and the calculation data trail report (preview) exports the inputs, models, factors and outputs behind a figure as CSV for auditors. Because these parts are previews, my advice is to keep the final disclosure document under your own review process and use the app as the evidence base, not as the signed report.

## What can Copilot do in Dynamics 365 Sustainability?

Copilot can analyze uploaded ESG documents, create calculation models from a description, generate emissions or CSRD preparation reports, query your data in natural language and draft answers to disclosure requirements. It is a Premium preview feature, English-only, not yet available in the Germany region, and prompts may be processed outside your region by the Azure OpenAI endpoint. EU teams should check that last point with their data protection officer first.

## How should you get started?

Map where your ESG data lives before you license anything. List each source, its owner, its format and its refresh rhythm. Then set up the company profile, region mapping and reporting years, import one year of Scope 1 and 2 data, and compare the result with your last manual calculation. If the numbers match within your tolerance, add Scope 3 and reporting templates. Plan for regular updates: since April 2026, Microsoft asks customers to stay within N-2 versions to qualify for support.

## Sources

- https://learn.microsoft.com/en-us/industry/sustainability/
- https://learn.microsoft.com/en-us/dynamics365/sustainability/
- https://learn.microsoft.com/en-us/dynamics365/sustainability/overview
- https://learn.microsoft.com/en-us/dynamics365/sustainability/get-started-plans
- https://learn.microsoft.com/en-us/dynamics365/sustainability/import-data-overview
- https://learn.microsoft.com/en-us/dynamics365/sustainability/calculate-emission-factors
- https://learn.microsoft.com/en-us/dynamics365/sustainability/data-model-overview
- https://learn.microsoft.com/en-us/dynamics365/sustainability/external-reporting/standards
- https://learn.microsoft.com/en-us/dynamics365/sustainability/copilot-overview
- https://learn.microsoft.com/en-us/dynamics365/sustainability/deploy-supported-versions
- https://learn.microsoft.com/en-us/dynamics365/sustainability/whats-new/whats-new-2026-04
- https://learn.microsoft.com/en-us/dynamics365/sustainability/whats-new/whats-new-2026-07
