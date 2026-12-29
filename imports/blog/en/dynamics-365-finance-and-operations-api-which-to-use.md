---
title: "Dynamics 365 Finance and Operations API: Which One to Use?"
summary: "Which Dynamics 365 Finance and Operations API fits? Use OData for real-time records, custom services for X++ logic and the package API for bulk data."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [d365-finance-operations, odata, d365-custom-services, data-management-framework, dual-write, throttling]
video: nW6ouiU1c8Y
video_title: "D365 Finance & Operations API: The Ultimate Integration Guide"
video_date: 2026-12-23
keypoints:
  - "OData and custom services in finance and operations apps are synchronous, while the data management package API runs imports and exports as batch jobs."
  - "Microsoft's rule of thumb is to use the batch data APIs when an integration moves more than a few hundred thousand records."
  - "The data management package REST API is the only API Microsoft supports for on-premises deployments of finance and operations apps."
  - "An app that uses the client credentials flow must be listed under System administration > Setup > Microsoft Entra applications and mapped to a user."
  - "User-based service protection limits were removed from finance and operations apps in version 10.0.36; resource-based limits still return 429 errors."
  - "OData returns only the user's default company unless the request includes cross-company=true, and a page holds at most 10,000 records."
faq:
  - q: "Can I use the finance and operations APIs with an on-premises deployment?"
    a: "Only the data management package REST API. Microsoft names it as the only supported API for on-premises deployments, with authorization through Active Directory Federation Services (AD FS). OData and custom service integrations need a cloud deployment."
  - q: "Why does my OData call return no records from another company?"
    a: "OData returns data from the user's default company only. Add ?cross-company=true to read all companies the user can access, and filter on dataAreaId if you need one specific company. The mapped service account must have access to that company."
  - q: "What is the difference between the package API and recurring integrations?"
    a: "The package API accepts only data packages, uses REST and is scheduled by your external system. Recurring integrations accept files and packages, are scheduled inside finance and operations apps and support XSLT transformations for XML files."
  - q: "Can I call ImportFromPackage in parallel to speed up an import?"
    a: "Not by default. The API reference warns that parallel ImportFromPackage calls fail and points to parallel processing rules in Data management. Microsoft's error reference says concurrent calls for the same project are supported only with Enhanced parallel package import turned on under Data management > Framework parameters > Compatibility options. Test this option before you rely on it."
  - q: "Why do I get a 401 error although I have a token?"
    a: "Check the claims in the token. The aud value must be the environment URL, all lowercase and without a trailing slash, and tid must match the tenant of the environment. Request the token from your tenant endpoint, not from the generic organizations endpoint."
---

Dynamics 365 Finance and Operations has three main APIs. Use OData to read or write individual records in real time, a custom service to run X++ business logic, and the data management package REST API to move large volumes in the background. Business events and dual-write add notifications and Dataverse sync.

## Which Dynamics 365 Finance and Operations API should you use?

Start with one question: does the caller need the result immediately? If yes, choose OData or a custom service. If not, and the volume is high, choose a batch data API.

| Option | Processing | Best for | Main limit |
|---|---|---|---|
| OData | Synchronous | Create, read, update and delete on data entities | Suits low volumes and small payloads; can be throttled |
| Custom service | Synchronous | X++ logic called from outside | Needs development and deployment; small payloads; can be throttled |
| Data management package REST API | Asynchronous | Large imports and exports, scheduled externally | Data packages only; caller polls for status |
| Recurring integrations | Asynchronous | Files or packages, scheduled in the ERP | Needs a recurring data job and message acknowledgment |
| Business events | Outbound notification | Telling other systems that something happened | Not a bulk export |
| Dual-write | Near real time, both directions | The same master data in Dataverse apps and the ERP | 1,000 records per transaction toward Dataverse |

Microsoft's rule of thumb is to use the batch data API above a few hundred thousand records. Its volume figures help you choose a pattern; they are not hard system limits.

## When is OData the right choice?

[OData](https://www.m365.fm/entity/odata/) is the right choice when an external app needs current records and each call is small. Microsoft's own examples include a customer checking an order status and a system updating product data at a peak of 1,000 records per hour.

The service root is your environment URL plus `/data`. It exposes data entities marked as **IsPublic**. A typical read looks like this:

`GET https://<environment>/data/<EntitySet>?$select=<fields>&$filter=dataAreaId eq 'usmf'&cross-company=true`

Three behaviors explain many missing records and failed requests:

- **Company scope.** Without `cross-company=true`, you see only the user's default company.
- **Paging.** The maximum page size is 10,000 records, so your client must keep requesting pages until it has them all.
- **Keys.** You must supply every field in the entity key when you address a record.

Several writes can share one changeset, which is atomic: either every request in it succeeds or none does.

## When should you use custom services instead of OData?

Use a custom service when the caller should trigger a business operation rather than edit an entity. Microsoft's example is an on-hand inventory lookup, where X++ code calculates the physical stock and returns it in the same call.

A custom service is an X++ class published through a service group. Each group is available on a SOAP and a JSON endpoint. The JSON address follows this pattern:

`https://<environment>/api/services/<service group>/<service>/<operation>`

There is a middle option: an **OData action** adds a method to an existing entity. Microsoft's example approves bills of materials. Actions added through extensions aren't currently supported, so I read this as an option for your own entities, not for standard ones you extend.

Microsoft's implementation guide prefers REST custom services over OData for high-volume calls because of lower overhead. They are still synchronous, so I wouldn't use them to replace a batch import.

## When do you need the data management package REST API?

You need the data management package REST API when large volumes can be processed in the background. Microsoft's examples range from 200,000 sales order records imported per hour to 300,000 purchase order records exported per hour.

An import has four steps:

1. Call **GetAzureWriteUrl** to get a temporary upload address.
2. Upload the data package.
3. Call **ImportFromPackage** to schedule the import.
4. Poll **GetExecutionSummaryStatus** until the job finishes, then read the errors.

A successful response in step 3 means only that the job was scheduled. If you skip step 4, failed records can go unnoticed.

Choose recurring integrations if the ERP should own the schedule or if you send plain files. For exports, acknowledge each message; otherwise it becomes available to dequeue again every 30 minutes.

## When should you use business events or dual-write instead?

Business events and dual-write complement the APIs. Business events send notifications (Microsoft says not to use them for data export), and dual-write keeps shared tables aligned with [Dataverse](https://www.m365.fm/entity/dataverse/).

- **Replace polling with an event.** Let a [business event](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-business-events-setup-endpoints/) announce the confirmed order, then fetch the details through OData.
- **Use dual-write for shared data.** Microsoft's examples are customers, products and projects. Each transaction must finish within two minutes or it is rolled back in both systems.
- **Avoid the copy if you only need access.** [Virtual entities](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-virtual-entities-when-to-use/) show ERP data in Dataverse without storing it twice, for cloud deployments only.

## How do you authenticate with the finance and operations API?

In the cloud, calls need an OAuth 2.0 token from Microsoft Entra ID. For a system integration using client credentials, the app must also be registered inside finance and operations apps.

1. Register an application in Microsoft Entra ID and add a certificate or a secret.
2. In finance and operations apps, open **System administration > Setup > Microsoft Entra applications**.
3. Select **New**, enter the client ID and a name, and choose the **User ID** the app runs as.
4. Request a token for the environment URL, without a trailing slash, and send it as a bearer token.

The mapped user decides what the integration can do. Microsoft's sample selects the Admin user but recommends a dedicated service account with the correct permissions. I recommend one app registration and service account per integration, so you can revoke each separately.

## What are the finance and operations API limits?

The API limits that matter today are resource-based: OData and custom service calls can receive **429 Too Many Requests** when web server resources such as CPU or memory run high. Microsoft publishes no fixed call quota for them.

Older guides quote 6,000 requests in five minutes, 1,200 seconds of execution time and 52 concurrent requests. Those were **user-based limits**. Version 10.0.36 disabled them in all environments and removed the option to enable them.

Handle 429 errors in this order:

1. **Respect Retry-After.** Wait for the interval in the response before sending again.
2. **Set priorities.** Under **System administration > Setup > Throttling priority mapping**, assign Low, Medium or High to an app or user. You need the System administrator or Integration priority manager role.
3. **Move bulk work.** The Data Import/Export Framework and recurring integrations are currently exempt from these limits. Microsoft says it will give notice before that changes.

My rule of thumb: High is for processes where a person or a warehouse is waiting. Test the 429 path before go-live, including whether retries create duplicates.

## Sources

- [Integration between finance and operations apps and third-party services (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/integration-overview)
- [Integrate Dynamics 365 apps with other systems (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/integrate-other-solutions-guidance-product)
- [Open Data Protocol (OData) (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata)
- [Custom service development (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/custom-services)
- [Data management package REST API (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api)
- [Recurring integrations (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/recurring-integrations)
- [Data management error descriptions (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dm-error-descriptions)
- [Service endpoints and authentication (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/services-home-page)
- [Troubleshoot service authentication (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/troubleshoot-service-authentication)
- [Service protection API limits (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/service-protection-api-limits)
- [Priority-based throttling (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/priority-based-throttling)
- [Business events overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/home-page)
- [Dual-write overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-overview)
- [Dual-write limits for live synchronization (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/sync-limits)
