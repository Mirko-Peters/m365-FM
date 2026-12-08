---
title: "Least Privilege Graph Permissions: How to Choose the Right One"
summary: "Least privilege Graph permissions: prefer delegated or resource-scoped access, pick the narrowest constraint, and justify every permission before admin consent."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [microsoft-graph-permissions, least-privilege, admin-consent, app-registration, graph]
video: fJhmNpkRdYU
video_title: "Microsoft Graph Permissions: How to Secure Your M365 Data"
video_date: 2026-11-30
keypoints:
  - "A Microsoft Graph app is overprivileged when it holds an unused permission or a reducible one that has a lower-privileged counterpart."
  - "Microsoft recommends resource-specific consent first, delegated permissions second and application permissions only when neither works."
  - "With delegated permissions, an app can never access anything the signed-in user couldn't access."
  - "A permission name without a constraint is limited to data owned by the signed-in user. The constraint All extends it to the whole tenant."
  - "Sites.Selected and the other Selected scopes give no access at all until a site, list or file is explicitly assigned to the app."
  - "An app-only Mail.Read grant in Entra ID covers all mailboxes, and RBAC for Applications only scopes it once that unscoped grant is removed."
faq:
  - q: "Where do I find the least privileged permission for a Graph API call?"
    a: "Microsoft's least-privilege guidance points to Graph Explorer to identify the least-privileged permission for each call, and to the Microsoft Graph documentation, where each API's Permissions section marks the least privileged permission."
  - q: "Can I add more Graph permissions later instead of asking for everything up front?"
    a: "For delegated permissions, yes. Incremental consent lets an app request a minimal set first and more scopes as users reach new features. Microsoft states that incremental consent does not apply to application permissions, which always need admin consent and are requested with the .default scope."
  - q: "Does admin consent for one app give it access to the whole tenant?"
    a: "For application permissions, the app can access any data the permission covers, so yes, unless the permission itself is scoped, for example with Selected scopes. Tenant-wide admin consent for delegated permissions means users are no longer prompted, but the app still cannot go beyond each signed-in user's own access."
  - q: "What happens if an app's Graph permission is too narrow?"
    a: "The call fails or returns less data than expected. Microsoft documents that group member lists can return only id and @odata.type for member types the app cannot read, with other properties set to null. Add the smallest permission that covers that object type, such as User.ReadBasic.All for users."
---

Least privilege Graph permissions means giving an app only the Microsoft Graph permissions its actual API calls need, in the narrowest form available. In practice: prefer resource-specific or delegated access over application access, choose a constraint smaller than All where one exists, and remove any permission the app never uses before you request admin consent.

Microsoft Learn explains what each permission does. It says less about how to decide between them during a real project. This guide is the decision path I use, with the Microsoft rules behind each step.

## What does least privilege mean for Graph permissions?

Microsoft calls an app overprivileged when it holds an unused or a reducible permission. Both are fixable before go-live.

- **Unused permission:** granted but never called. Microsoft's example is an app that lists OneDrive files with Files.Read but also holds Calendars.Read. The risk is horizontal privilege escalation, and the fix is removal.
- **Reducible permission:** a lower-privileged counterpart would still work. Microsoft's example is an app that only reads profiles but holds User.ReadWrite.All when User.Read.All suffices. The risk is vertical privilege escalation, and the fix is replacement.

[Microsoft Graph permissions](https://www.m365.fm/entity/microsoft-graph-permissions/) are attached to the app, not the person. Everyone using the app works through the same grant, so one broad permission affects every user of it.

## Should you use delegated or application permissions?

Use delegated permissions whenever a user is present, and application permissions only for work that runs unattended. Microsoft's best-practice page goes one step further and ranks resource-specific consent (RSC) first.

A delegated permission lets the app act on behalf of a signed-in user. The app can't access anything that user couldn't access, because the effective privileges are the intersection of the app's permissions and the user's own. An application permission works without a signed-in user, and the app can access any data that permission covers. Microsoft's own example: delegated Files.Read.All reads only the files the signed-in user can already open.

| Access model | Acts as | Reach | Who can consent | Use it for |
|---|---|---|---|---|
| Resource-specific consent | App, scoped to one resource instance | One team, chat or similar | An authorized user, per resource instance | Teams, chats and messages scenarios |
| Delegated | The signed-in user | Intersection of app and user rights | Users, unless the permission requires admin consent; admins for the whole tenant | Interactive apps, user-facing features |
| Application | The app itself | All data the permission covers | Only a Privileged Role Administrator or Global Administrator | Nightly syncs, background jobs, connectors |

My rule of thumb: if a person has to be present for the work to happen, start with delegated. If the job runs while everyone sleeps, use application access, then immediately look for the smallest version of it.

## How do you read a Graph permission name?

Graph permission names follow the pattern `{resource}.{operation}.{constraint}`. The constraint is optional, and it decides how far the permission reaches.

- **Operations:** Read, ReadBasic, ReadWrite, Create, Manage, Migrate.
- **Constraints:** All, AppFolder, OwnedBy, Selected, Shared, Hidden.
- **No constraint:** limited to data owned by the signed-in user. User.Read reads the signed-in user's profile; User.Read.All reads every user's profile.

Two examples from Microsoft show why the constraint matters. Application.ReadWrite.All manages every application in the tenant, while Application.ReadWrite.OwnedBy manages only the applications the app created or owns. Group.Create creates new groups but can't modify or delete them.

## How do you choose the least privileged permission for each call?

List the API calls the app makes, then pick the lowest permission that covers each one. Microsoft recommends Graph Explorer and the Microsoft Graph documentation to identify the least-privileged permission per call.

1. **Write down every Graph call** the app makes today, not the ones it might make later.
2. **Pick the access model** with the table above.
3. **Check the operation.** Read-only features get Read. Microsoft's example: a profile reader needs User.Read, and User.ReadWrite makes it overprivileged.
4. **Check the constraint.** Prefer OwnedBy, Selected or no constraint over All where the scenario allows.
5. **Remove duplicates and overlaps.** Microsoft lists this as its own step. Two read permissions on the same kind of object are a signal to check which one is really needed.
6. **Write one sentence per permission** naming the feature that breaks without it. If you can't, it's a wish, not a requirement.

Step 6 is the one that speeds up approvals. Reviewers stop asking questions once each permission has a reason they can check.

Common swaps from broad to least privileged:

| Instead of | Use | When |
|---|---|---|
| User.ReadWrite.All | User.Read.All | The app only reads profiles |
| User.ReadWrite | User.Read | The app only reads the signed-in user's profile |
| Application.ReadWrite.All | Application.ReadWrite.OwnedBy | The app manages only apps it created or owns |
| Sites.Read.All or Sites.ReadWrite.All | Sites.Selected | The app needs specific sites only |
| Mail.Read (application) for all mailboxes | RBAC for Applications with a management scope | The app needs specific mailboxes only |

## How do you limit app-only access to specific sites or mailboxes?

Use Selected scopes for SharePoint and OneDrive, and RBAC for Applications for Exchange Online mailboxes. Both turn a tenant-wide app-only grant into a scoped one.

**SharePoint and OneDrive:** Sites.Selected, Lists.SelectedOperations.Selected, ListItems.SelectedOperations.Selected and Files.SelectedOperations.Selected start with no access at all. The app needs consent for the scope, an explicit assignment on the site, list or file with a role (read, write, owner or fullcontrol), and a token containing that scope. If any step is missing, the app has no access. All Selected scopes support delegated and application modes. Assigning them below site level breaks permission inheritance, so watch the unique permissions limit. A worked example is in [granting one site with Sites.Selected and PnP PowerShell](https://www.m365.fm/community/u/mirko-p/blog/sites-selected-pnp-powershell-grant-one-site-fix-unauthorized-operation/).

**Exchange Online:** app-only Mail.Read in Entra ID reads email in all mailboxes. RBAC for Applications replaces Application Access Policies and scopes the grant to a management scope or an administrative unit. Remove the unscoped Mail.Read assignment from Entra ID, because Microsoft states that permission consents are additive: the union of both grants results in no effective scoping.

## Which Graph permissions are the most privileged?

Microsoft names three directory permissions to use only when nothing smaller works. Directory.AccessAsUser.All is the highest privileged delegated permission, Directory.ReadWrite.All is second, and Directory.Read.All is the highest privileged read-only permission for Entra ID resources. The application permission User.ReadWrite.All can also update many properties of users who hold privileged admin roles.

Also check the hard limits: apps for work or school accounts can request up to 400 permissions, apps that include personal Microsoft accounts up to 30. If you get close to either number, the design is the problem.

## How do you keep Graph permissions least privileged after go-live?

Review regularly. Microsoft's guidance for deployed apps is to evaluate the calls the app actually makes, audit what was granted, and update to the least-privileged set, which can justify a scheduled app update on its own. For the PowerShell side, see [auditing overprivileged Graph app permissions](https://www.m365.fm/community/u/mirko-p/blog/audit-overprivileged-graph-app-permissions-with-powershell/). Pair it with tenant consent policies so users can't re-grant what you just removed, and keep the [least privilege](https://www.m365.fm/entity/least-privilege/) justification sentences with the app registration so the next reviewer starts from facts.

## Sources

- https://learn.microsoft.com/en-us/graph/permissions-overview
- https://learn.microsoft.com/en-us/graph/best-practices-graph-permission
- https://learn.microsoft.com/en-us/entra/identity-platform/secure-least-privileged-access
- https://learn.microsoft.com/graph/permissions-selected-overview
- https://learn.microsoft.com/en-us/entra/identity-platform/consent-types-developer
- https://learn.microsoft.com/graph/auth-limit-mailbox-access
