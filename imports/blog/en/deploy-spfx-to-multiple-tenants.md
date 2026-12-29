---
title: "Deploy SPFx to Multiple Tenants: Consent, Config, Updates"
summary: "To deploy SPFx to multiple tenants, ship one .sppkg to each tenant's app catalog, get API permissions approved there and keep config out of the code."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [sharepoint-framework, sharepoint, admin-consent, app-registration, microsoft-graph-permissions]
video: J7U8pPqtgWQ
video_title: "Mastering Multi-Tenant SPFX: Solving Authentication & Deployment"
video_date: 2026-12-27
keypoints:
  - "One tenant-neutral .sppkg can serve every customer, but it must be uploaded, enabled and approved separately in each tenant."
  - "An SPFx web part that only calls Microsoft Graph doesn't need your own Entra app registration. A multitenant registration is needed for your own API."
  - "Since SPFx 1.15.2, appId and replyUrl in webApiPermissionRequests let an admin register your multitenant API app while approving the permission request."
  - "An SPFx solution can be deployed and used before its API permissions are approved, so the web part must handle missing consent itself."
  - "Approved SPFx permissions are tenant-wide. Other components and scripts in the same tenant can use them too."
  - "After January 31, 2027, app-only pipelines need SharePointTenantSettings.ReadWrite.All to write to the tenant app catalog."
faq:
  - q: "Can one tenant app catalog serve several customers?"
    a: "No. A tenant app catalog belongs to one Microsoft 365 tenant. Each customer uploads the package to their own catalog, or you do it with the access they give you. The Microsoft Marketplace is the alternative when customers should install the solution themselves."
  - q: "Do I need a developer tenant for every customer?"
    a: "No, but test in more than one tenant. Microsoft's Marketplace checklist asks you to test on multiple tenants, with different user accounts, and in root and non-root site collections. That shows whether the package depends on your own tenant."
  - q: "Can the customer install my web part on one site only?"
    a: "Yes. A tenant admin can enable a site collection app catalog, and the package is uploaded there. This limits where the solution is available. It doesn't limit the API permissions, because approved grants still apply to the whole tenant."
  - q: "Are API permissions removed when a customer deletes the package?"
    a: "No. Microsoft says removing the solution doesn't revoke its permissions. An admin has to remove the access on the API access page or with PowerShell. Put this step in your offboarding guide."
  - q: "Can I store a client secret in the SPFx package for each tenant?"
    a: "No. The package runs in the browser, so every user can read what is in it. Web part properties and tenant properties are no place for secrets either. Keep the secret in a backend API and call that API with AadHttpClient."
---

To deploy SPFx to multiple tenants, build one `.sppkg` without tenant-specific values and upload it to the app catalog of each tenant. An admin there enables the package and approves its API permissions. You keep customer settings outside the code, so the same version runs everywhere and one build updates every customer.

The upload is the easy part. Most failures come from consent that nobody gave in the target tenant, or from a URL that only exists in yours.

## How do you deploy an SPFx solution to multiple tenants?

Build the package once (step 1), then repeat steps 2 to 5 in every tenant.

1. **Build one package.** Set `includeClientSideAssets` to `true` in `config/package-solution.json`. SharePoint Online then hosts the web part files in the customer's app catalog site, and you don't need a CDN.
2. **Upload it.** In the customer's SharePoint admin center, open **More features** > **Apps** > **Open**, then select **Upload**. This takes at least the SharePoint Administrator role.
3. **Enable it.** With `skipFeatureDeployment` set to `true`, the admin can choose **Enable this app and add it to all sites**. The web part then shows up in the web part picker without a per-site install.
4. **Approve API access.** Open **API access** in the SharePoint admin center and approve the pending requests. Microsoft Graph requests need a Global Administrator.
5. **Test with a normal user.** An admin account hides missing rights.

One catch with step 3: tenant-wide deployment ignores feature framework definitions. If your package creates lists through features, leave the option off and install the app per site.

## Does multi-tenant SPFx need its own Entra app registration?

Only if the web part calls your own API. For Microsoft Graph, SPFx uses a principal that Microsoft provides in every tenant, so there is no app registration for you to create or switch to multitenant.

Parts of the video on this page say you need a multitenant app registration, even for Microsoft Graph. That is only right when the web part calls your own API:

| Your web part calls | Own app registration? | Client in SPFx | Who approves in the target tenant |
|---|---|---|---|
| SharePoint only | No | `SPHttpClient` | No API approval; site permissions apply |
| Microsoft Graph | No | `MSGraphClientV3` | Global Administrator |
| Your own API | Yes, multitenant | `AadHttpClient` | Application Administrator is sufficient for a third-party API |

For your own API, add `appId` and `replyUrl` to the permission request. SPFx supports this since version 1.15.2:

```json
"webApiPermissionRequests": [
  {
    "resource": "Contoso Orders API",
    "scope": "Orders.Read",
    "appId": "<application ID of your API>",
    "replyUrl": "https://www.contoso.com/consent-done"
  }
]
```

SharePoint then guides the admin through registering the API in their tenant and approving the scope. Without the two properties, the service principal must already exist there. Use both properties or neither. For `resource`, enter the app's display name. With an object ID, the approval fails with an error.

Your API has work to do as well. It must check the token's audience and issuer and accept only tenants you have onboarded. CORS must allow each customer's SharePoint address. A valid sign-in alone doesn't prove that a tenant is your customer.

## Why does an SPFx web part work in one tenant but not in another?

A common cause is a permission request that nobody approved in the second tenant. SharePoint lets people use a solution whether or not its permissions were granted.

Check in this order:

1. **Pending request:** look at the API access page, or run `Get-SPOTenantServicePrincipalPermissionRequests`.
2. **User rights:** SPFx uses delegated permissions. The web part never sees more than the signed-in user may see.
3. **Your own assumptions:** look for site URLs, site IDs, group names and profile fields that exist only in your tenant.

Then fix the display. Catch the failed call and show a message such as "An admin still needs to approve Microsoft Graph access for this web part." My recommendation: treat this as a required feature, because an empty web part creates a support ticket and a clear message creates an admin task. For scopes and Graph calls in detail, read [how to call Microsoft Graph from SPFx](https://www.m365.fm/community/u/mirko-p/blog/call-microsoft-graph-from-spfx-web-part-live-data/).

Tell customers what they approve. Grants are tenant-wide, so other SPFx components and custom scripts can use the same scope. Ask for the smallest scope that works.

## Where should tenant-specific configuration live?

Keep it in the tenant it belongs to, never in the build.

| Setting | Good place | Why |
|---|---|---|
| Differs per page | Web part properties | Site editors change it themselves |
| Same for the whole tenant, such as an API address | Tenant properties | Admins set it once in the app catalog |
| Managed by the customer's team | A SharePoint list | Easy to edit, with permissions and version history |
| Secrets | Your backend, for example with Azure Key Vault | The browser must never receive them |

Tenant properties are key-value pairs in the app catalog. An admin sets them with the `*-SPOStorageEntity` cmdlets, PnP PowerShell or the CLI for Microsoft 365. SPFx reads them with a simple request:

```text
GET {site-url}/_api/web/GetStorageEntity('ContosoApiUrl')
```

Take the current site address from the page context and colors from the site theme. Then a rebranded or renamed site doesn't need a new build.

## How do you update SPFx across customer tenants?

Raise the version, build once, and roll the same file out in waves. Keep the solution ID and component IDs stable, as Microsoft recommends. New code is available as soon as the package is in the app catalog. If the package also changes lists through features, raise the feature version too and check whether the app needs an upgrade on each site.

PnP PowerShell, an open-source community tool without a Microsoft SLA, can do the upload after you connect to a tenant:

```powershell
Add-PnPApp -Path ./contoso.sppkg -Scope Tenant -Overwrite -Publish -SkipFeatureDeployment
```

Leave out `-SkipFeatureDeployment` if the package creates lists through features. Take care with site extensions too: Microsoft warns that choosing tenant-wide deployment again during an update can create duplicate entries in the **Tenant Wide Extensions** list.

**Check your pipelines now.** After January 31, 2027, app-only writes to the tenant app catalog need the application permission `SharePointTenantSettings.ReadWrite.All` on the Office 365 SharePoint Online resource. `Sites.ReadWrite.All` alone will no longer be enough, and the Microsoft Graph permission with the same name doesn't count. Every customer tenant where you upload app-only has to grant it. Uploads by a signed-in admin and uploads to site collection app catalogs aren't affected.

My rule of thumb for each release:

- Start with your test tenant, then one pilot customer, then everyone else.
- Keep a list with tenant, installed version, approved scopes and contact person.
- Announce new scopes before the update, because they need a new approval.
- Keep the last good build, so you can redeploy it with a suitable version number.
- Send errors to one central log with the tenant ID and version, and tell customers what you collect.

## Sources

- [Connect to Microsoft Entra ID-secured APIs in SharePoint Framework solutions (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/use-aadhttpclient)
- [Building multi-tenant applications for SharePoint Online (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/sp-add-ins-modernize/multi-tenant-applications)
- [Consume multi-tenant enterprise APIs in SharePoint Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/use-aadhttpclient-enterpriseapi-multitenant)
- [SharePoint Framework enterprise guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/enterprise-guidance)
- [Tenant-scoped solution deployment (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/tenant-scoped-deployment)
- [Manage apps using the Apps site (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/use-app-catalog)
- [Manage access to Microsoft Entra ID-secured APIs (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/api-access)
- [SharePoint Online tenant properties (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/tenant-properties)
- [Marketplace publishing checklist for SPFx (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/publish-to-marketplace-checklist)
- [SharePoint Framework v1.15.2 release notes (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/release-1.15.2)
- [Notes on SPFx solution packaging (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/basics/notes-on-solution-packaging)
- [Update app-only permissions for tenant app catalog writes (Microsoft 365 Developer Blog)](https://devblogs.microsoft.com/microsoft365dev/action-required-update-app-only-permissions-for-sharepoint-tenant-app-catalog-writes/)
- [Add-PnPApp (PnP PowerShell)](https://pnp.github.io/powershell/cmdlets/Add-PnPApp.html)
