# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Graph Delta Query: Sync Only What Changed (51 characters) |
| Meta description | How Graph delta query works: nextLink, deltaLink, @removed, 410 Gone, token expiry and the push-pull pattern with webhooks. Code and limits, Dec 2026. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-delta-query/` |
| Main keyword | Microsoft Graph delta query |
| Search intent | How-to for developers: "I copy users, files, mail or list items from Microsoft 365 into my own store and read everything every time. How do I use delta query to fetch only changes, and what breaks in production?" Audience: pro developers who sync Microsoft 365 data into Dataverse, SQL or an index |
| Secondary keywords | Graph deltaLink, odata.deltaLink, odata.nextLink, users delta, driveItem delta, listItem delta, calendarView delta, $deltatoken=latest, 410 Gone resync, syncStateNotFound, delta query vs change notifications, Prefer return=minimal |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3919 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft Graph delta query deltaLink tutorial sync" and "Graph delta query Power Automate HTTP deltaLink store 410 Gone". Microsoft Learn fills almost the whole first page: the delta query overview in many locales, the driveItem delta reference and a Microsoft Q&A thread on when SharePoint delta links reset. The PnP Community blog post on Graph webhooks and delta query (May 2024) is the main independent explainer.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: delta query overview | about 2,300 | authoritative rules, limitations, supported resources | general; each resource's quirks are on separate pages; no code for a full loop |
| Learn: driveItem and listItem delta | 1,500 to 2,500 | resync codes, `token=latest`, sharing headers | SharePoint and OneDrive only |
| Microsoft Q&A thread | short | real-world reset questions | no structured answer |
| PnP blog post | 2,000 to 2,500 | combines webhooks and delta | no 410 handling, no token duration, no per-resource parameters |

**Gaps this article fills:** one place that shows a complete delta round in HTTP and code, the parameter rules per resource (users and groups, messages, calendar view, drive items, list items), the storage design for delta links, every documented failure mode with the right reaction, and the push-pull pattern with change notifications. It also shows where Power Automate fits and where it does not. Subscriptions and webhook endpoints are unit 7 and are only linked here.

---

# Microsoft Graph Delta Query: Sync Only What Changed

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** A Microsoft Graph delta query lets your app read a collection once and afterwards fetch only the items that were created, updated or deleted since the last call [1]. You call the `delta` function, for example `GET /users/delta`, follow every `@odata.nextLink` until you get an `@odata.deltaLink`, store that link, and call it next time [1]. Plan for expired tokens, `410 Gone` resets, replays and processing delays, and combine delta with change notifications so you only call it when something changed [1].

> **Key takeaways**
> - A delta round is a chain of pages. `@odata.nextLink` means "more pages", `@odata.deltaLink` means "done, save me for next time". A page never has both [1].
> - Query parameters go only in the first request. Graph encodes them into the tokens; don't add them again [1].
> - Deleted items come back as `@removed` with reason `changed` (restorable) or `deleted` (gone), or with a `deleted` facet for files and list items [1][4][5].
> - Directory delta tokens are valid for seven days. Outlook token lifetimes depend on a cache and aren't fixed [1].
> - `410 Gone` means start over with a full sync. Make that path normal, not exceptional [1][4].

> **About this unit:** This is unit 8 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Microsoft Graph change notifications and webhooks](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-change-notifications/). This unit adds the pull side: fetching only what changed. The next unit helps you decide [when a workflow should move from Power Automate to Logic Apps](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/).

## Why full syncs waste resources

The video for this unit opens with a calendar app: you have 1,000 events, one changes, and the app downloads all 1,000 again. Every scheduled "read everything and compare" job has that problem. It costs Graph calls, time and money, and the more often you run it, the closer you get to throttling.

Microsoft describes delta query, also called change tracking, as a way to "discover newly created, updated, or deleted entities without performing a full read of the target resource with every request" [1]. Because the app asks only for data that changed, each request is cheaper and the chance of being throttled drops [1]. When you are throttled anyway, Graph answers `429 Too Many Requests` with a `Retry-After` header, and waiting that long is the fastest way to recover [11].

Delta query is a **pull** model: your app asks. Change notifications are a **push** model: Graph tells you [1]. You will use both, and the last part of this article shows how.

## How a delta round works

The call pattern from Microsoft Learn [1]:

1. Your app sends a `GET` with the `delta` function on the collection, for example `GET https://graph.microsoft.com/v1.0/users/delta`. `/delta` is short for `/microsoft.graph.delta`; the SDKs use the long form [1][2].
2. Graph returns a page of objects and a state token in one of two links:
   - `@odata.nextLink` (contains `$skiptoken`): more pages are waiting, even if this page is empty. Call it.
   - `@odata.deltaLink` (contains `$deltatoken`): the round is complete. Store it.
3. Next time, call the stored `@odata.deltaLink`. Graph returns only the changes since that link was issued, again as pages ending in a new `@odata.deltaLink`.

Three rules about the tokens matter in practice [1]:

- **Treat them as opaque.** Copy the whole URL; don't parse or rebuild it.
- **They carry your query.** `$select` and other parameters from the first request are encoded in every following link. Don't repeat them; the users walk-through says subsequent requests "can't be modified" [2]. One exception: some Microsoft Entra resources accept a new `$select` on an existing `@odata.deltaLink` to change the tracked properties, but never on a `$skiptoken` link [1].
- **The first round is a snapshot.** It returns what exists now. Objects deleted before your first call never appear, and earlier updates show only as the latest state [1].

The video describes this as a "token system" of next links and delta links, which matches the documentation.

## Your first round: users

Here is a full round for users, following the Learn walk-through [2].

**Initial request.** Track only three properties:

```http
GET https://graph.microsoft.com/v1.0/users/delta?$select=displayName,givenName,surname
```

**Response, first page (shortened):**

```json
{
  "@odata.nextLink": "https://graph.microsoft.com/v1.0/users/delta?$skiptoken=...",
  "value": [
    { "id": "ffff7b1a-...", "displayName": "Cameron White", "givenName": "Cameron", "surname": "White" },
    { "id": "86462606-...", "@removed": { "reason": "deleted" } }
  ]
}
```

**Follow the next link** without changes until a page has `@odata.deltaLink`. That link is your bookmark.

**Next round.** Call the delta link. You get only users whose selected properties changed, new users, and removed users.

What you need to handle in the payload [1][2]:

| What you see | Meaning | Your action |
|---|---|---|
| Full object, no annotation | new user, changed user, or user restored from deleted items | upsert by `id` |
| `@removed: { "reason": "changed" }` | soft-deleted; can be restored from deleted items | mark inactive, keep the record |
| `@removed: { "reason": "deleted" }` | permanently deleted | delete or archive locally |
| `members@delta` on a group, `manager` on a user | relationship changes, when selected | update the relationship |

Permissions: `User.Read.All` is the least privileged permission for `users: delta`, delegated or application [3]. Note that changes to `licenseAssignmentStates` aren't tracked [3].

### Query parameters for users and groups

Users and groups have the strictest rules [1][3]:

- `$expand`, `$top` and `$orderby` aren't supported.
- `$select` limits tracking. If a property outside `$select` changes, the object doesn't appear in the next response at all.
- `$select` supports `manager` for users and `members` for groups, so you can track reporting lines and memberships.
- `$filter` works only on object IDs, for example `$filter=id eq '...' or id eq '...'`, with up to 50 objects for users [3].
- Delta queries with both `$select` and `$skiptoken` aren't supported [1].

### Groups and memberships

Group membership is the most common reason to sync directory data into an app: security trimming, team rosters, license reports. Request `GET /groups/delta?$select=displayName,members` and Graph returns membership changes as `members@delta` annotations on each group [1]. These annotations are already present in the initial round, so you can build the full membership table from the first pass and apply additions and removals from then on [1].

To track only a few groups, use a scoping filter on their object IDs, for example `$filter=id eq '{id1}' or id eq '{id2}'` [1]. Microsoft's example for this uses the beta endpoint, so test it on v1.0 before you rely on it. Relationships stored outside the main data store aren't part of change tracking [1].

### Smaller payloads with Prefer: return=minimal

By default, a response from a delta link repeats every selected property, changed or not, so you can't tell what changed and payloads are large [3]. Add `Prefer: return=minimal` to calls made with an `@odata.deltaLink`, and Graph returns only the properties that changed, including those set to `null` [3]. That is useful when you write only changed columns to Dataverse.

## Parameter rules for other resources

Each resource family has its own syntax. This is the part most tutorials skip.

| Resource | Request | Supported options | Notes |
|---|---|---|---|
| Users, groups | `GET /users/delta`, `GET /groups/delta` | `$select`, `$filter` by `id` only | `$deltatoken=latest` for "sync from now" [1][3] |
| Messages | `GET /me/mailFolders/{id}/messages/delta` | `$select`, `$top`, `$expand`; `$filter` only on `receivedDateTime ge/gt`, up to 5,000 messages; `$orderby=receivedDateTime desc` only; custom `changeType=created/updated/deleted` | per folder: track each folder separately; `Prefer: odata.maxpagesize` [6] |
| Calendar view | `GET /me/calendarView/delta?startDateTime=...&endDateTime=...` | `Prefer: odata.maxpagesize` | `$select`, `$expand`, `$filter`, `$orderby`, `$search` not supported; one calendar per delta chain [7][8] |
| OneDrive, SharePoint files | `GET /drives/{id}/root/delta` | `token=latest` | `deleted` facet, track by `id` because `parentReference` has no `path` [4] |
| SharePoint list items | `GET /sites/{site-id}/lists/{list-id}/items/delta` | `$select`, `$expand`, `$top`, `token=latest` | `Sites.Read.All` least privileged [5] |

The supported resource list is long, including applications, service principals, devices, directory roles, administrative units, Teams chat messages, call recordings and transcripts, To Do tasks, Planner (partly beta) and education objects [1]. Check the list for your resource and whether its delta function is still beta-only.

### Sync from now

Sometimes you don't need the existing data, only future changes. Microsoft Entra resources such as users and groups support `$deltatoken=latest`: the response contains an `@odata.deltaLink` and no data [1]. OneDrive and SharePoint use `token=latest` instead, for example `GET /me/drive/root/delta?token=latest` [1][4]. Use this when a separate bulk load already filled your store, or when you only react to new events.

### Files and list items behave differently

The drive and list delta feeds show the latest state per item, not each change: an item renamed twice appears once with its latest name [5]. The same item can still appear more than once in a feed; use the last occurrence [4][5]. Delete a folder locally only when it is empty after you applied all changes [5].

For permission scanning on OneDrive and SharePoint, the `Prefer: hierarchicalsharing` header reduces noise, and `Prefer: deltashowsharingchanges` marks items that changed because of sharing. The latter requires `deltashowremovedasdeleted` and `deltatraversepermissiongaps` in the same header and the `Sites.FullControl.All` permission [4].

## A production sync loop

The following Python sketch shows a complete round with the failure paths. It uses `requests` and an access token from MSAL; storage and the token helper are left abstract. It is illustrative, not a library.

```python
import time, requests

GRAPH = "https://graph.microsoft.com/v1.0"
INITIAL = f"{GRAPH}/users/delta?$select=displayName,mail,accountEnabled,department"

def run_round(store, get_token):
    url = store.load_delta_link("users") or INITIAL
    headers = {"Authorization": f"Bearer {get_token()}"}
    if url != INITIAL:
        headers["Prefer"] = "return=minimal"
    changes = []
    while url:
        r = requests.get(url, headers=headers, timeout=60)
        if r.status_code == 429:                        # throttled
            time.sleep(int(r.headers.get("Retry-After", "10")))
            continue
        if r.status_code == 410:                        # sync reset
            store.clear_delta_link("users")
            store.mark_for_full_resync("users")
            url = r.headers.get("Location") or INITIAL
            headers.pop("Prefer", None)
            changes.clear()
            continue
        if 400 <= r.status_code < 500 and "syncStateNotFound" in r.text:
            store.clear_delta_link("users")             # token expired
            url = INITIAL
            headers.pop("Prefer", None)
            changes.clear()
            continue
        r.raise_for_status()
        body = r.json()
        changes.extend(body.get("value", []))
        if "@odata.deltaLink" in body:
            store.apply(changes)                        # idempotent upserts
            store.save_delta_link("users", body["@odata.deltaLink"])
            return len(changes)
        url = body["@odata.nextLink"]
```

Design points behind the code:

1. **Save the delta link only after the changes are applied.** If the process dies mid-round, the next run starts from the old link and replays the changes. That is safe because the apply step is idempotent.
2. **Apply by `id`, last write wins.** Replays and duplicates are documented behavior [1][4].
3. **`410 Gone` is a full resync.** Graph sends a `Location` header with a URL that has an empty `$deltatoken`, like the initial query, and the app "must restart with a full synchronization" [1]. For drives and lists the response also carries an error code such as `resyncChangesApplyDifferences` or `resyncChangesUploadDifferences` that tells you how to merge [4][5].
4. **Expired tokens return a 40X-series error** with codes such as `syncStateNotFound` [1]. Microsoft doesn't name one status code, so the sketch accepts any 4xx and matches on the error code.
5. **Mark records not seen in a full resync.** After a reset, anything in your store that the new initial round didn't return was deleted while you weren't looking.

The video's six production rules map onto this loop: store the delta link safely, run at least every six days, expect `410`, plan for replays, add retry logic, and don't assume delta gives you the complete picture.

## Where to store delta links

A delta link is state, one per resource and scope: per folder for mail, per calendar and date range for calendar views, per drive or list for files [6][7][4]. Store it next to the data it describes.

| Option | Good for | Watch out |
|---|---|---|
| Dataverse table (resource key, delta link, last run, status) | Power Platform solutions; visible to admins, solution-aware | links can be long; use a multiline text column |
| Azure Table Storage or Cosmos DB | Azure Functions workers, many scopes | add a timestamp and an owner per scope |
| Environment variable | one fixed scope in a prototype | environment variables are configuration, not run state; avoid in production |

Whatever you choose, write the link atomically with the "last applied" marker so a crash can't leave them out of step. The link doesn't contain credentials; the caller still needs a token. It does reveal what you track, so keep it out of logs that many people can read.

## Limits you can't ignore

The video lists six limitation areas. Here they are with the documented details (as of December 2026).

**Token duration** [1]:

- Directory objects (users, groups, devices and so on): seven days.
- Education objects (`educationSchool`, `educationUser`, `educationClass`): seven days.
- Outlook entities (`message`, `mailFolder`, `event`, `contact`, `contactFolder`, `todoTask`, `todoTaskList`): no fixed limit. It depends on an internal cache; older tokens are dropped when the cache is full.

The video says "token expiry after seven days" in general. That is correct for directory and education objects. For Outlook data, which includes the video's own calendar example, a token can expire sooner or later than seven days, so the code must handle `syncStateNotFound` either way.

**Synchronization reset.** `410 Gone` with a `Location` header means internal maintenance or a tenant migration; restart with a full sync [1].

**Processing delays.** Changes don't always appear at once because of replication. Retry the link later [1]. For Microsoft Entra data, the Learn page points to Microsoft's guidance on designing for eventual consistency [1].

**Replays.** The same change can appear in later responses; one entity can appear several times in one response [1].

**Untracked properties.** Properties stored outside the main data store don't trigger delta. For users, **skills** lives in SharePoint, not Microsoft Entra ID, and isn't tracked [1]. `licenseAssignmentStates` isn't tracked either [3].

**Directory extensions.** A change to one directory extension property returns all directory extension properties of the same data type [1].

**Tenant types.** Change tracking isn't supported in Microsoft Entra External ID external tenants or Azure AD B2C tenants [1].

**Calendar view range.** A calendar view delta can return items under `@removed` with reason `deleted` that are outside your date range, because they were added, deleted or updated out of range. Filter the removed items for the range you need [8].

## Delta query vs change notifications

| | Delta query | Change notifications |
|---|---|---|
| Model | pull [1] | push [1] |
| Tells you | exactly what changed, with data | that something changed (basic) or the data (rich) |
| Needs | stored delta link | public endpoint or Event Hubs/Event Grid, renewal job |
| Failure mode | expired token, `410 Gone` | missed or dropped notifications, expired subscription |
| Latency | as often as you poll | seconds to hours, by resource [9] |
| Works without infrastructure | yes | no |

Neither one alone is enough for a reliable sync. Change notifications can be delayed, dropped when an endpoint is slow, or lost while a subscription is removed. Microsoft's lifecycle guidance says to fetch those changes "for example using the delta query" [10]. Delta query alone, on a short timer, brings back the polling cost.

### The hybrid push and pull pattern

Microsoft describes the combination directly: subscribe to change notifications, then use delta query to request all changes since the last request. This "nearly eliminates" frequent polling for supported resources and greatly reduces throttling [1]. In practice:

1. A change notification arrives (unit 7).
2. The worker doesn't trust the notification for data. It runs one delta round for that scope.
3. Many notifications in a short time collapse into one delta round. Debounce per scope, for example 30 seconds.
4. A timer runs a delta round per scope even without notifications: at least every six days for directory data, more often for resources with long notification latency such as lists and drive items.
5. A `missed` or `subscriptionRemoved` lifecycle event triggers an immediate delta round [10].

The video calls this the hybrid push and pull pattern; the steps above are how we implement it. Setting up the subscription side is covered in [unit 7](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-change-notifications/).

## Delta query in Power Automate

You can run a delta round in a cloud flow: an HTTP action with Microsoft Entra ID authentication, a Do until loop that follows `@odata.nextLink`, and a Dataverse row that stores the delta link. The HTTP action is a premium capability in the designer, so expect the flow to need Power Automate Premium or a process license; check the license types before you build (as of December 2026) [12].

Our assessment of where it stops working:

- **Small directories, low change rates:** a flow is fine and easy to hand over.
- **Large first rounds:** tens of thousands of users or items mean hundreds of pages; loops, action counts and run duration grow quickly. Do the initial load in code.
- **410 and expired tokens:** you need a full-resync branch with "mark unseen as deleted". That logic is easier to test in code.

A common split: an Azure Function runs the delta loop and writes to Dataverse; flows react to Dataverse row changes. The function side is the topic of [unit 10 on Azure Functions with Power Automate](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/). If you already work with the Dataverse Web API, [unit 4](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/) covers the upsert side. For a PowerShell version of a user sync, see our post on [Graph delta queries in PowerShell, step by step](https://www.m365.fm/community/u/mirko-p/blog/graph-delta-queries-powershell-user-sync-step-by-step/).

## Worked example: calendar sync

The video closes with a calendar example. Here is the request shape that actually works today.

**Goal.** Show the next 30 days of a meeting room calendar in a code app.

1. Initial request with the date range in the query and a page size header [7][8]:

   ```http
   GET https://graph.microsoft.com/v1.0/users/{room-id}/calendarView/delta?startDateTime=2026-12-04T00:00:00Z&endDateTime=2027-01-03T00:00:00Z
   Prefer: odata.maxpagesize=50
   ```

2. Follow `@odata.nextLink`, store `@odata.deltaLink` for this room. Start and end dates are encoded in the token; don't add them again [7].
3. Don't use `$select`; calendar view delta doesn't support it, so expect full event objects [8].
4. On each round, upsert events by `id`, remove events listed under `@removed`, and ignore removed events outside the range [8].
5. The range is fixed per chain. When the window moves, for example every morning, start a new chain for the new range and drop the old link. Our pattern: a daily full round for the new 30-day window, delta rounds in between.

Delta on a calendar without a fixed date range is available only in beta as of December 2026 [7].

## Worked example: user directory to Dataverse

**Goal.** Keep a Dataverse "Employee" table in sync with Microsoft Entra ID for an offboarding app.

1. Initial round: `GET /users/delta?$select=displayName,mail,accountEnabled,department,manager`, application permission `User.Read.All` [3].
2. Upsert each user by `id` into Dataverse. Map `manager` to a lookup.
3. `@removed` with `changed`: set status "Soft deleted"; the account can still be restored [2].
4. `@removed` with `deleted`: set status "Removed" and start the offboarding flow.
5. Store the delta link in a Dataverse "Sync state" row after the batch commits.
6. A user subscription (`/users`, `changeType: updated,deleted`) triggers a delta round soon after most changes (unit 7); Microsoft publishes no latency figure for users [9]. A timer runs a round every 24 hours as the floor, well inside the seven-day limit [1].

**Watch out:** the `department` value changes only if it is maintained in Entra ID. If HR writes it somewhere else, delta won't see it.

## Common mistakes

- **Changing the query mid-chain.** Parameters belong in the first request. Adding `$select` to a `$skiptoken` link isn't supported [1].
- **Saving the delta link before applying changes.** A crash then loses changes for good.
- **Assuming one entry per item.** Duplicates and replays are normal [1][4].
- **Ignoring `@removed` reasons.** Treating a soft delete as a hard delete loses data when an admin restores the account [2].
- **Tracking files by path.** Renaming a folder doesn't return its children; track by `id` [4].
- **Running directory sync weekly.** Seven days is the token limit; one late run means a full resync [1].
- **One mail delta for the whole mailbox.** Message delta is per folder [6].

## Checklist

- [ ] Initial request holds every query parameter you will ever need [1]
- [ ] Loop follows `@odata.nextLink` until `@odata.deltaLink` [1]
- [ ] Delta link stored per scope, after changes are applied
- [ ] Idempotent upserts by `id`; `@removed` and `deleted` handled [1][4]
- [ ] `410 Gone` and `syncStateNotFound` lead to a full resync [1]
- [ ] `429` handled with `Retry-After` [11]
- [ ] Scheduled round inside the token lifetime [1]
- [ ] Change notifications trigger rounds where supported [1]

## FAQ

### What is a delta query in Microsoft Graph?

A `delta` function on a collection that returns the current state on the first call and only created, updated and deleted items on later calls. State is carried in `@odata.nextLink` and `@odata.deltaLink` URLs [1].

### How long is a Graph delta link valid?

Seven days for directory and education objects. For Outlook resources there is no fixed limit; it depends on an internal cache [1]. Run your sync well inside that window.

### What does 410 Gone mean for a delta query?

Graph can't continue the change sequence, usually because of maintenance or a tenant migration. Follow the `Location` header and run a full synchronization [1]. For OneDrive and SharePoint, the error code tells you how to merge [4].

### How do I get only future changes without downloading everything?

Call `delta` with `$deltatoken=latest` for Microsoft Entra resources like users and groups, or `token=latest` for OneDrive and SharePoint. You get a delta link and no data [1].

### Why doesn't my user change show up in the delta response?

Possible causes: the property isn't in your `$select` [1]; it is stored outside the main data store, like **skills** [1]; it isn't tracked, like `licenseAssignmentStates` [3]; or replication hasn't caught up yet [1].

### Should I use delta query or webhooks?

Both. Webhooks tell you when to look; delta tells you what changed and fills the gaps when notifications are missed [1][10].

### Can I use $filter with a delta query?

Only in limited ways: users and groups by `id`, messages by `receivedDateTime` [1][3][6]. Calendar view delta doesn't support `$filter` [8].

## Conclusion and next steps

Delta query replaces "read everything and compare" with "read what changed". The API is simple: follow next links, store the delta link, call it again. The engineering is in the edges: idempotent upserts, the right handling of `@removed`, a full-resync path for `410` and expired tokens, and a schedule inside the token lifetime. Pair it with change notifications and you get near real-time sync with very few Graph calls.

Next steps:

1. Pick one full-sync job and identify its resource and scope (folder, calendar, list, drive).
2. Check the parameter rules for that resource in the table above.
3. Build the loop with the failure branches, then test a resync by deleting the stored link.
4. Add the notification trigger from [unit 7](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-change-notifications/), then continue with [unit 9 on Logic Apps](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/).

All units are listed on the [Power Platform Developer Advanced course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/). If your sync jobs already hit throttling, our post on [Graph 429 throttling in bulk scripts](https://www.m365.fm/community/u/mirko-p/blog/graph-429-throttling-bulk-scripts-signinactivity/) covers the retry side. More on the API itself is on our [Microsoft Graph](https://www.m365.fm/entity/graph/) entity page.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com (microsoftgraph/microsoft-graph-docs-contrib, MicrosoftDocs/power-platform), because learn.microsoft.com can't be fetched directly from this environment; the date is the page's `ms.date`, and permission tables were read from their include files.

1. Use delta query to track changes in Microsoft Graph data (ms.date January 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/delta-query-overview (S, GitHub)
2. Get incremental changes for users (ms.date January 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/delta-query-users (S, GitHub)
3. user: delta (v1.0, including permissions include; ms.date October 22, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/user-delta?view=graph-rest-1.0 (S, GitHub)
4. driveItem: delta (v1.0). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/driveitem-delta?view=graph-rest-1.0 (S, GitHub)
5. listItem: delta (v1.0, including permissions include; ms.date April 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/listitem-delta?view=graph-rest-1.0 (S, GitHub)
6. Get incremental changes to messages in a folder (ms.date November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/delta-query-messages (S, GitHub)
7. Get incremental changes to events in a calendar view (ms.date November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/delta-query-events (S, GitHub)
8. event: delta (v1.0; ms.date June 21, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/event-delta?view=graph-rest-1.0 (S, GitHub)
9. Set up notifications for changes in resource data (latency include November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/change-notifications-overview (S, GitHub)
10. Reduce missing subscriptions and change notifications (ms.date December 20, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events (S, GitHub)
11. Microsoft Graph throttling guidance (ms.date January 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/throttling (S, GitHub)
12. Types of Power Automate licenses (ms.date September 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types (S, GitHub)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 8 "Graph delta queries". Video: t88PcmlYUN0 "Microsoft Graph Delta Queries Explained: Sync Only Changes" (English summary and German transcript reviewed).
- Video flags (stated in the text): "token expiry after seven days" holds for directory and education objects only; Outlook tokens depend on a cache [1]. The calendar example needs `calendarView/delta` with start and end dates and can't use `$select` [7][8]; non-range event delta is beta only [7]. The video's six production rules are paraphrased, not quoted. The video opens with an event announcement (January 2027) that is not part of this article.
- Not from a source (our guidance): the Python sketch, "save link after apply", "mark unseen as deleted", storage options table, debounce of 30 seconds, daily window restart for calendar views, Power Automate assessment, both worked examples.
- The HTTP action as premium is inferred from [12] and product knowledge; [12] does not name the HTTP connector. Unit 7 cites a Microsoft Learn tutorial that marks the HTTP Request trigger as premium; no Microsoft page found that names the HTTP action itself.
- Boundaries: subscriptions, endpoints, lifecycle handling belong to unit 7 (linked, not repeated); Azure Functions hosting to unit 10; Dataverse Web API to unit 4.
- Internal links verified: course page (About box, conclusion), units 4, 7, 9, 10 (slug list), entities `graph`, `mirko-peters` (data/entities.json), blog posts `graph-delta-queries-powershell-user-sync-step-by-step`, `graph-429-throttling-bulk-scripts-signinactivity` (data/sidebar_related.json).
- Volatile: supported resources and beta status [1][7]; token lifetimes [1]; licensing [12]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summary and German transcript and sources [1] to [12], all read today from their GitHub Markdown sources.
- Competitive analysis from two web searches plus the PnP blog post opened with WebFetch for unit 7.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 3883.

### Round A: fact check 2026-12-04

- Rechecked the GitHub sources of [1], [2], [3] and [8] today.
- Corrected: the token rule said query parameters can never change; [1] allows a new `$select` on an existing delta link for some Microsoft Entra resources (not with `$skiptoken`). Text and common mistake adjusted.
- `syncStateNotFound`: [1] says only "40X-series error"; the Python sketch now accepts any 4xx with that code instead of assumed 400/404, and the note no longer calls it an assumption.
- Verified: token lifetimes (7 days directory and education, cache-based for Outlook), 410 Gone with Location, `$deltatoken=latest`/`token=latest`, 50-object `$filter` limit, `licenseAssignmentStates`, `Prefer: return=minimal`, calendar view restrictions, External ID/B2C exclusion, "nearly eliminate" quote.
- Word count (wc -w, H1 to end of conclusion): 3912.
- Softened the HTTP action licensing sentence, because [12] doesn't name the HTTP action.
- Open: HTTP action premium status still inferred (see editorial note).

### Round B: critic/SEO/expert 2026-12-04

- Worked example 2 claimed a user subscription triggers a delta round "within seconds"; [9] lists user latency as unknown. Reworded and cited.
- Code, 410 handling, token lifetimes and the push-pull pattern reviewed; no other expert corrections.
- SEO checked: title 51, description 150, keyword in H1/intro/H2s, 7 FAQs, course page 2x, prev/next correct. Actual word count updated.
- Word count (wc -w, H1 to end of conclusion): 3919.
