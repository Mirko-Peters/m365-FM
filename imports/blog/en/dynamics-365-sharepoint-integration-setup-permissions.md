---
title: "Dynamics 365 SharePoint Integration: Setup, Folders, Permissions"
summary: "Dynamics 365 SharePoint integration stores record files in SharePoint but does not sync permissions. How to set it up, plan folders and close the access gap."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [dynamics-365, sharepoint, dataverse, sharepoint-permissions, sharepoint-document-libraries, dataverse-security-roles]
video: LxBct32LxPU
video_title: "Document Management in Dynamics 365 and Microsoft 365 at the Edge of Your Architecture"
video_date: 2026-12-05
keypoints:
  - "Dynamics 365 SharePoint integration links records to SharePoint folders. The files stay in SharePoint, not in Dataverse."
  - "Microsoft Learn states that no security privilege synchronization exists between Dynamics 365 and SharePoint."
  - "Setup has two parts: enable server-based SharePoint integration, then select the tables in Document management settings."
  - "The SharePoint site must be in the same Microsoft 365 tenant as the Dynamics 365 environment."
  - "Deleting a Dynamics 365 record does not remove its SharePoint documents, but deleting a document in Dynamics 365 deletes it in SharePoint."
  - "After you enable server-based integration, you can't go back to the earlier client-based authentication method."
  - "The SharePoint site used in the last run of the Document Management Settings wizard becomes the default site."
faq:
  - q: "Do users need a separate sign-in for SharePoint?"
    a: "No. With server-based integration, users sign in once and work with the files from the Documents grid of the record. They still need their own permissions on the SharePoint site, because a sign-in is not an access right."
  - q: "Can people without Dynamics 365 open the documents?"
    a: "Yes, if they have SharePoint permissions. Microsoft lists this as a purpose of the integration, for example for a customer who wants to review a bid. They open the file in SharePoint and don't need the app for that."
  - q: "What happens to the files when two records are merged?"
    a: "Microsoft's training material says the merged record ends up with multiple document locations. Users can switch between them with the Document Location command on the Documents tab. Check the locations after a merge so nobody uploads to the wrong folder."
  - q: "Can Power Automate trigger on the SharePoint Documents table in Dataverse?"
    a: "Not usefully. It is a virtual table, the document data isn't stored in Dataverse, and Microsoft documents that the flow inputs appear as an empty array. My recommendation is to build the flow on the SharePoint library with the SharePoint connector instead."
  - q: "Can I use more than one SharePoint site?"
    a: "Yes, but run the Document Management Settings wizard once for each site so the libraries are created. Without that, users can get a \"File not found\" error. The last site you run the wizard for becomes the default, so run it for your intended default site last."
---

Dynamics 365 SharePoint integration connects records such as accounts, opportunities and cases to folders in SharePoint, so users can manage files from the record. To set it up, enable server-based integration in the Power Platform admin center, then select the tables. Dynamics 365 permissions are not copied to SharePoint, so you must plan file access separately.

This article covers Dataverse-based apps such as Sales, Customer Service and Field Service. For files shared through Teams channels, read [where Dynamics 365 Sales files live with Teams and SharePoint](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-sales-teams-sharepoint-document-storage-boundaries/).

## How does Dynamics 365 SharePoint integration work?

Dynamics 365 SharePoint integration is a link, not a copy. Files sit in a SharePoint document library, and [Dataverse](https://www.m365.fm/entity/dataverse/) holds a *document location*, a record that points to the library or folder.

This split has several effects:

| Action | What happens |
|---|---|
| Delete a document in Dynamics 365 | The document is deleted in SharePoint too |
| Delete a Dynamics 365 record | The SharePoint documents remain |
| Merge two records | The merged record has multiple document locations |
| Restrict a record in Dynamics 365 | SharePoint access doesn't change |
| Restrict a folder in SharePoint | Dynamics 365 record access doesn't change |
| Rename the SharePoint site | The site record needs the new URL, or users get a permission error |

Record deletion matters for retention and privacy requests. A deleted customer record can leave its contracts behind, so cleanup needs its own SharePoint step.

## How do you set up SharePoint document management in Dynamics 365?

Enable server-based integration first, then choose the tables.

**Check these prerequisites:**

- The SharePoint Online site exists in the same Microsoft 365 tenant as the environment.
- You have the System Administrator role in the environment. Microsoft's pages disagree here: the permissions page lists that role for the wizard, but the requirements page says only a Global Administrator can enable the integration. Have a Global Administrator available.
- Users have permissions on the SharePoint site. They don't get them automatically.

**Then configure the environment:**

1. In the Power Platform admin center, select **Manage** > **Environments** and open your environment.
2. Select **Settings** > **Integration** > **Document management settings**.
3. Select **Enable server-based SharePoint integration**, choose **Online** and enter the site URL.
4. Finish the wizard. You can't go back to the earlier client-based method.
5. Return to the page, select **Document management settings** and choose the tables.
6. Check the site URL, select **Next** and decide on the folder structure.
7. Open a test record, select **Related** > **Documents** and upload a file as a normal user, not as an administrator.

My recommendation: use a dedicated site for Dynamics 365 documents. Microsoft notes that on the default team site, all users in the organization can add and edit documents by default. That rarely suits contracts.

## Which SharePoint folder structure should you choose?

Choose between one library per table and a structure based on Account or Contact.

| Question | Folders per table | Based on Account or Contact |
|---|---|---|
| Where is a record's folder? | In the library of its own table | Below the related account or contact folder |
| Example path | `opportunity/100 Bikes<GUID>` | `account/Margie's Travel/opportunity/100 Bikes<GUID>` |
| Good fit | Permissions differ by record type | Teams work by customer |
| Main drawback | Customer files are spread over libraries | More files end up in one library |

The example paths come from Microsoft's archived Dynamics CRM 2016 documentation. Confirm the result in a sandbox before you commit to it.

Three limits affect the account-based design:

- **Two lookups to the same parent.** A table such as Work Order, with two account lookups, can't store its documents inside the account folder. They can go in the root folder.
- **Parent folder first.** Child documents appear in the parent folder only after the parent's document location exists. Opening the parent's Documents tab creates it.
- **Library size.** With 5,000 or more documents, sorting by a non-default column can return a throttling error, and the OneNote integration stops working.

My rule of thumb: start with folders per table if sales, service and finance have different access rules. Choose the account-based structure only if everyone who works with a customer may see all of that customer's files. The basics are in [how a SharePoint document library works](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-document-library-how-it-works-best-practices/).

## Do Dynamics 365 security roles apply to SharePoint files?

No. Microsoft states that there is currently no security privilege synchronization between Dynamics 365 and SharePoint. A restriction on a record doesn't apply to its files, and the reverse is also true.

The gap has two directions:

- **Too much access.** A salesperson can't open a colleague's opportunity in Dynamics 365, but can open its quote in SharePoint as a site member.
- **Too little access.** A service agent can open the case but gets an error on the Documents tab because the SharePoint permission is missing.

### How do you align SharePoint permissions with Dynamics 365?

Decide how precisely file access must match record access, then take the simplest option that meets the requirement.

| Requirement | Option |
|---|---|
| Everyone in the app may see all files | One site, one group with edit rights |
| Access differs by department or record type | Separate libraries or sites with separate groups |
| A few records are confidential | A separate restricted site, added as a document location |
| Files must follow record ownership and sharing | Custom automation or a third-party sync product |

My recommendation: avoid unique permissions on every record folder. They are hard to review, and each owner change needs a matching SharePoint change. If a requirement truly needs record-level file security, budget for automation and testing. Microsoft warns that third-party products that create, rename or move record folders can cause unexpected behavior.

Groups help on both sides. Use the same Microsoft Entra group as the basis for a [Dataverse security role](https://www.m365.fm/entity/dataverse-security-roles/) assignment and the SharePoint permission where you can. Then [check who has access to SharePoint](https://www.m365.fm/community/u/mirko-p/blog/check-who-has-access-to-sharepoint/) regularly.

## Why are SharePoint documents missing or failing in Dynamics 365?

Check these documented causes first:

- **File not found:** Usually the wizard was never run for this site, so libraries or document locations are missing. Run it with that site's URL.
- **No Documents entry on the record:** The table isn't selected in Document management settings.
- **"You don't have permissions to view files in this location":** Microsoft's documented cause is a renamed site. Update the absolute URL in the SharePoint site record.
- **401 errors for all operations:** SharePoint is set to **Block access** for unmanaged devices. Microsoft's documented workaround is to allow full access, which weakens a tenant-wide control. Involve your security team before you change it.
- **Error when filtering by name:** Begins with, ends with and their negative versions aren't supported in the document grid.

## Sources

- [Set up customer engagement apps to use SharePoint Online (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/set-up-dynamics-365-online-to-use-sharepoint-online)
- [Enable SharePoint document management for specific entities (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/enable-sharepoint-document-management-specific-entities)
- [SharePoint document management software requirements (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/sharepoint-document-management-software-requirements)
- [Permissions and roles for SharePoint document management tasks (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/permissions-required-document-management-tasks)
- [Set up SharePoint integration (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/set-up-sharepoint-integration)
- [Work with SharePoint and Dynamics 365 Customer Engagement apps (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/integrating-office-customer-engagement-apps/02-using-sharepoint)
- [Known issues with document management (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-apps/integrate-products/doc-management-known-issues)
- [Troubleshoot SharePoint integration (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-apps/integrate-products/troubleshoot-set-up-sharepoint-online)
- [Manage SharePoint document visibility in Dataverse solutions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/sharepoint-dataverse-security)
- [Folder structure options, archived Dynamics CRM 2016 documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/previous-versions/dynamicscrm-2016/admins-customizers-dynamics-365/mt812275%28v=crm.8%29)
