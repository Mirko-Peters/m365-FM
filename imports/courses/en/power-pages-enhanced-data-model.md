# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Pages Enhanced Data Model Migration: Dev Guide (52 characters) |
| Meta description | Move a standard data model Power Pages site to the enhanced data model with pac pages migrate-datamodel: phases, code fixes, rollback. Dec 2026. (144 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-enhanced-data-model/` |
| Main keyword | Power Pages enhanced data model migration |
| Search intent | How-to for developers: "Our old portal still runs on the standard data model (adx_ tables). How do I migrate it to the enhanced data model, what breaks in my Liquid, FetchXML, JavaScript and plug-ins, and how do I roll back?" Audience: pro developers and technical leads who own a legacy Power Apps portal or Power Pages site |
| Secondary keywords | standard data model vs enhanced data model, pac pages migrate-datamodel, powerpagecomponent, adx_ tables migration, Power Pages solutions ALM, Power Pages customization report, migrate legacy Power Apps portal, Power Pages server logic, Power Pages enhanced authorization |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4581 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "migrate Power Pages standard data model to enhanced data model pac pages migrate-datamodel". The first page holds the Microsoft Learn migration article (several language copies), the Learn CLI reference for `pac pages`, an older Power Platform blog post that still calls the utility a preview, two Dynamics Community knowledge articles and a Tech Community post about leaving legacy portals.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: "Migrate standard data model sites to enhanced data model" | 4,000 | full command list, phases, status values, rollback | reference style; no worked example, no developer view of what to rewrite first, no link to the new authorization and server logic options |
| Learn: `pac pages` CLI reference | 1,500 | every switch of `migrate-datamodel` | no process, no order of commands |
| Power Platform blog (preview announcement) | 900 | why Microsoft built the tool | outdated: preview label, older prerequisites |
| Dynamics Community articles, Tech Community post | 600 to 1,500 | real error messages, business case | partial; little about Liquid, FetchXML and plug-ins on adx_ tables |

**Gaps this article fills:** No page joins the migration runbook with the code work a developer actually has to do. This article adds a decision table for the three modes, a developer-centric remediation plan for Liquid, FetchXML, JavaScript, plug-ins and custom columns, a worked example of a partner portal with a custom adx_webpage column, the ALM payoff after migration, a note on two Learn pages that contradict each other on Dynamics 365 templates, and the current status of server logic and enhanced authorization as of December 2026. Form validation in JavaScript is unit 13 and is only linked.

---

# Power Pages Enhanced Data Model Migration: Moving Off Legacy Portals

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Power Pages site on the standard data model keeps its configuration in many `adx_` tables that are not solution-aware. Microsoft now ships a migration utility in the Power Platform CLI, `pac pages migrate-datamodel`, that moves the configuration into the enhanced data model, rewires related records and switches the site [1]. You run it in four phases: pre-checks, configuration, migrate and activate, validate. The tool does not rewrite your custom Liquid, FetchXML, plug-ins or custom columns on `adx_` tables, so plan that code work first [1].

> **Key takeaways**
> - The enhanced data model stores site metadata in the Site Component table (`powerpagecomponent`) and exposes it through read-only virtual tables such as `mspp_webpage` [1][2].
> - Only enhanced data model sites and SPA code sites can use Dataverse solutions, Git integration and pipelines. Standard data model sites cannot [3][4].
> - Prerequisites as of December 2026: Power Platform CLI 2.11.2 or later, `CDSBasePortal` 9.3.2607.x or later, `PowerPages_Core` 1.0.2605.x or later, and an admin role [1].
> - Use mode `configurationData` in development, `configurationDataReferences` in test and production, and `all` only for a single simple environment [1].
> - A customization report lists code that touches `adx_` tables. It does not prove the site works; you still test [1].
> - Rollback is one command with `--revertToStandardDataModel`, but the standard and enhanced website records are separate, so changes after the switch need review [1].

> **About this unit:** This is unit 3 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [fusion teams and citizen architects](https://www.m365.fm/learn/course/power-platform-developer-advanced/fusion-development-teams/). This unit moves a legacy portal onto the enhanced data model. The next unit goes deeper into [Dataverse for developers: Web API, plug-ins and scalable data models](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/).

## Why a quiet legacy portal is still a problem

The video for this unit makes one point worth keeping: a legacy portal is not stable just because nobody complains. Many customer, partner and employee portals built years ago as Power Apps portals still run, but their configuration lives in a data model the platform has moved away from.

Microsoft's own description of the standard data model is direct. It "uses custom tables and is optimized for the configuration of each website component." Each component is a record in its own Dataverse table. Updating those tables "requires manual and time-consuming application of package updates" [2]. The enhanced data model replaces this with system tables, nonconfiguration tables and virtual tables [2].

For a developer, three consequences matter more than the table names:

1. **No solution-based ALM.** Standard data model sites "can't use solution-based ALM." You cannot add their configuration to a Dataverse solution or deploy it with pipelines in Power Platform [3]. You move them with `pac pages download` and `pac pages upload`, Build Tools or GitHub Actions instead [3].
2. **Manual platform updates.** On the enhanced data model, fixes and enhancements arrive automatically, without "manual application of package updates" [2].
3. **New features land on the new model.** Microsoft says new Power Pages features "are developed on the enhanced data model" [2].

The video also warns about "shadow logic" in Liquid templates and snippets. Treat that as a reason to audit, not as a documented platform fact.

### Which data model does my site use?

Check before you plan anything. Microsoft lists four ways [2]:

- Power Platform admin center: **Resources** > **Power Pages sites** > select the site > **Manage**. The **Data Model** field in **Site Details** shows Standard or Enhanced.
- The **Setup** workspace in Power Pages design studio.
- The management app name: **Portal Management** means standard, **Power Pages Management** means enhanced.
- The CLI: `pac pages list -v`.

The CLI is the one to script. It also gives you the website ID you need for every migration command [1].

## Standard vs enhanced data model at a glance

| Aspect | Standard data model | Enhanced data model |
|---|---|---|
| Where configuration lives | One custom table per component type, `adx_` prefix (for example `adx_webpage`, `adx_webtemplate`) [1][2] | System tables `powerpagesite`, `powerpagesitelanguage`, `powerpagecomponent`; component properties in a JSON content column [1][2] |
| How you read it in code | Query the `adx_` tables directly | Read-only virtual tables with `mspp_` prefix, or `powerpagecomponent` filtered by `powerpagecomponenttype` [1][2] |
| Can you modify the tables | Yes, which is how many custom columns appeared | No. System and virtual tables can't be modified, and they don't appear as relationship targets [2] |
| ALM | CLI download and upload, Build Tools, GitHub Actions [3] | Dataverse solutions, Git integration (preview), pipelines, environment variables for site settings [2][3] |
| Platform updates | Manual package upgrades [2][11] | Automatic [2] |
| Management app | Portal Management | Power Pages Management [2] |
| CLI switch | `--modelVersion 1` | `--modelVersion 2` [1][2] |

Two details trip up developers. First, not every `adx_` table moves. Only the metadata tables are consolidated into `powerpagecomponent`. Runtime tables such as `adx_invitation`, `adx_portalcomment` and `adx_externalidentity` stay on their schemas; the migration only rewires their lookups to point at the new component rows [1]. Second, the enhanced data model removes the Ad, Poll, Poll Option and Poll Submission tables [2]. If your portal still uses polls or ads, decide what replaces them before you migrate.

## Can your site be migrated?

The migration utility supports sites created from these templates as of December 2026: Starter layout 1 to 5, Application processing, Blank page, Program registration, Schedule and manage meetings, FAQ, and the Dynamics 365 Community, Customer Self-Service, Employee Self-Service and Partner portals [1]. Microsoft is explicit: "If a site's original template isn't listed here, don't run the migration utility for that site" [1].

Two notes for December 2026:

- **The Learn pages disagree.** The general enhanced data model page (dated July 2026) still says sites created from the four Dynamics 365 templates "can't be migrated yet" [2]. The newer migration page (dated October 2026) lists all four as supported [1]. Follow the newer page, but confirm in a full copy of production before you commit to a date.
- **Some templates stay on the standard model.** Customer Portal (Dynamics 365), Field Service, Modern Community and Order Returns create standard data model sites even when the environment setting is on [2]. They are not in the migration list either.

Older search results and a Power Platform blog post still call the utility a preview. The current Learn page carries no preview label [1].

## Prerequisites and preparation

Everything below comes from the migration article [1], with the versions as of December 2026.

| Requirement | Value | How to check |
|---|---|---|
| Power Platform CLI | 2.11.2 or later | `pac --version` |
| Base portal package | `CDSBasePortal` 9.3.2607.x or later | `pac solution list --includeSystemSolutions` |
| Power Pages core package | `PowerPages_Core` 1.0.2605.x or later | same command |
| Template EDM solution | for example `PowerPages_PartnerPortal_V2` for the Partner Portal | same command |
| Role | System Administrator, Dynamics 365 Administrator or Power Platform Administrator | to switch or revert the data model |
| Admin mode | background operations enabled if the environment is in administration mode | environment settings |

If a package is old, upgrade it in the Power Platform admin center under **Resources** > **Dynamics 365 apps** [1]. Package upgrades apply to every site in the environment that uses the package, and Microsoft recommends off-peak hours because sites can be unstable during the upgrade [11].

If the template's EDM solution is missing, install it with `pac application install --application-name "<template package name>"`. When that fails, create a temporary site from the same template with the enhanced data model setting on; that installs the solution, and you can delete the temporary site afterwards [1].

One more point that confuses many teams: the **Switch to enhanced data model** environment setting only controls new sites. "Turning on the setting doesn't migrate existing sites" [1].

### Record these values first

| Value | Why you need it |
|---|---|
| Website ID | every `migrate-datamodel` command [1] |
| Portal ID | switching and reverting. It is not the Power Pages app ID [1] |
| Friendly name and URL | to make sure you picked the right site |
| Data model version | must be Standard |

If `pac pages list -v` does not show the portal ID, the admin center shows it under **Site details**, or you can append `/_services/about` to the site URL while signed in with the right permissions [1].

Keep a migration record with IDs, environment URL, CLI and package versions, start time and command output [1]. Support asks for exactly these if a run stays in Running.

## The four migration phases

The process has four phases: pre-checks, configuration, migrate and activate, validate [1]. Phases 2 and 3 depend on the environment. Microsoft calls them the authoring track and the downstream track.

### Choose the mode per environment

| Environment | Mode | What happens |
|---|---|---|
| Development | `configurationData` | Migrate configuration, review the report, fix customizations, validate, capture the configuration in a solution [1] |
| Test or UAT | `configurationDataReferences` | Import the tested solution, migrate related records, activate, validate [1] |
| Production | `configurationDataReferences` | Import the validated managed solution, migrate related records, activate in a maintenance window [1] |
| Single environment or simple site | `all` | Configuration and related records in one run, only when you understand the customization impact [1] |

Configuration travels as a solution after the first migration in development; downstream environments only migrate references. Findings in test point to "an upstream ALM gap rather than work you should do locally" [1].

### Phase 1: pre-checks

```powershell
pac --version
pac auth list
pac auth who
pac auth create -u "https://contoso.crm.dynamics.com"   # only if needed
pac pages list -v
pac pages migrate-datamodel --webSiteId "<WEBSITE_ID>" --checkMigrationStatus
pac solution list --includeSystemSolutions
pac pages migrate-datamodel --webSiteId "<WEBSITE_ID>" --siteCustomizationReportPath "C:\PowerPagesMigration\partner"
```

The status check returns NotStarted, Reverted, Completed, Running or Failed; never start a second run while Running [1]. The customization report "doesn't change the site" [1], so run it months early. It is a free inventory of technical debt.

### Phase 2: configuration (authoring track)

1. Download a standard data model baseline for comparison:
   `pac pages download --webSiteId "<WEBSITE_ID>" --modelVersion 1 --path "<OUTPUT>\site-sdm"` [1].
2. Migrate configuration:
   `pac pages migrate-datamodel --webSiteId "<WEBSITE_ID>" --mode configurationData` [1].
3. Poll the status. Microsoft's sample loops once per minute for up to 30 minutes and notes that "a long-running operation isn't necessarily a failed operation" [1].
4. Fix the findings from the customization report (next section). If you change downloaded source, upload the folder that directly contains `website.yml` with `--modelVersion 1` [1].

Then add the site to a solution in development. On the Power Pages home page, open **Solutions**, create a solution, and use **Add existing** > **Site** > **Site** [4]. Remember two rules: new site components are not added to the solution automatically, and Dataverse tables used by the site must be added separately with **Add existing tables** [4].

### Phase 2: configuration (downstream track)

Import the solution with your pipeline or the CLI:

```powershell
pac solution import --path "<PATH_TO_SOLUTION_ZIP>" --activate-plugins true --publish-changes true
```

Then open Power Pages Management in the target environment and confirm the site record and configuration are present [1].

### Phase 3: related records and activation

```powershell
pac pages migrate-datamodel --webSiteId "<WEBSITE_ID>" --mode configurationDataReferences
pac pages migrate-datamodel --webSiteId "<WEBSITE_ID>" --checkMigrationStatus
pac pages migrate-datamodel --webSiteId "<WEBSITE_ID>" --updateDatamodelVersion --portalId "<PORTAL_ID>"
```

The last command deactivates the standard website record and activates the enhanced one [1]. Then restart the site in the admin center (**Resources** > **Power Pages sites** > site > **Restart**, or deactivate and activate if Restart is missing) [1]. Confirm the data model in the admin center, the design studio, Power Pages Management or `pac pages list -v` [1]. Do not judge by the look of the site: "The site URL and visual design don't change just because the active data model changed" [1].

### Phase 4: validate

Microsoft's validation checklist covers pages and content, authentication, authorization (web roles, table and column permissions, page access rules), forms and lists, Dynamics 365 template journeys, custom code, site settings and files, data references, and ALM [1]. Use test accounts for each important web role [1].

Keep browser developer tools open: console errors naming `adx_`, 401 or 403 from `_api` (permissions) and 500 errors (Liquid, FetchXML, plug-ins) are the usual signals [1].

Microsoft's definition of done is useful for a steering group: the site shows the enhanced data model, critical journeys pass, security behaves as expected, and "every high-impact customization finding is resolved or accepted" [1].

## What the tool does not fix: your code

This is the developer part of the migration. The report groups findings into four categories [1]. Here is how to handle each one, and what to look for that the report may not see.

| Finding | Typical legacy pattern | Fix on the enhanced data model |
|---|---|---|
| Custom column on an `adx_` metadata table | `new_regioncode` added to `adx_webpage` | New custom table with a lookup to `powerpagecomponent`; migrate the values; update code [1] |
| Relationship to an `adx_` metadata table | custom table with a lookup to `adx_webrole` | Recreate the relationship against `powerpagecomponent`; update forms, views, plug-ins, flows [1] |
| Liquid reading `adx_` tables | `entities['adx_weblinkset']` | Use a supported Liquid object such as `weblinks` [1][10] |
| FetchXML on `adx_` tables | `<entity name="adx_webpage">` | Query a virtual table or `powerpagecomponent` with a `powerpagecomponenttype` filter [1] |
| Plug-ins and classic workflows on `adx_` tables | plug-in step on Update of `adx_webpage` | Refactor and register on the enhanced table; test create, update, delete and security [1] |

### FetchXML: before and after

Microsoft's own example shows the pattern [1]. The legacy query:

```xml
<fetch>
  <entity name="adx_webpage">
    <attribute name="adx_name" />
    <filter>
      <condition attribute="adx_partialurl" operator="eq" value="home" />
    </filter>
  </entity>
</fetch>
```

The enhanced version filters `powerpagecomponent` by component type 2 (Web Page):

```xml
<fetch>
  <entity name="powerpagecomponent">
    <attribute name="name" />
    <filter type="and">
      <condition attribute="powerpagecomponenttype" operator="eq" value="2" />
      <condition attribute="partialurl" operator="eq" value="home" />
    </filter>
  </entity>
</fetch>
```

Keep the type values in a constants file so nobody hard-codes magic numbers. The values you need most often, from the reference table [1]:

| Component | Value | Component | Value |
|---|---|---|---|
| Web Page | 2 | Site Setting | 9 |
| Web File | 3 | Web Role | 11 |
| Web Link Set | 4 | Basic Form | 15 |
| Content Snippet | 7 | List | 17 |
| Web Template | 8 | Table Permission | 18 |

### Liquid: prefer objects over raw table access

Replace `entities['adx_*']` access with a supported object where one exists. Microsoft names `weblinks` as the example for navigation [1]. The `weblinks` object loads a web link set by name or ID [10]. Microsoft warns that "the returned object and available attributes can differ" [1], so retest each template that renders navigation, not just the home page.

### JavaScript: the report is not enough

The report covers Liquid, FetchXML, custom columns, relationships, workflows and plug-ins. Client-side JavaScript that calls the portals Web API is a separate risk. Two facts help you find it:

- The portals Web API does not support configuration tables such as `adx_contentsnippet`, `adx_entityform` or `adx_entitylist` [6]. Any script that still tries to touch them was already unsupported.
- The wildcard value `*` in the `Webapi/<table-name>/fields` site setting is deprecated, and requests for tables configured with `*` fail until you list explicit columns [6]. Fix this in the same project; it is a one-line change per table and a common cause of 403 or 400 errors after any upgrade.

Search the downloaded source for `adx_`, `/_api/` and `fields` settings.

The video makes a stronger point: client-side JavaScript is a suggestion, not a rule, because users can change it in the browser. For pricing, discounts or validation that must hold, move the logic server side. Power Pages server logic runs JavaScript on the server, "hidden from the browser and protected by web roles and table permissions," and can call Dataverse and external APIs without exposing keys [7]. The archived Power Pages release plan lists secure server-side logic as generally available since April 6, 2026, and the Learn overview carries no preview label [7][9]. For client-side form validation with Copilot help, see unit 13, [Power Pages form validation](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-form-validation/).

### Plug-ins and integrations

Plug-ins registered on `adx_webpage` or `adx_webrole` must be re-registered on the enhanced table and read the new schema [1]. External code (Azure Functions, data loads, reports) needs the same review: "If you develop any custom code or tools that use any of the standard data model tables, update the code" [2].

## Worked example: a partner portal with a custom column

**Situation.** A partner portal was created from the Partner Portal (Dynamics 365) template on the standard data model. Over five years the team added:

- a custom column `new_region` on `adx_webpage` to show region-specific pages,
- a Liquid web template that loops over `entities['adx_weblinkset']` to build the menu,
- a synchronous plug-in on Update of `adx_webpage` that writes an audit record,
- a client script that calls `/_api/contacts` with `Webapi/contact/fields` set to `*`.

**Step 1: inventory.** In a full copy of production, the team confirms Standard with `pac pages list -v` and generates the customization report. It lists the column, the Liquid template and the plug-in. The client script is not in the report; a text search over the downloaded source finds it.

**Step 2: packages.** `pac solution list --includeSystemSolutions` shows `PowerPages_Core` below 1.0.2605. They upgrade it in the admin center during off-peak hours and confirm `PowerPages_PartnerPortal_V2` is installed [1][11].

**Step 3: development migration.** They download the SDM baseline, run `--mode configurationData`, and poll until Completed [1].

**Step 4: remediation.**
- Create a custom table `new_pageregion` with a lookup to `powerpagecomponent` and a choice column for the region. Copy the values from the baseline with a small script. Update the Liquid that read `page.new_region` to read the related record instead.
- Replace the menu loop with `weblinks['Primary Navigation']` [10].
- Move the audit plug-in step to `powerpagecomponent`, filter by component type 2 in code, and test create, update and delete [1].
- Replace `*` in `Webapi/contact/fields` with `firstname,lastname,emailaddress1` [6].

**Step 5: package.** Add the site, its components, `new_pageregion` and the plug-in assembly to one solution [4]. Export as managed.

**Step 6: rehearsal.** Import, run `configurationDataReferences`, activate, restart and validate with a partner and an internal test user [1]. Empty region sections reveal a missing table permission on the new table. They fix it in development and repeat, as Microsoft advises: "Repeat remediation and rehearsal until all critical tests pass" [1].

**Step 7: production.** Back up production, confirm packages again, import the managed solution, run `configurationDataReferences`, switch, restart, validate, and only then reopen the site [1].

The site looks the same afterwards. The difference is that the next release goes through a pipeline instead of a manual upload.

## After the move: ALM you could not use before

Once the site is on the enhanced data model, it behaves like any other solution component:

- **One solution for the whole app.** The site, its model-driven app, flows and tables can ship together [2].
- **Git integration (preview)** for the site, syncing with an Azure DevOps Git repository [2][3].
- **Pipelines in Power Platform** for dev, test and production promotion [2][3].
- **Environment variables for site settings**, for example identity provider configuration that differs per environment [2][3].

Microsoft's ALM guidance adds four rules that save real time [3]:

- Add new site components to the solution before every release; they are not added automatically.
- Reactivate the site after its first deployment to a target environment.
- Clear the server-side cache on the target site if changes don't appear.
- Do not edit site configuration directly in test or production. It creates an unmanaged layer that hides later managed updates [3][4].

For the developer track, the CLI keeps working. Use `pac pages download` and `pac pages upload` with `--modelVersion 2` [2]. Build Tools in Azure DevOps and GitHub Actions also support enhanced sites [3]. Unit 12 covers that pipeline: [Azure DevOps pipelines with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/).

The one-time target environment preparation that standard sites needed is not required for enhanced sites [12].

## Security after migration: web roles and Dataverse roles

The video says the 2026 changes give every portal user "a native Dataverse identity" and map web roles to Dataverse security roles. That describes a real feature, but check the details. Microsoft's Power Platform developer blog describes **Enhanced Authorization** as an opt-in update in which each web role maps to a Dataverse security role and each external contact maps to a Dataverse system user per site [8]. These system users have no direct Dataverse access and need no extra license [8][13]. As of December 2026, Microsoft Learn labels the feature preview. You turn it on per site in the Power Pages admin center (site details, **Edit**, **Enable Enhanced Authorization**); it needs Power Pages Core 1.1.2605.258 and Dataverse Base Portal 9.3.2605.265 or later [13]. Neither source lists the enhanced data model as a prerequisite. On enhanced sites the web role mapping is stored in `powerpagecomponent` [8].

Consequences for developers if you opt in [8][13]:

- Plug-ins run in the mapped system user's context instead of the portal app user, so "some plugins could fail." Set the step's Run As configuration if the plug-in needs the old context.
- Secured columns are protected by default; the mapped user must be added to a column security profile. Column permissions configured for the Web API are bypassed.

Do not combine this switch with the migration. Migrate first, stabilize, then test enhanced authorization as its own change.

## Rollback

If validation finds a critical issue after activation:

```powershell
pac pages migrate-datamodel --webSiteId "<WEBSITE_ID>" --revertToStandardDataModel --portalId "<PORTAL_ID>"
```

Then restart the site, confirm Standard, rerun the critical tests, and keep the report and error details before the next attempt [1]. Plan the rollback decision before production night. Because "the standard and enhanced website records are separate records," content or configuration changed after the switch has to be reviewed before you revert [1]. A simple rule: freeze content edits during the validation window.

The CLI also has a `--resetMigration` switch [5]. Microsoft says an active migration "shouldn't be reset unless support or an approved runbook instructs it" [1].

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Turning on the environment setting and expecting existing sites to move | Nothing changes for existing sites [1] | Run the migration utility per site |
| Using the Power Pages app ID as portal ID | Activation fails or status shows Completed but site stays Standard [1] | Read the portal ID from Site details or `/_services/about` |
| Passing `--webSiteId` to `pac pages upload` | Unknown argument error [1] | The site is identified from `website.yml` |
| Running `all` in production | Configuration is migrated outside your ALM path | `configurationData` in dev, `configurationDataReferences` downstream [1] |
| Treating the report as a test plan | Untested journeys break | Validate every role and journey [1] |
| Editing config in production after go-live | Unmanaged layer hides later updates [3] | Change in dev, ship managed |
| Leaving `*` in Web API field settings | Requests fail [6] | List columns explicitly |

## Limits and licensing (as of December 2026)

- **Template scope.** Only the listed templates can be migrated [1]. Customer Portal, Field Service, Modern Community and Order Returns still create standard sites [2].
- **Removed tables.** Ad, Poll, Poll Option and Poll Submission are not in the enhanced model [2].
- **Read-only metadata.** You can't add columns or relationships to the system and virtual tables [2]. Extend with your own tables that look up to `powerpagecomponent` [1].
- **Git integration** for Power Pages is in preview [2].
- **No license line item for migration.** The Learn migration article lists roles and package versions, not a license [1]. Normal Power Pages licensing continues: portals Web API calls need a Power Pages license, anonymous calls count toward anonymous user capacity, and authenticated calls need authenticated user capacity [6].
- **Enhanced authorization** is in preview; its mapped system users need no extra license [8][13].

## FAQ

### How do I migrate a Power Pages site from the standard to the enhanced data model?

Use the Power Platform CLI command `pac pages migrate-datamodel`. Check prerequisites, generate the customization report, migrate configuration in development with `--mode configurationData`, ship it as a solution, run `--mode configurationDataReferences` in test and production, switch with `--updateDatamodelVersion --portalId`, restart and validate [1].

### Does enabling the enhanced data model in the admin center migrate my existing site?

No. The setting only controls which data model new sites use. Existing sites must be migrated one by one [1][2].

### What happens to my adx_ tables after migration?

Metadata tables such as `adx_webpage` and `adx_webtemplate` are consolidated into `powerpagecomponent`. Runtime tables such as `adx_invitation` and `adx_externalidentity` keep their schemas, and their lookups are rewired to the new component records [1].

### Can I add a standard data model site to a Dataverse solution?

No. Solutions and pipelines in Power Platform require the enhanced data model. Standard sites use CLI download and upload, Build Tools or GitHub Actions [3][4].

### Can I roll back after switching to the enhanced data model?

Yes, with `pac pages migrate-datamodel --revertToStandardDataModel --portalId`. Restart and retest afterwards, and review changes made after the switch, because the two website records are separate [1].

### Do I need to rewrite my Liquid and FetchXML?

Only where they read `adx_` metadata tables directly. Replace them with Liquid objects such as `weblinks`, virtual tables, or `powerpagecomponent` queries filtered by component type [1][10].

## Conclusion and next steps

Moving off a legacy portal is mostly a code project with a migration command at the end. The CLI utility handles the data, status, activation and rollback. Your job is the inventory and the fixes for code that still assumes `adx_` tables. Rehearse in a production copy, ship a managed solution, then switch production.

Next steps:

1. Run `pac pages list -v` across your environments and list every site still on Standard.
2. Generate the customization report for each one. It changes nothing and shows the size of the job.
3. Check that each site's original template is on the supported list.
4. Plan a rehearsal in a production copy with a maintenance window and a written rollback decision.
5. After go-live, move secrets and must-hold rules from client JavaScript into server logic.

Continue with unit 4, [Dataverse for developers: Web API, plug-ins and scalable data models](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/), where the plug-in and query rules used here are covered in depth. The full course is at **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**. For background, see the m365.fm entries on [Power Pages](https://www.m365.fm/entity/power-pages/), [Liquid](https://www.m365.fm/entity/liquid/), the [Power Pages Web API](https://www.m365.fm/entity/power-pages-web-api/), [Power Pages server logic](https://www.m365.fm/entity/power-pages-server-logic/) and the [Power Platform CLI](https://www.m365.fm/entity/power-platform-cli/), and the blog post on [governance, security and best practices for AI-assisted Power Pages](https://www.m365.fm/community/u/mirko-p/blog/governance-security-and-best-practices-for-ai-assisted-power-pages/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com/MicrosoftDocs, because WebFetch has an hourly limit; the date is the page's `ms.date`.

1. Migrate standard data model sites to enhanced data model (last updated October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/migrate-enhanced-data-model (S; also S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/admin/migrate-enhanced-data-model.md)
2. Enhanced data model (ms.date July 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/enhanced-data-model (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/admin/enhanced-data-model.md)
3. Overview of Power Pages ALM (ms.date November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/power-pages/portals-alm (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/alm/power-pages/portals-alm.md)
4. Use solutions with Power Pages (ms.date November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/power-pages/power-pages-solutions (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/alm/power-pages/power-pages-solutions.md)
5. Microsoft Power Platform CLI pages command group (generated reference, current version). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pages (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/developer/cli/reference/pages.md)
6. Portals Web API overview (ms.date October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/web-api-overview (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/configure/web-api-overview.md)
7. Power Pages server logic overview (ms.date May 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/server-logic-overview (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/configure/server-logic-overview.md)
8. A deep dive into Power Pages Enhanced Authorization (July 31, 2026). Microsoft Power Platform Developer Blog. https://devblogs.microsoft.com/powerplatform/power-pages-enhanced-authorization/ (S)
9. Power Pages planned features, 2025 release wave 2 (last updated September 3, 2026; archived). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/release-plan/2025wave2/power-pages/unify-power-pages-authorization-merging-web-role-dataverse-security-role (S; the URL now shows the planned features list)
10. Available Liquid objects (ms.date August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/liquid/liquid-objects (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/configure/liquid/liquid-objects.md)
11. Update the Power Pages solution (ms.date February 3, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/update-solution (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/admin/update-solution.md)
12. Migrate website configuration (ms.date July 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/migrate-site-configuration (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/admin/migrate-site-configuration.md)
13. Enable enhanced authorization (preview) (ms.date July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/unify-pages-security-with-dataverse (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/security/unify-pages-security-with-dataverse.md)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 3 "Moving off legacy portals". Video: oR2EjykxGr0 "Legacy Power Apps Portals: Hidden Risks and Costs" (English summary and German transcript reviewed).
- Video flags: "Wave 1 2026 gives every portal user a native Dataverse identity" matches the opt-in Enhanced Authorization feature [8], which Learn labels preview as of December 2026 [13]. Not repeated, no source: legacy specialists inflate operating budgets by 40 to 60 percent; a 70 percent reduction in operating costs; Liquid customizations "don't appear in Dataverse audit"; AI agents "cannot use" legacy portals. "Server-side JavaScript the user never sees" is now Power Pages server logic [7][9].
- Contradiction: [2] (July 2026) says the four Dynamics 365 templates can't be migrated yet; [1] (October 2026) lists them as supported. Text follows [1] and advises a rehearsal. Recheck when [2] is updated.
- [9]: the release plan URL now resolves to the archived 2025 wave 2 planned features list; server-side logic GA April 6, 2026 is taken from that list. The specific "unify authorization" feature page content was not shown.
- Not from a source: worked example (partner portal), the advice not to combine enhanced authorization with the migration, the text-search tip for client scripts, the content freeze rule (our guidance).
- Boundaries: form validation (unit 13), Build Tools pipelines (unit 12), plug-in depth (unit 4) only linked. No exam codes, no em dashes, no YouTube links.
- Volatile: package and CLI versions, template list, preview status of Git integration, enhanced authorization status. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from sources [1] to [12], all opened today. [1] opened twice: GitHub Markdown and live Learn page via WebFetch (title, last updated date, no preview label, prerequisite versions confirmed).
- Internal links checked: course page (About box and conclusion), units 2, 4, 12, 13 (slug list). Entities power-pages, liquid, power-pages-web-api, power-pages-server-logic, power-platform-cli, mirko-peters (data/entities.json). Blog post governance-security-and-best-practices-for-ai-assisted-power-pages (data/sidebar_related.json, blog:mirko-p/...).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4536.

### Round A: fact check 2026-12-04

- Rechecked against the GitHub sources of [1], [2], [6], [7] and the live archived release plan [9] (WebFetch): CLI 2.11.2, CDSBasePortal 9.3.2607.x, PowerPages_Core 1.0.2605.x, template list incl. the four Dynamics 365 portals and their EDM solutions [1]; "can't be migrated yet" note and the four standard-only templates still in [2]; `*` wildcard deprecation and unsupported config tables [6]; server logic overview without preview label [7]; server-side logic public preview October 13, 2025 and GA April 6, 2026 in [9] (archived as of October 2026).
- Enhanced Authorization: found the Learn page "Enable enhanced authorization (preview)" [13] (new source, opened today). Text now says preview, adds the admin center switch, the package versions and the Web API column permission bypass. Corrected "mapping for enhanced sites is stored in powerpagecomponent" to the web role mapping only (contact mappings use the PowerPagesUserMapping table per [8], rechecked via WebFetch).
- Template conflict between [1] and [2] confirmed and kept; consistent with the Power Platform Foundations unit `power-pages-vs-power-apps-portals`.
- Word count (`wc -w`, H1 to end of conclusion): 4580.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer. Meta title 52, description 144 characters; FAQ 6; course page 2x; previous (2) and next (4) unit links correct.
- Expert fix: worked example step 6 blamed "403 errors from `_api`" on a missing table permission for the new table, which is read through Liquid, not the Web API; now "empty region sections". Limits list names the four standard-only templates (rechecked in the GitHub source of [2]) so they are not confused with the four migratable Dynamics 365 templates. Cut "It takes minutes." to stay under the cap.
- No exam codes, no em dashes, no YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4581.
