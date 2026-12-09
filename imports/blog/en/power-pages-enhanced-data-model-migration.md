---
title: "Power Pages Enhanced Data Model Migration for Legacy Portals"
summary: "Power Pages enhanced data model migration for legacy Power Apps portals: supported templates, PAC CLI steps, customizations to fix and how to roll back."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [power-pages, dataverse, power-platform-cli, power-platform, governance]
video: oR2EjykxGr0
video_title: "Legacy Power Apps Portals The Silent Budget Killer"
video_date: 2026-10-29
keypoints:
  - "Power Apps portals are now Power Pages. Many older sites still run on the standard data model, which stores configuration in adx_ tables."
  - "The enhanced data model stores site configuration in the Site Component table (powerpagecomponent) and is the default for all new sites."
  - "Turning on the Switch to enhanced data model setting does not migrate existing sites. Each site must be migrated with the PAC CLI utility."
  - "The migration needs Power Platform CLI 2.11.2 or later and a System Administrator, Dynamics 365 Administrator or Power Platform Administrator role."
  - "The utility does not rewrite custom Liquid, FetchXML, plug-ins or custom columns that depend on adx_ tables. The customization report lists them."
  - "A migrated site can be reverted with pac pages migrate-datamodel --revertToStandardDataModel, followed by a site restart."
faq:
  - q: "Does the site URL change after the migration to the enhanced data model?"
    a: "No. Microsoft Learn states that the site URL and visual design don't change when the active data model changes. To confirm the switch, check the data model in the Power Platform admin center, the Power Pages Management app or the output of pac pages list -v."
  - q: "Is the standard data model being retired?"
    a: "Microsoft Learn doesn't give a retirement date for the standard data model. Existing sites keep running on adx_ tables. New Power Pages features and platform improvements are developed on the enhanced data model, so standard sites fall further behind over time."
  - q: "What happens to records like invitations and external identities?"
    a: "Transactional tables such as adx_invitation, adx_portalcomment and adx_externalidentity are not moved. They keep their schema and data, and their lookups to configuration records are rewired to the new powerpagecomponent rows."
  - q: "Can I migrate a site built from the Field Service or Order Returns template?"
    a: "Not with the utility today. Those templates still use the standard data model, and Microsoft Learn says not to run the migration utility for a site whose original template isn't on the supported list. Check the list again before you plan the project."
  - q: "How long should I wait for a migration run to finish?"
    a: "Microsoft's sample script polls the status once a minute for up to 30 minutes. Watch for the Completed, Failed or Reverted status with the --checkMigrationStatus switch before you move to the next phase."
---

Power Pages enhanced data model migration is the supported way to modernize a legacy Power Apps portal: you run the Power Platform CLI utility, which copies the site's configuration from the old adx_ tables into the Site Component table and switches the site over. Custom Liquid, FetchXML and plug-ins that read adx_ tables need manual fixes, and you can revert if tests fail.

Power Apps portals became [Power Pages](https://www.m365.fm/entity/power-pages/), but the rename did not move old sites to the new storage model. Many portals built five or more years ago still run on the standard data model. They work, and that is exactly why they get ignored.

## What is the standard data model in Power Pages?

The standard data model stores every site component as a record in its own custom Dataverse table, such as adx_webpage, adx_webtemplate, adx_contentsnippet or adx_sitesetting. The enhanced data model consolidates that configuration into one system table, the Site Component table (`powerpagecomponent`).

The difference matters for operations more than for visitors. Microsoft Learn says sites on both models have functional parity and the same design studio experience. What changes is how the site is packaged, updated and deployed.

| Aspect | Standard data model | Enhanced data model |
|---|---|---|
| Configuration storage | Separate adx_ tables per component | Site Component table (powerpagecomponent) |
| Default for new sites | No | Yes |
| Solution-aware deployment | No | Yes, site and dependencies in one solution |
| Platform updates | Manual package updates | Delivered automatically |
| Pipelines, Git integration (preview), environment variables | Not described | Supported |
| New Power Pages features | Not the focus | Developed here |

If you are new to the underlying tables, the [Dataverse beginners guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) explains the storage layer, and [what Microsoft Power Pages is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-power-pages-external-websites-explained/) covers the product itself.

## Why should you migrate a legacy portal to the enhanced data model?

Because the standard model keeps you outside normal Power Platform ALM. Enhanced sites travel in Dataverse solutions, run through Pipelines in Power Platform and pick up fixes without manual package updates.

The cost of a legacy portal is rarely the hosting. It is the manual work around it: package updates someone must remember, configuration that can't move cleanly between development, test and production, and custom code nobody wants to touch. Microsoft Learn states that "New Power Pages features and platform improvements are developed on the enhanced data model." A site that stays on adx_ tables slowly drifts away from where the product is going.

My rule of thumb: if a portal still gets changes more than a few times a year, migrate it. If it is frozen and scheduled for retirement, document it and leave it alone.

## Which legacy Power Apps portals can be migrated?

Only sites built from a supported template. The migration page lists Starter layout 1 to 5, Application processing, Blank page, Program registration, Schedule and manage meetings, FAQ, and the Community, Customer Self-Service, Employee Self-Service and Partner Portal templates for Dynamics 365.

Be careful with those four Dynamics 365 templates. The migration page (updated October 2026) lists them as supported, but the enhanced data model overview (updated July 2026) still says sites created from Community, Customer Self Service, Employee Self Service and Partner Portal "can't be migrated yet." Until both pages agree, test the migration of such a site in a copy of the environment first, and check that the template's enhanced solution is installed and the package versions meet the prerequisites.

The Customer Portal, Field Service, Modern Community and Order Returns templates for Dynamics 365 still create standard data model sites, and they are not on the supported migration list. Microsoft is explicit: "If a site's original template isn't listed here, don't run the migration utility for that site."

Also note that turning on the **Switch to enhanced data model** environment setting only affects new sites. It does not migrate anything that already exists.

## What do you need before you start?

You need Power Platform CLI 2.11.2 or later, CDSBasePortal 9.3.2607.x or later, PowerPages_Core 1.0.2605.x or later, and the System Administrator, Dynamics 365 Administrator or Power Platform Administrator role. If the environment is in administration mode, background operations must be enabled.

The pre-checks follow a fixed order:

1. Confirm the CLI with `pac --version` and the target environment with `pac auth who`.
2. Install the enhanced template solution, either by provisioning a site of that template with the enhanced data model in the admin center or with `pac application install`. If the CLI install fails, create a temporary site from the same template in design studio.
3. Run `pac pages list -v` and record the website ID, the portal ID and the data model version, which must show Standard. The portal ID is not the Power Pages app ID.
4. Check for an earlier attempt with `--checkMigrationStatus`.
5. Generate the customization report with `--siteCustomizationReportPath`. This step changes nothing on the site.

## How does the migration run, step by step?

It runs in phases, not as one click. The order across environments:

1. **Development:** download a baseline with `pac pages download`, migrate configuration with `--mode configurationData`, fix the findings from the customization report and upload the site.
2. **Test and production:** import that configuration through a solution, confirm it in the Power Pages Management app, then migrate related records with `--mode configurationDataReferences` and wait for the Completed status.
3. **Switch:** run `pac pages migrate-datamodel` with `--updateDatamodelVersion` and the portal ID.
4. **Restart and confirm:** restart the site in the Power Platform admin center under **Resources** > **Power Pages sites** (or deactivate and activate it if Restart isn't available), and check that the data model shows Enhanced.

If you work in a single environment and don't use the solution path, the `all` mode does both data steps in one operation. Use it only when you understand the customization impact.

The old website record is deactivated and the enhanced record becomes active. Transactional tables such as adx_invitation and adx_externalidentity stay in place, with their lookups rewired to the new component rows.

## Which customizations break during the migration?

Anything that reads or writes adx_ configuration tables directly. Microsoft Learn warns that the utility "doesn't automatically update every customization that directly depends on standard data model tables."

- **Liquid:** replace direct `entities['adx_*']` access with a supported object, such as `weblinks`, and check the returned attributes.
- **FetchXML:** query `powerpagecomponent` and filter on `powerpagecomponenttype` instead of querying adx_webpage.
- **Custom columns and relationships** on adx_ tables: move the data to a custom table with a lookup to powerpagecomponent.
- **Plug-ins and workflows** registered on adx_ tables: re-register them and test create, update, delete and security behavior outside production.

This is also the moment to clean up old client-side JavaScript that enforces business rules. Server logic in Power Pages runs JavaScript on the server, where it is hidden from the browser and governed by web roles and table permissions. My recommendation: treat every validation rule found in a browser script as a finding in the same report.

## How do you test and roll back?

Test pages, sign-in, web roles, table and column permissions, forms, lists, site settings and ALM. In the browser developer tools, look for console errors that mention adx_, HTTP 401 or 403 responses from `_api` and HTTP 500 errors from Liquid or FetchXML.

If critical journeys fail, revert with `--revertToStandardDataModel` and the portal ID, restart the site and rerun the tests. Microsoft considers the migration complete only when the site shows the enhanced data model, critical journeys pass, security behaves as expected and every high-impact finding is resolved or accepted. Changes made after the switch need review before a revert, because both website records are separate.

## Sources

- https://learn.microsoft.com/en-us/power-pages/admin/migrate-enhanced-data-model
- https://learn.microsoft.com/en-us/power-pages/admin/enhanced-data-model
- https://learn.microsoft.com/en-us/power-pages/configure/server-logic-overview
