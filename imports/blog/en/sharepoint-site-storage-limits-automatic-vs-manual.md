---
title: "SharePoint Site Storage Limits: Automatic vs Manual Compared"
summary: "SharePoint site storage limits top out at 25 TB per site. Compare Automatic and Manual, see when to use which, how to change them and what resets."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [sharepoint, sharepoint-governance, sharepoint-site-lifecycle, microsoft-365-archive]
video: 6z9WeIiFRpk
video_title: "Stop Over Provisioning   Managing Shared Data Reservoirs For Multi Tenant Microsoft 365 Architecture"
video_date: 2026-12-05
keypoints:
  - "Automatic is the default: all SharePoint sites draw from one central storage pool and nobody has to divide up space."
  - "Manual lets a SharePoint Administrator set a maximum per site, up to 25,600 GB, with an email alert at a chosen percentage."
  - "Site storage limits don't increase tenant capacity. They only decide how far a single site can grow."
  - "Switching from Manual to Automatic resets all site limits to 25 TB, so save your custom limits first."
  - "SharePoint storage is calculated per tenant. Multi-Geo locations share one tenant quota by default, but separate tenants each have their own."
  - "My rule of thumb: stay on Automatic and use Manual only if a named person will answer every request for more space."
faq:
  - q: "Does a manual limit reserve storage for a site?"
    a: "Microsoft Learn describes the value as the maximum storage for the site and says limits don't increase tenant capacity. It doesn't describe a reservation. A site with a 500 GB limit can therefore still be affected when the whole tenant runs out of space."
  - q: "Can I limit only one site and leave the rest on Automatic?"
    a: "Not as a permanent mixed mode in the admin center: individual limits apply when the tenant setting is Manual. In Manual mode you can get close to it by giving one site a tight limit and all others a generous one. The maximum you can enter is 25,600 GB per site."
  - q: "Why does Set-SPOSite -StorageQuota return a generic error?"
    a: "The cmdlet reference says you can't set a quota while automatic site collection storage management is enabled, and that you get a generic error. Its workaround is to switch to Manual temporarily, set the quotas and switch back. But the admin documentation says that going from Manual to Automatic resets all limits to 25 TB, so stay on Manual if the limits should last."
  - q: "Do site storage limits apply to OneDrive?"
    a: "No. The OneDrive created for each licensed user isn't part of the SharePoint organization total and has its own storage limit setting. Education tenants are different: their pooled storage spans OneDrive, SharePoint and Exchange Online."
  - q: "How quickly does the usage number update after a change?"
    a: "Microsoft says storage usage on the Active sites page doesn't include changes made within the last 24 to 48 hours. Wait two days after a cleanup or a big migration before you judge the numbers or change a limit."
---

SharePoint site storage limits max out at 25 TB per site and work in one of two modes. Automatic, the default, lets every site draw from one shared tenant pool. Manual gives each site its own maximum that you set. Choose Automatic for most tenants. Choose Manual only when specific sites must not grow past a fixed size and someone handles the requests for more space.

The mode doesn't change how much storage you own or pay for. It changes who notices first when space gets tight: the tenant admin or a single site owner.

## What is the difference between automatic and manual site storage limits?

Automatic pools the storage. Manual caps each site and leaves the allocation work to you. Both modes use the same tenant quota.

| Question | Automatic | Manual |
|---|---|---|
| Who gets storage? | Sites use what they need when they need it | Each site up to its own limit |
| Maximum per site | 25 TB | Any value up to 25,600 GB (25 TB) |
| Does it add tenant capacity? | No | No |
| Email alert to site owners at a chosen percentage | Not part of the documented setup | Yes, set per site |
| Admin effort | Watch the tenant total | Set limits, answer requests, review them |
| Typical failure | One site eats the pool unnoticed | One site is full while the tenant has room |

A per-site limit is a ceiling, not a purchase. Microsoft's storage guidance says that limits don't increase tenant capacity. The tenant total comes from your licenses, explained in [SharePoint storage licensing, limits and costs](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-storage-licensing-limits-and-costs-explained/).

## When should you use manual site storage limits?

Use Manual when uncontrolled growth of one site is a bigger risk than a blocked upload. Otherwise, the pool takes less work and causes fewer tickets.

| Situation | My recommendation |
|---|---|
| Small or mid-size tenant, no storage pressure | Automatic |
| Business units are charged for storage they use | Manual, or Automatic with a monthly usage report |
| A migration will fill a few sites with terabytes | Manual for the project, with a planned end date |
| Tenant is close to its quota | Fix versions and inactive sites first; limits don't free up space |
| Nobody has time to handle quota requests | Automatic |

The video behind this article calls the usual mistake the buffer mentality: every unit gets a safety margin that nobody uses. An example with my own numbers: Ten sites each hold 200 GB and get a 500 GB limit. If you plan capacity by adding up the limits, you budget for 5 TB. Actual use is 2 TB.

My recommendation: plan purchases from actual tenant usage and its growth, never from the sum of the site limits.

## How do you change the storage limit of a SharePoint site?

You need the SharePoint Administrator role and the SharePoint admin center.

1. Open **Settings** in the SharePoint admin center and select **Site storage limits**.
2. Select **Automatic** or **Manual**, then **Save**.
3. In Manual mode, open **Active sites** and select a site.
4. On the **General** tab, under **Storage limit**, select **Edit**.
5. Enter the maximum in GB, make sure **Notifications** is on, enter the percentage that triggers the email, and save.

In the SharePoint Online Management Shell, the values are in megabytes:

```powershell
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/project -StorageQuota 512000 -StorageQuotaWarningLevel 409600
```

This sets a 500 GB limit with a warning at 400 GB. I use 80 percent because owners need time to react, and usage figures can be up to 48 hours old. That percentage is my choice, not a Microsoft default.

### What happens when you switch back to Automatic?

SharePoint resets all limits to 25 TB. Save the quotas with PowerShell before you switch:

```powershell
Get-SPOSite -Limit All | Select-Object Url, StorageQuota, StorageQuotaWarningLevel | Export-Csv .\site-quotas.csv -NoTypeInformation
```

Spot-check a few values before you change the mode. Microsoft warns that some properties may show default values with `-Limit`, but its list doesn't include the two quota fields.

## What happens when a SharePoint site reaches its storage limit?

First check whether the site or the whole tenant is full. A full site in Manual mode needs a higher limit or less content. A full tenant needs less content or more capacity, and raising site limits won't help.

For a full site, a site admin opens **Site Settings** > **Storage Metrics** and selects **Request more quota**. Microsoft says the request goes by email to the Global Administrators. In many organizations that is the wrong mailbox for daily work, so agree on a process before you turn on Manual.

For a full tenant, exceeding the quota without extra capacity blocks classic site creation and site creation through PowerShell. If you stay above the limit, you risk read-only mode, where users may be unable to add or change content.

You have three levers for the tenant total:

- **Reduce:** trim old versions and delete what owners confirm is no longer needed. Start with [version history storage](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-version-history-storage/).
- **Archive:** content in [Microsoft 365 Archive](https://www.m365.fm/entity/microsoft-365-archive/) no longer uses the active quota. Archive charges apply only when active plus archived storage together exceed your included or licensed capacity. An [inactive site policy](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-inactive-site-policy/) helps you find candidates.
- **Add:** buy Extra File Storage in 1 GB increments if your plan is eligible, or use pay-as-you-go for usage above the quota. As of December 2026, Microsoft still lists SharePoint pay-as-you-go as a public preview for commercial tenants. It isn't available to education or GCC.

Pay-as-you-go comes closest to the elastic model: with a 1,000 GB quota and 1,050 GB of active content, only the extra 50 GB is charged.

## Is SharePoint storage shared across sites, locations or tenants?

SharePoint storage is shared inside one tenant, not between tenants. Microsoft calculates it per tenant, from that tenant's base allocation and licenses, and I found no documented way to pool it across tenants. If you run three tenants, plan for three separate pools and review used storage, total storage and monthly growth for each in one shared report.

Multi-Geo is the case people confuse with this. It is one tenant with several data locations, and by default all of them share the tenant quota. A SharePoint Administrator can carve out a fixed amount per location with `Set-SPOGeoStorageQuota`, connected to the central location. That amount is deducted from the shared pool, and a value of 0 removes the allocation.

The video also uses Azure Elastic SAN as the foundation of a shared pool. No Microsoft page I checked lists it as a way to add SharePoint capacity. Microsoft describes it as storage volumes that connect over iSCSI to compute such as Azure Virtual Machines, Azure VMware Solution and Azure Kubernetes Service, so it fits workloads you run yourself.

## Sources

- [Manage site storage limits in SharePoint (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/manage-site-collection-storage-limits)
- [SharePoint storage management (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-storage-planning)
- [SharePoint limits (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits)
- [Set-SPOSite (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/sharepoint-online/set-sposite?view=sharepoint-ps)
- [Get-SPOSite (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/sharepoint-online/get-sposite?view=sharepoint-ps)
- [Add more OneDrive and SharePoint storage (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/commerce/add-storage-space)
- [Microsoft 365 Archive pricing (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/archive/archive-pricing)
- [SharePoint storage quotas in multi-geo environments (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/enterprise/sharepoint-multi-geo-storage-quota)
- [Pooled storage management for education (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/education/guide/1-reference/pooled-storage-management)
- [What is Azure Elastic SAN? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-introduction)
