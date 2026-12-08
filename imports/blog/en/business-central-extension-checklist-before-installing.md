---
title: "Business Central Extension Checklist: What to Check First"
summary: "Business Central extension checklist: check fit, publisher, data flows, permissions, sandbox tests and update ownership before you install an app."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [dynamics-365-business-central, business-central-extensions, per-tenant-extension, microsoft-marketplace]
video: e7IngZGFcZI
video_title: "Dynamics 365 Business Central Extensions Explained for Beginners"
video_date: 2026-10-16
keypoints:
  - "Microsoft warns that apps from other providers may have different test, compliance and security standards than Business Central itself."
  - "Such apps may contact other online services, store data outside your selected geography, share data with third parties or include AI features."
  - "Installing apps requires the D365 Extension Mgt. user group or the EXTEN. MGT. - ADMIN permission set. Microsoft 365 admins can't install by design."
  - "A sandbox can be a copy of production. Outbound HTTP calls are blocked there until you allow them per extension in Extension Settings."
  - "Marketplace apps update with environment updates. The Apps Update Cadence setting controls minor updates but doesn't affect per-tenant extensions."
  - "Rule of thumb: no extension goes live without a named owner, a support contact and a written list of the data it sends out."
faq:
  - q: "Does Microsoft test or certify every Business Central app in Microsoft Marketplace?"
    a: "Microsoft Learn doesn't promise that. It states that an installed app may have different test, compliance and security standards than Business Central and recommends reading the provider's links before you install. Treat the publisher's documentation and your own sandbox test as the real check."
  - q: "Is my data deleted when I uninstall a Business Central extension?"
    a: "No, not by default. Microsoft Learn says your data is preserved when you uninstall an app and is available again if you reinstall it. Some required apps can't be uninstalled from the Extension Management page at all."
  - q: "Can I install Marketplace apps in Business Central on-premises?"
    a: "No. Microsoft Learn states that you can't install Marketplace apps on-premises, including Docker-based deployments, and you can't upload per-tenant extensions through the Extension Management page there."
  - q: "Why does an app work in production but not in my sandbox?"
    a: "Sandboxes block outbound HTTP calls to prevent accidental use of production services. Open the Extension Settings page for the app, and for any library it uses, and turn on Allow HttpClient Requests. Then retest the connection to the outside service."
  - q: "What happens if a Marketplace app update fails?"
    a: "The Manage Apps page in the Business Central admin center shows Update failed in the Available Update Action column. You can select Retry for transient problems. If it keeps failing, contact the publisher, or Microsoft Support if Microsoft is the publisher, and include the Operation ID."
---

A Business Central extension checklist covers six questions before any app goes live: does it fill a real gap, who publishes and supports it, which data leaves Business Central, which permissions it needs, does it pass tests in a sandbox, and who owns updates. Microsoft itself warns that third-party apps may follow different security and compliance standards.

An extension is an installable app that adds fields, pages, reports, actions or business logic to Business Central without changing Microsoft's base code. That separation makes updates easier, but every app you add still becomes part of your finance, sales or warehouse process. The checks below are the ones I'd run before clicking Install.

## What should you check before installing a Business Central extension?

Check the fit, the publisher, the data path, the permissions, a sandbox test and the update owner, in that order. The table below is the full checklist and works as a one-page approval sheet for each app.

| Check | Question to answer | Where to find the answer |
|---|---|---|
| Business need | Which gap does the app close that standard Business Central doesn't? | Your process owner, not the vendor |
| Publisher and support | Who answers when a label doesn't print or a bank import fails? | App listing, publisher website |
| Version and deployment | Does it support Business Central online or your on-premises version? | Publisher documentation |
| Data flows | Which data leaves Business Central, where is it stored, is AI involved? | Privacy terms, publisher answer in writing |
| Permissions | Which permission sets does it bring, and who should get them? | Extension documentation, sandbox test |
| Sandbox test | Do real cases, including awkward ones, work end to end? | Sandbox environment |
| Pricing model | Per user, per company, per transaction, plus fees of the connected service? | App listing and contract |
| Update ownership | Who tests the app when Business Central or the app changes? | Your internal register |

My rule of thumb: if two rows stay empty, the app isn't ready for production.

## Should you pick a Marketplace app or a per-tenant extension?

Pick a Marketplace app when the need is common, and a per-tenant extension (PTE) when the process is unique to your company. A PTE is built for one customer's environment and isn't published for every Business Central customer.

Bank statement import, parcel labels, payment services and electronic invoicing are needs many companies share. Microsoft Marketplace (marketplace.microsoft.com), where Microsoft and other companies offer Business Central apps, often lists several mature apps for them. Inside Business Central, the **Microsoft Marketplace Apps** page shows the Business Central apps currently available in Marketplace. Business Central online can also list apps on the **Connectivity Apps** and **Banking Apps** pages.

A PTE fits when your process is genuinely unusual, for example a delivery charge that depends on temperature zones and returnable crates. The trade-off: you own the code. Before a major update, Microsoft checks PTEs for compatibility and emails the notification recipients when it finds problems. Someone then has to fix the code, test it in a sandbox on the new version and upload the new version with the deployment schedule set to **Next major**.

My recommendation: search the Marketplace with the words your team uses ("shipping label", "bank import"), not with a vendor name. Only commission a PTE when no app covers most of the process.

## What data can a Business Central extension access and send?

An extension can read and change the records its permissions allow, and it can send data to outside services. Microsoft Learn lists what apps from other providers may do:

- contact other online services
- process or store data outside your organization's selected geographic region and compliance boundary
- share data with third parties
- include AI-powered functionality
- include content or links outside your organization's policies
- display UI that doesn't meet your accessibility standards

Microsoft also notes that installed apps can influence other features, including the accuracy of Business Central's AI features. Ask the publisher in writing which tables the app reads, which fields leave the system, where they are stored, how long copies are kept and who can access them. If a vendor can't answer that for an app that touches invoices or customer data, stop there.

## Who can install apps, and which permissions do they add?

Only users in the **D365 Extension Mgt.** user group or with the **EXTEN. MGT. - ADMIN** permission set can install or uninstall apps. Internal administrators and Microsoft 365 administrators can't install extensions by design, so use a delegated admin or a licensed user with that permission set.

Apps often bring their own permissions. A permission set extension adds permissions to an existing permission set; it can't remove any. That helps users start quickly, but it also means installing an app can widen what existing roles may do. After installation, review which permission sets changed and assign the app's own permission sets only to the roles that need them. A warehouse user may need the shipping action without seeing the bank details behind it.

## How do you test a Business Central extension in a sandbox?

Install the app in a sandbox, ideally a copy of production, and run your real cases there before production. A sandbox is a separate environment meant for testing, development and training that you can delete at any time.

Three details matter:

1. **Outbound calls are blocked.** In a sandbox, outbound HTTP calls from extensions are blocked by default to prevent accidental use of production services. Turn on **Allow HttpClient Requests** on the **Extension Settings** page for the app and any library it uses.
2. **Copies are safer, not identical.** Job queue tasks are stopped and some integration settings and passwords are cleared in the copy.
3. **Don't use it for load tests.** Sandboxes run in a different performance tier, so performance results aren't reliable.

Test the awkward cases: an incomplete address, a failed payment, a correction after posting. Let the people who do the work every day run the tests.

## How do updates work for installed extensions?

Marketplace apps update automatically when an environment moves to a new major version, and during other updates when the Business Central version requires it. Admins can also update an app on the **Manage Apps** page in the admin center, immediately or in the next update window.

The **Apps Update Cadence** setting on the **Environment Details** page decides whether apps also update with minor updates. It doesn't affect per-tenant extensions. When you uninstall an app, its data is preserved by default.

Keep a short register per extension with name, publisher, purpose, internal owner, support contact, permission sets, outside services and dependencies. When an update is announced, that register tells you what to retest and who signs off. It also puts a name on the last row of the checklist: update ownership. If an app causes performance trouble after go-live, the telemetry approach in [finding deadlocks and lock timeouts in AL extensions](https://www.m365.fm/community/u/mirko-p/blog/business-central-al-extension-deadlocks-and-lock-timeouts/) helps you find the culprit. For background on the concepts, see [Business Central extensions](https://www.m365.fm/entity/business-central-extensions/) and [per-tenant extensions](https://www.m365.fm/entity/per-tenant-extension/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/business-central/ui-extensions
- https://learn.microsoft.com/en-us/dynamics365/business-central/ui-extensions-other
- https://learn.microsoft.com/en-us/dynamics365/business-central/admin-manage-appsource-apps
- https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/tenant-admin-center-manage-apps
- https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/tenant-admin-center-update-management
- https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/environment-types
- https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-ext-object
