---
title: "Dataverse Column-Level Security: Setup, Profiles and Masking"
summary: "Dataverse column-level security is set up in two steps: enable column security on the column, then grant Read, Create or Update in a column security profile."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [column-level-security, dataverse, dataverse-security-roles, dataverse-teams, power-platform-admin-center]
video: C-4Pn3YdDZA
video_title: "Dataverse Security Explained: The 3 Layers You Need to Know"
video_date: 2026-12-14
keypoints:
  - "Column-level security in Dataverse restricts who can read, create or update the value of a single column, while the rest of the row stays visible."
  - "Setup has two parts: turn on Enable column security for the column in a solution, then create a column security profile that grants permissions to users or teams."
  - "Column-level security never grants access to a row. A user needs record access from a security role before a profile can open a secured column."
  - "Column-level security does not apply to users with the System Administrator role. Microsoft Learn states that data is never hidden from system administrators."
  - "Lookup, formula, primary name and system columns such as createdon cannot be secured. Columns in virtual tables cannot be secured either."
  - "Masking rules show part of a secured text or number value using a regular expression, and require a managed environment."
  - "Microsoft advises using column-level security only where needed, because excessive use can reduce performance."
faq:
  - q: "Why does a user see a lock icon and asterisks instead of a value?"
    a: "The column is secured and the user is not in any column security profile that grants Read on it. Add the user, or a team the user belongs to, to a profile with Read set to Allowed. The user may need to refresh the browser before the change takes effect."
  - q: "Can I share one secured field on one record with one person?"
    a: "Yes. Dataverse supports field sharing for a specific record through the PrincipalObjectAttributeAccess table, with separate read and update access. It grants access to the secured column on that record only, so use it for exceptions and keep profiles as the main mechanism."
  - q: "Do calculated or prompt columns leak secured data?"
    a: "They can. Microsoft Learn warns that a calculated or prompt column that uses a secured column might display the data to users without permission to the secured column. Secure both the original column and the calculated or prompt column."
  - q: "Does the API tell me that a value is hidden?"
    a: "No. For a secured column without permission, the API returns no data, and the calling application can't distinguish a secured value from a null value. Keep this in mind when code treats empty values as missing data."
  - q: "Can a canvas app show the unmasked value?"
    a: "Only for users whose profile allows Read unmasked. Canvas apps can request it with Dataverse.Unmask, and code can use the UnMaskedData optional parameter. One Record allows unmasked data for single-row retrieves, All Records also for multi-row queries."
---

Dataverse column-level security protects single sensitive columns, such as a tax ID or salary, while the rest of the row stays visible. You set it up in two steps: turn on **Enable column security** for the column, then create a column security profile that grants Read, Create or Update to specific users or teams. Everyone else, except system administrators, sees a lock icon instead of the value.

## What is Dataverse column-level security?

Column-level security is the column layer of the Dataverse security model: it controls access to individual columns, not to tables or rows. Security roles decide which tables and how many rows a user can reach; column-level security decides who may see or change one column inside those rows. Microsoft Learn describes it as organization-wide and applying "to all data access requests", so it works in forms, views and the API alike.

It can stop two things: setting the value of a column, and viewing it. For viewing, you can hide the value completely or mask it so only part of it shows.

Think of it as the third check after roles and business units. If you need a refresher on the first two, see [record-level security for canvas apps in Dataverse](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/) and the [Dataverse security roles](https://www.m365.fm/entity/dataverse-security-roles/) entity page.

## How do you set up column-level security in Dataverse?

You need the System Administrator role. Enable security on the column first, then grant access through a profile.

### Step 1: Enable column security on the column

1. Sign in to Power Apps (make.powerapps.com) and select **Solutions**.
2. Open an unmanaged solution that contains the table, or create one and add the table.
3. Under **Objects** > **Tables**, select the table, then **Schema** > **Columns**.
4. Select the column, expand **Advanced options** and, under **General**, select **Enable column security**.
5. Select **Save**.

From then on, only system administrators can read or set the value until you add a profile.

### Step 2: Create a column security profile

1. In the Power Platform admin center, select **Manage** > **Environments** and pick the environment.
2. Select **Settings** > **Users + permissions** > **Column security profiles**.
3. Select **New Profile**, enter a name and description, and save.
4. On the **Teams** or **Users** tab, add the teams or users.
5. On the **Column Permission** tab, select the columns, select **Edit**, set the permissions and save.

My recommendation: add teams, not individual users. A team linked to a Microsoft Entra security group keeps profile membership in sync with your groups and makes audits shorter.

## What permissions does a column security profile grant?

A profile grants up to four permissions per secured column. The table shows what each one does.

| Permission | Options | What it controls |
|---|---|---|
| Read | Allowed / Not Allowed | Whether people can view the value. Masked values show if a masking rule applies. |
| Read unmasked | All Records / One Record / Not Allowed | Whether code can request the unmasked value. Default is Not Allowed. |
| Update | Allowed / Not Allowed | Whether people can change the value. |
| Create | Allowed / Not Allowed | Whether people can set the value when creating a row. |

Users outside every profile see a lock icon and asterisks on forms and views. Through the API, the secured value comes back empty, and the calling app can't tell it apart from a null value.

## Does column-level security grant access to a row?

No. Microsoft Learn states that column-level security "doesn't grant access to a record". A user must already have record access from a security role, team or sharing before a column security profile can open a secured column.

This explains a common support ticket. A user has Read with Organization access on the contact table and still sees a blank tax ID. The role is fine; the user is missing from the profile. The reverse also holds: a profile with Read on a column is useless if no role lets the user open the row.

## Can system administrators see secured columns?

Yes, always. Column-level security does not apply to users with the System Administrator role, and Microsoft Learn says data is "never hidden from system administrators". You will hear the claim that a secured column is hidden even from admins until they get a profile. That is not how the documented model works.

My rule of thumb: if the data must be hidden from IT staff, column-level security is not the control. Limit who holds System Administrator in that environment instead.

## Which columns can't be secured?

Not every column is eligible. The **Enable column security** checkbox stays disabled for these:

- Columns in virtual tables
- Lookup columns
- Formula columns
- Primary name columns, the text column shown in lookups
- System columns such as `createdon`, `modifiedon`, `statecode` and `statuscode`

File and image columns can be secured but not masked. Two leaks often catch people off guard. A calculated or prompt column built on a secured column can still display its data, so secure both. Composite columns such as `address1_composite` need every underlying `address1_` column secured, in both the contact and customeraddress tables.

## How do masking rules work with column-level security?

A masking rule shows part of a secured value and replaces the rest with a masked character, for example the last digits of an ID. Rules use regular expressions and apply to single-line and multi-line text and number columns.

- The environment must be a managed environment before you can add a masking rule to a secured column.
- You create a rule in a solution under **Security** > **Secured masking rule**, with a name prefix of `CLS_` or `New_`, a regular expression and a masked character.
- You attach it on the column under **Advanced options**, next to **Enable column security**.
- Grids, forms, Copilot and Excel reports always return the masked value.
- Users with Read see the masked value; only Read unmasked lets an app or code request the full value.

My recommendation: prefer masking over hiding when people need to confirm a value, such as matching a caller's ID, but must not copy it.

## When should you use column-level security?

Microsoft advises using column-level security only where needed, because excessive use can reduce performance. Microsoft Learn gives no fixed number of columns.

My rule of thumb: secure the handful of columns that would cause real harm if exposed (government IDs, bank details, salary), and solve everything else with roles, business units and teams. Changes also need a browser refresh on the user's side before they take effect, so test with a fresh session. For the wider platform picture, see [what is Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## Sources

- [Column-level security to control access (Power Platform admin)](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security)
- [Create and manage masking rules](https://learn.microsoft.com/en-us/power-platform/admin/create-manage-masking-rules)
- [Column-level security with code (Power Apps developer)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/column-level-security)
- [Ownership-based security in Microsoft Dataverse](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)
