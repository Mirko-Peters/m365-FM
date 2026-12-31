---
title: "Power BI Embedded Row-Level Security: How to Set It Up"
summary: "Power BI Embedded row-level security works through an effective identity in the embed token, or through the user's own sign-in. Setup, limits and tests."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [power-bi-embedded, row-level-security, embedded-analytics, entra-id, service-principal, fabric-capacity]
video: sMEQ7jFtrbk
video_title: "Stop Building Failed Dashboards: Azure AD & Power BI Integration"
video_date: 2026-12-30
keypoints:
  - "In embed for your customers, your app passes a username and at least one RLS role as the effective identity when it generates the embed token."
  - "In embed for your organization, users sign in with Microsoft Entra ID and Power BI applies the RLS roles assigned to them in the service."
  - "Role assignments in the Power BI service have no effect on RLS when the app uses an embed token."
  - "If the identity is missing for an RLS model, a service principal gets no token, while a master user gets one that returns all data."
  - "CUSTOMDATA() lets an RLS rule filter on a string that the app passes in the customData field of the effective identity."
  - "Report filters personalize an embedded report. They don't replace RLS as the data boundary."
  - "In embed for your customers, production requires a capacity for every workspace that holds an embedded report or its semantic model."
faq:
  - q: "Do my customers need a Power BI license to view an embedded report with RLS?"
    a: "Not in embed for your customers, where viewers need no Power BI license and your app needs a capacity in production. In embed for your organization, each user needs a Power BI license. A free license is enough only if the content runs on F64 or larger, or on a P capacity."
  - q: "Can I pass more than one role in an embed token?"
    a: "Yes. The Generate Token API accepts up to 50 roles per effective identity, and a role name can have up to 50 characters. Roles are additive, so a second role can only add rows. One role per persona is a simple default."
  - q: "How long does an embed token with RLS last?"
    a: "At most as long as the Microsoft Entra token that was used to create it, and that token expires after an hour. You can shorten the lifetime but not extend it. Before it expires, generate a new token with the same identity on your server and pass it to the report with setAccessToken."
  - q: "Does row-level security work with embedded paginated reports?"
    a: "Yes, but the setup differs. In embed for your customers, only a service principal can generate the token, not a master user. The report filters on the built-in UserID field, and your app passes that value as the username in the effective identity."
  - q: "Can the embedded user's identity be passed through to the data source?"
    a: "Only in a narrow case. For embed for your customers, Microsoft supports single sign-on for DirectQuery to Azure SQL Database, using an identity blob that contains a Microsoft Entra access token. Other DirectQuery sources don't support SSO in this scenario."
---

Power BI Embedded row-level security (RLS) works in one of two ways. If you embed for customers, your server generates an embed token that contains an effective identity: a username and one or more RLS roles. If you embed for your organization, users sign in with Microsoft Entra ID and Power BI applies the roles assigned to them.

## Which embedding model decides how RLS works?

The embedding model decides who tells Power BI which user is looking: your app or the user's own sign-in.

| | Embed for your customers | Embed for your organization |
|---|---|---|
| Also called | App owns data | User owns data |
| Typical audience | External users | Employees |
| Who authenticates to Power BI | Service principal or master user | The user, through Entra ID |
| Token in the browser | Embed token | Microsoft Entra token |
| Source of the RLS identity | Effective identity set by your app | The signed-in user |
| Role members in the service | Ignored | Required |
| Viewer license | None | Power BI license per user |

My recommendation: choose embed for your organization if every viewer has a licensed account in your tenant, and embed for your customers if your app has its own login.

## How do Entra ID and Power BI security work together?

Entra ID authenticates the caller, and the semantic model's RLS roles decide which rows come back.

- **Embed for your organization:** Map Entra security groups to RLS roles in the semantic model's **Security** settings. RLS only restricts Viewers. Workspace Admins, Members and Contributors see all rows.
- **Embed for your customers:** Microsoft states that assigning users to roles in the service "doesn't affect RLS or OLS when using an embed token." RLS permissions of an identity in the token always apply, even though RLS normally skips Admins, Members and Contributors. Your app must map its user or an Entra group to a role name.

The video recommends dynamic group rules in Azure AD, now Microsoft Entra ID, instead of manual lists. These need an Entra ID P1 or Intune for Education license.

## How do you set up row-level security in Power BI Embedded?

For embed for your customers, define the role in the model, then send the identity with every token request.

1. **Create the role** in Power BI Desktop under **Modeling** > **Manage roles**. A dynamic rule could be `[CustomerId] = USERNAME()`.
2. **Publish** the model and report. The identity that generates the token must be a member or admin of both workspaces if the model and report are separated.
3. **Authenticate the user** in your app and look up the customer and persona on the server.
4. **Generate the embed token** with `POST https://api.powerbi.com/v1.0/myorg/GenerateToken`, passing `username`, `roles` and `datasets` in the identity.
5. **Embed the report** and renew the token before it expires.

This request body is adapted from Microsoft's documentation and untested:

```json
{
  "datasets": [{ "id": "<semantic-model-id>" }],
  "reports": [{ "id": "<report-id>" }],
  "identities": [
    {
      "username": "customer-0042",
      "roles": ["CustomerViewer"],
      "datasets": ["<semantic-model-id>"]
    }
  ]
}
```

With a dynamic role, the username is the filter value and needn't be a real account. With a static role such as `[Region] = "East"`, any string works, because the role alone sets the filter.

Without an effective identity, `USERNAME()` and `USERPRINCIPALNAME()` don't return the end user when a service principal embeds the report.

My rule of thumb: derive the username and role from the server-side session, never from the browser.

## When should you use CUSTOMDATA() instead of USERNAME()?

Use `CUSTOMDATA()` when the filter value isn't a user name, for example a tenant ID or app role. The rule could be `[AppRole] = CUSTOMDATA()`, and your app passes the value in the `customData` field.

You still send a username and role. The API supports `customData` for cloud models and live connections to Azure Analysis Services. There, the username must match the identity that calls the API: the master user's UPN or the service principal's object ID. The username is limited to 256 characters and shouldn't contain spaces.

## How do you set up RLS roles for different user types?

Create one role per persona, such as executive, analyst or team lead, and let a mapping table decide which rows each person gets. Before writing DAX, agree on a role map that lists persona, Entra group or app role, RLS role, allowed rows and owner. For manager chains, see [dynamic RLS with an org hierarchy](https://www.m365.fm/community/u/mirko-p/blog/power-bi-dynamic-row-level-security-with-org-hierarchy/).

RLS filters rows only. Unlike the video suggests, it doesn't control which tabs appear. Use [object-level security](https://www.m365.fm/entity/object-level-security/) to hide tables or columns, and your app to choose the page. See [what RLS protects and what it doesn't](https://www.m365.fm/community/u/mirko-p/blog/power-bi-row-level-security-what-it-protects/).

Write rules so that unexpected usernames return no rows: end conditional rules with `FALSE()`, not `TRUE()`.

## Can report filters replace row-level security?

No. Filters personalize a report, and RLS secures the data. The Power BI JavaScript API can set filters at report, page or visual level, and can hide or lock them in view mode. Assume a user can remove any client-side filter.

## How do you scale RLS in Power BI Embedded to many customers?

Decide on tenant isolation first, then load-test the capacity.

| Situation | Suggested design |
|---|---|
| Relatively few customers, small to medium model | One semantic model with dynamic RLS |
| A few large customers with departments | Static and dynamic RLS combined, OLS if needed |
| Thousands of customers | One workspace per customer, plus RLS inside each customer |

- **Capacity:** Free embed trial tokens are for development only. A capacity removes the token limit.
- **Workspaces:** A service principal without profiles is limited to 1,000 workspaces. For new multitenant solutions, Microsoft now recommends starting with a dedicated service principal per customer. Profiles remain a valid option.
- **Load test:** Simulate up to a few dozen concurrent users, extrapolate, and watch the Fabric Capacity Metrics app.
- **Model:** Filter dimension tables rather than fact tables.

For viewer licenses, compare [Pro, Premium Per User and Fabric capacity](https://www.m365.fm/community/u/mirko-p/blog/power-bi-pro-vs-premium-per-user-vs-fabric-capacity-licensing/).

## How do you test RLS in an embedded report?

Test with real embed tokens, because **Test as role** in the Power BI service doesn't simulate embedded authentication.

| Test | Expected result |
|---|---|
| Customers A and B, same report | Each sees only their own rows |
| Unknown username, dynamic role | No rows |
| No identity, service principal | Token generation fails |
| No identity, master user | Token works and returns **all** data |

My recommendation: use a service principal, so a forgotten identity causes an error instead of a leak. If results are still wrong, see [why Power BI RLS isn't working](https://www.m365.fm/community/u/mirko-p/blog/power-bi-rls-not-working-causes-fixes/).

## Sources

- [Security in Power BI embedded analytics](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-row-level-security)
- [Embed a report with cloud-based RLS](https://learn.microsoft.com/en-us/power-bi/developer/embedded/cloud-rls)
- [Generate an embed token](https://learn.microsoft.com/en-us/power-bi/developer/embedded/generate-embed-token)
- [Generate Token REST API](https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token/generate-token)
- [Permission tokens for embedding](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embed-tokens?tabs=embed-for-customers)
- [Row-level security with Power BI](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [RLS guidance](https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)
- [Power BI embedded analytics overview](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-analytics-power-bi)
- [Embed Azure Analysis Services content](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embed-azure-analysis-services)
- [RLS for paginated reports](https://learn.microsoft.com/en-us/power-bi/developer/embedded/paginated-reports-row-level-security)
- [RLS with single sign-on](https://learn.microsoft.com/en-us/power-bi/developer/embedded/rls-sso)
- [Capacity and SKUs](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-capacity)
- [Capacity planning](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-capacity-planning)
- [Move to production](https://learn.microsoft.com/en-us/power-bi/developer/embedded/move-to-production)
- [Multitenancy and service principal profiles](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embed-multi-tenancy)
- [Control report filters](https://learn.microsoft.com/en-us/javascript/api/overview/powerbi/control-report-filters)
- [Refresh the access token](https://learn.microsoft.com/en-us/javascript/api/overview/powerbi/refresh-token)
- [Dynamic membership group rules](https://learn.microsoft.com/en-us/entra/identity/users/groups-create-rule)
