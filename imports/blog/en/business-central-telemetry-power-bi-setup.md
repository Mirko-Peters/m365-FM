---
title: "Business Central Telemetry in Power BI: Setup and Reports"
summary: "Business Central telemetry in Power BI: install the free Usage or App Usage app, paste the Application Insights Application ID, sign in with OAuth2."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [dynamics-365-business-central, telemetry, application-insights, power-bi-pro, kql]
video: "Ql6oua-1_d4"
video_title: "Stop Working Blind: Business Central Telemetry & Power BI Guide"
video_date: 2026-11-21
keypoints:
  - "Microsoft offers two free, open-source Power BI apps for Business Central telemetry: Usage for environments and App Usage for extensions defined in app.json."
  - "Both Business Central telemetry apps require Power BI Pro licenses to install and use."
  - "The Power BI app connects through the Application ID from the API Access page of the Application Insights resource, not through the connection string."
  - "Keep the authentication method on OAuth2. The error that OAuth isn't supported for this data source usually means a wrong Application ID."
  - "Business Central emits telemetry in UTC, so set the Timezone parameter before reading hour-of-day charts."
  - "Once an app is connected to Application Insights, you can't go back to sample data without reinstalling the app."
  - "The Performance report flags SQL queries over 750 ms, lock waits over 15 seconds and AL methods over 10,000 ms."
faq:
  - q: "Does Business Central telemetry contain customer data?"
    a: "No. Microsoft's telemetry FAQ states that the Business Central service doesn't emit personal or customer data to Application Insights. It sends data generated while running the service, tenant-identifying data, general configuration data and usage data that isn't linkable to a user."
  - q: "What permission does someone need to see data in the Power BI app?"
    a: "Read access to the Application Insights resource. Microsoft's FAQ says to add the Reader role on the Access control (IAM) page of the resource, and you might also need the Reader role on the resource group."
  - q: "Can I keep sample data and live data in the same app?"
    a: "No. After you connect an app to Application Insights, it can't switch back to sample data. Install another copy of the app into a new workspace if you still need a demo version."
  - q: "How do I control the Azure cost of Business Central telemetry?"
    a: "Microsoft's telemetry FAQ lists sampling, a daily ingestion limit, cost threshold alerts, data collection rules and a custom endpoint as options. The workspace default retention can be set to fixed values between 30 and 730 days, and specific tables can get a different policy."
  - q: "Do I need a separate Application Insights resource for each customer?"
    a: "Microsoft's telemetry FAQ describes the benefits of a one-to-one relationship between customers or apps and Application Insights resources: you can share the Power BI app with a customer without one customer seeing another's data, at the cost of more Azure resources to manage. It recommends keeping environment and app telemetry in separate resources."
---

To see Business Central telemetry in Power BI, install the free Dynamics 365 Business Central Usage app (or the App Usage app for extensions), copy the Application ID from the API Access page of your Application Insights resource, and enter it with a lookback period under **Connect your data**. Sign in with OAuth2, and the sample data is replaced by your own environment's signals.

Business Central telemetry is the signal data the service sends to Azure Application Insights. The Power BI apps read that data and turn it into ready-made reports, so you don't have to write queries first.

Typical causes of a failed setup are the wrong ID, a missing Power BI Pro license or no read access to Azure. This guide covers the setup order, the parameters that matter and how to read the four reports.

## What do you need before you connect Business Central telemetry to Power BI?

You need an [Application Insights](https://www.m365.fm/entity/application-insights/) resource that already receives Business Central telemetry, [Power BI Pro](https://www.m365.fm/entity/power-bi-pro/) licenses for the people who use the app, and Reader access to that resource.

For an online environment, telemetry is switched on in the Business Central admin center: open **Environments**, select the environment, select **Define** (or **Modify**) in the **Telemetry** field, turn on **Enable telemetry** and paste the **Azure Application Insights Connection String**. Saving triggers an automatic restart of the environment, so plan it outside working hours.

Use the connection string, not the instrumentation key. Microsoft ended technical support for instrumentation key-based ingestion on March 31, 2025. Data still arrives, but there are no updates or support for that method.

## Which Power BI app should you install: Usage or App Usage?

Install **Dynamics 365 Business Central Usage** for environment-wide telemetry and **Dynamics 365 Business Central App Usage** for telemetry of one app or extension defined in its app.json. Both are free and open source, and both need Power BI Pro.

| | Usage app | App Usage app |
|---|---|---|
| Telemetry source | Environment-level telemetry | App/extension-level telemetry from app.json |
| Typical owner | Customer admin, partner support | Extension publisher, ISV, developer |
| Answers | How is the whole environment behaving? | How does this one extension behave? |
| Install link | aka.ms/bctelemetryreport | aka.ms/bctelemetry-isv-app |
| Filter parameter | Include list of environments | Include list of apps (appId) |
| Reports | Usage, Errors, Performance, Administration | Not described separately on Microsoft Learn |

Installing an app also creates a workspace with the same name, which is where you change its settings. The app opens with sample data by default.

My recommendation: customers start with the Usage app. Partners who ship extensions install both, ideally against separate Application Insights resources, which is what Microsoft recommends for per-environment and per-app telemetry.

## How do you find the Application ID in Application Insights?

In the Azure portal, open the Application Insights resource, select **API Access** in the left menu and copy the **Application ID**. This is the ID the Power BI app asks for.

The Application ID selects which resource Power BI reads. Microsoft's documentation is clear that it doesn't change where Business Central sends telemetry. Sending is set by the connection string in the admin center, reading by the Application ID in Power BI. Mixing the two up is an easy mistake to make.

| | Connection string | Application ID |
|---|---|---|
| Purpose | Business Central sends telemetry | Power BI reads telemetry |
| Where you find it | **Overview** page of the Application Insights resource in the Azure portal | **API Access** page of the Application Insights resource |
| Where you enter it | Business Central admin center, **Telemetry** field | Power BI app, **Connect your data** |

## How do you set up the Business Central telemetry Power BI app?

The setup takes five steps:

1. Install the app from its aka.ms link with **Get it now** and sign in with your Power BI account.
2. Open the app under **Apps** in Power BI and select **Connect your data**.
3. Enter the **Application Insights application id** and choose a **Lookback period** in days.
4. Select **Next**, wait for the credential check, then select **Sign in and connect**.
5. Leave **Authentication method** on **OAuth2**.

Later changes go through the workspace: on the semantic model, open **More options (...)**, **Settings**, **Parameters**. After any change, select **Refresh now** or let the scheduled refresh run.

Two optional parameters are worth setting early. **Timezone** matters because Business Central emits telemetry in UTC, so an evening spike can look like a night spike. **Microsoft Entra tenant mapping** labels tenant IDs with readable customer names, which partners with several customers need.

My rule of thumb for the lookback: a few days when you chase a fresh incident, around 30 days when you look at adoption or recurring slowdowns. A very long window can make refreshes slower.

## Why does the Business Central telemetry app show no data?

Usually a wrong Application ID, missing read access or a filter. Microsoft states that the error "The OAuth authentication method isn't supported for this data source" is usually caused by an incorrect Application ID.

Check in this order:

1. The value is the Application ID from **API Access**, without missing characters or spaces.
2. **Authentication method** is **OAuth2**.
3. Your account has the Reader role on the Application Insights resource, and possibly on its resource group.
4. You refreshed the semantic model after changing parameters.
5. No global report filter or include list hides your environment or app.

Two behaviors surprise people. Once connected, the app can't return to sample data, so reinstall it into a new workspace for demos. And turning off scheduled refresh removes the Application ID, which you must then enter again.

If only one page is empty, copy the query from the **Analyze further with KQL** visual at the bottom of the page and run it yourself. Microsoft notes that an empty result alone doesn't rule out a report or configuration issue.

## What do the four Business Central telemetry reports show?

Microsoft Learn describes four reports in the app: Usage, Errors, Performance and Administration. Each report answers one kind of question, so pick the page by the problem.

- **Usage**: sessions, clients, locations, page views, reports, feature usage, integrations and connectors, and deprecated features such as basic authentication. Use it to prove adoption after a rollout.
- **Errors**: user, integration and system errors. Use it when tickets pile up and you need to see whether they share a cause.
- **Performance**: long-running SQL queries (over 750 milliseconds), database lock timeouts (waits over 15 seconds), long-running AL methods (over 10,000 milliseconds), OnCompanyOpen, web service calls and job queue timings.
- **Administration**: inventory, update planning and an **All changes** view of environment, company, extension and index changes, plus separate pages such as Field Changes and Retention Policy.

My recommendation: when performance drops, open **All changes** first. An extension update or an environment change right before the drop is often the shortest path to the cause. If the trail leads to locking in custom code, the next step is the AL side: see [how to find and fix deadlocks and lock timeouts in AL extensions](https://www.m365.fm/community/u/mirko-p/blog/business-central-al-extension-deadlocks-and-lock-timeouts/).

For questions the reports don't cover, query the *traces* and *pageViews* tables in Application Insights Logs directly with [KQL](https://www.m365.fm/entity/kql/).

## Sources

- [Microsoft Learn: Analyze telemetry with Power BI](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-power-bi-app)
- [Microsoft Learn: Enable sending telemetry to Application Insights](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-enable-application-insights)
- [Microsoft Learn: Monitoring and analyzing telemetry](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-overview)
- [Microsoft Learn: Telemetry FAQ](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-faq)
