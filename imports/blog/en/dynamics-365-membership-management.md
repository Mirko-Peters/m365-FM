---
title: "Dynamics 365 Membership Management: Data Model and Licenses"
summary: "Dynamics 365 membership management works on accounts, contacts and a custom membership table. See the data model, the licenses and when not to use Sales."
status: approved
publish: true
author: mirko-p
date: 2026-12-27
render: v2
topics: [dynamics-365-sales, dataverse, power-apps, dynamics-365, dataverse-table-relationships]
video: e2c7Z2aT58g
video_title: "Dynamics 365 Sales: Why You Should Use It for Membership Management"
video_date: 2026-12-25
keypoints:
  - "Dynamics 365 Sales has no ready-made membership process: you add a custom membership table that links a contact to an account."
  - "Sales Enterprise has no limit on custom tables. Sales Professional is limited to 15 custom tables per application."
  - "Power Apps Premium users can work with non-restricted Dataverse tables, but restricted tables need a Dynamics 365 license to create, update or delete rows."
  - "A business process flow can block the next stage until required steps are filled in, for example documents received and payment cleared."
  - "Microsoft support for Fundraising and Engagement, which includes memberships, has a fixed end date: December 31, 2026."
faq:
  - q: "Can members renew online without a Dynamics 365 license?"
    a: "Yes, if they are external users. They need no Dynamics 365 user license, but they may not use the Sales interface itself. Microsoft names Power Pages as an option for external access, and it is licensed by authenticated or anonymous users per website per month. Employees and contractors who run your processes count as internal users and need licenses."
  - q: "Can a volunteer use a Team Members license to manage memberships?"
    a: "Don't plan on it. The Team Members license gives no access to custom apps. It allows up to 15 additional tables per Team Members app module, but only for Microsoft's pre-approved scenarios, which are largely employee self-service. In Sales, it lets users work with contacts but only read accounts. A volunteer who processes other people's memberships is likely to need a fuller license."
  - q: "Should one person have several membership records?"
    a: "Yes. Keep one contact per person and create one membership row for each term or membership type. The contact holds the identity, and the membership rows show past terms, lapses and parallel memberships without duplicate people."
  - q: "Does Dynamics 365 Sales collect membership fees?"
    a: "Not in this design. Dataverse holds the plan, due date and payment status, while a payment provider or finance system takes the money. An integration or a staff member then updates the status that the renewal process depends on."
---

Dynamics 365 membership management is possible, but Dynamics 365 Sales has no ready-made membership process. You keep accounts as organizations and contacts as members, then add a custom membership table for terms, plans and status. Extend Sales if your team already uses it. If you don't sell anything, a Power Apps app on Dataverse, the database under Dynamics 365 Sales, is usually the better fit.

## Which Dynamics 365 option should you use for membership management?

The right option depends on whether the same people also manage leads and opportunities.

| Your situation | Option to check first | Why |
|---|---|---|
| Your team already uses Sales Enterprise | Extend Sales with custom tables | No limit on custom tables, and members share contacts with sales |
| You have Sales Professional | Extend Sales, but count your tables | 15 custom tables per application |
| No leads, no opportunities | Model-driven Power Apps app on Dataverse | Same data model without the sales screens |
| Complex dues, chapters, events or web self-service | Partner solution for memberships | Less to build, but check its support and data model |
| You are a nonprofit on Fundraising and Engagement | Move to another solution | Microsoft's support end date is December 31, 2026 |

My rule of thumb: buy Sales because you sell, not because you have members.

## What does a membership data model in Dataverse look like?

You need one row per person, one row per organization and one row per membership term. A membership is a relationship between a member and an organization, so it needs its own table, not a yes/no field on the contact.

| Business term | Dataverse table | What it holds |
|---|---|---|
| Organization | Account (standard) | Company, chapter or household |
| Member | Contact (standard) | Name, email, phone |
| Membership | Custom | Member, organization, plan, term start, term end, status |
| Membership plan | Custom | Name, duration, fee, benefits |
| Payment schedule | Custom | Due date, amount, status |
| Committee, position | Custom | The body and its seats |
| Assignment | Custom | Member, position, term start, term end, voting rights |

Three design rules prevent most rework:

- **Don't create a separate "Member" table.** It duplicates people and separates them from the contact record that emails and activities link to.
- **Create a new membership row for each term.** Extending the old end date erases the renewal history.
- **Use a custom table when the link has its own data.** An assignment has dates and voting rights, so a native many-to-many relationship isn't enough. See [native or custom many-to-many relationships](https://www.m365.fm/community/u/mirko-p/blog/dataverse-many-to-many-relationship-native-vs-custom-table/).

Don't use the opportunity table for memberships. It is built around revenue and [closing as won or lost](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-opportunity-management-explained/), and a membership renews.

## How do you set up membership management in Dynamics 365 Sales?

Build the tables first, then the process, then the screens, all inside one solution.

1. **Create the custom tables** and their lookups to contact and account. Choose user or team ownership if regions should see only their own members.
2. **Create the lifecycle.** In the solution, select **New** > **Automation** > **Process** > **Business process flow**. Use five stages: Registration, Validation, Active, Renewal and Archive.
3. **Add stage gates.** Mark the steps "Documents received" and "Payment cleared" as required. A required Yes/No step must be set to Yes before the user can move on.
4. **Automate renewals.** Run a scheduled Power Automate flow each day that finds terms ending in 90, 60 or 30 days and creates a task or reminder.
5. **Test with a coordinator.** Watch them renew five members.

Microsoft allows up to 30 stages per process and 10 active processes per table. I recommend five to seven stages and a separate process for committee appointments.

A business process flow guides people, but it doesn't validate all data. Put rules such as "term end must be after term start" in a business rule with **Entity** scope, which applies on the server as well as on forms.

## How do you simplify the Dynamics 365 interface for membership teams?

Give the membership team its own [model-driven app](https://www.m365.fm/community/u/mirko-p/blog/create-model-driven-app-dataverse-forms-views-security/) with only the tables it needs, and leave Sales Hub alone. This needs Sales Enterprise or Power Apps Premium. With Sales Professional, you customize the Sales Professional app itself.

You can rename Contact to Member and Account to Organization. Microsoft says that if you change the display name of a system table, you should also update the messages that use the old name. Sales colleagues who share the environment will see the new names too. My recommendation: keep the standard names if a sales team works there too.

## Which Dynamics 365 license do you need for membership management?

Sales Enterprise covers unlimited custom tables, Sales Professional covers 15 per application, and Power Apps Premium covers custom apps without Dynamics 365 Sales. The US dollar list prices below come from Microsoft's licensing guidance, checked on December 26, 2026. The Power Apps price assumes annual billing.

| License | List price per user/month | What matters here |
|---|---|---|
| Sales Professional | $65 | 15 custom tables per application, no Sales Hub, no custom apps |
| Sales Enterprise | $105 | No limit on custom tables, custom apps in the same environment |
| Power Apps Premium | $20 | Unlimited custom apps, no create, update or delete on restricted tables |

**Restricted tables** are Dataverse tables that need a Dynamics 365 license to create, update or delete rows. Microsoft's guidance gives cases and knowledge articles as examples. It lists account and contact as examples of standard tables. Before you buy, ask Microsoft or your licensing partner to confirm the status of every other table you reuse.

Power Apps rights in Dynamics 365 licenses apply only in the context and the environment of the licensed application.

## Why use Dataverse instead of Excel to track memberships?

A spreadsheet usually shows only the current state of a membership, but you also need its history. When someone overwrites an end date, the previous term is gone. Emails and documents sit elsewhere.

Dataverse addresses this with related tables, security roles and auditing. Turn on auditing for the environment, the table and the column, or data changes won't be logged.

## How do you protect membership data in Dataverse?

Assign security roles by job, let teams own the records if regions should see only their own members, and restrict sensitive columns. Protect payment references and eligibility notes with [column-level security](https://www.m365.fm/community/u/mirko-p/blog/dataverse-column-level-security-setup-profiles-masking/), because hiding a field on a form doesn't secure it.

## Can you still use Fundraising and Engagement for memberships?

No, don't start a new membership project on Fundraising and Engagement, Microsoft's nonprofit solution. It has membership groups, categories and renewal dates, but Microsoft stopped offering licenses on January 1, 2025, and set December 31, 2026 as the end of support.

Microsoft also plans to transfer stewardship of the Common Data Model for Nonprofits to an organization called threshold. From February 1, 2027, Microsoft will no longer provide product engineering support for its own version.

## Sources

- [Dynamics 365 licensing guidance (Microsoft)](https://www.microsoft.com/licensing/guidance/Dynamics-365)
- [Power Platform licensing guidance (Microsoft)](https://www.microsoft.com/licensing/guidance/Power-Platform)
- [Dynamics 365 Team Members license overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/get-started/team-members-license)
- [Power Apps licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-licensing-faq)
- [Manage Dataverse auditing (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Business process flows overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview)
- [Create a business process flow (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow)
- [Create a business rule in Dataverse (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule)
- [Create and edit tables (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal)
- [Edit system table messages (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/edit-system-entity-messages)
- [Contact table reference (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/reference/entities/contact)
- [Memberships in Fundraising and Engagement (Microsoft Learn)](https://learn.microsoft.com/en-us/industry/nonprofit/fundraising-engagement-gifts-memberships)
- [Fundraising and Engagement retirement notice (Microsoft Learn)](https://learn.microsoft.com/en-us/industry/nonprofit/whats-new-fundraising-engagement-2024-07-16)
- [Common Data Model for Nonprofits (Microsoft Learn)](https://learn.microsoft.com/en-us/industry/nonprofit/common-data-model-for-nonprofits)
