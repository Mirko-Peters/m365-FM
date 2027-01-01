---
title: "Microsoft Fabric REST API: What It Does and Your First Call"
summary: "The Microsoft Fabric REST API automates workspaces, items, jobs and Git. See which endpoint fits each task, how sign-in works and how to make your first call."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [fabric, rest-api, service-principal, managed-identity, power-bi, throttling]
video: TmHEy07pN9A
video_title: "Microsoft Fabric: Why the UI Isn't Enough for Real Analytics"
video_date: 2027-01-01
keypoints:
  - "The Microsoft Fabric REST API uses the base URL https://api.fabric.microsoft.com/v1/ and needs a Microsoft Entra token in every call."
  - "Users, service principals and managed identities can call the API, but each endpoint's reference page decides which of them it supports."
  - "Delegated scopes apply only when an app acts for a user. Admin settings and item permissions control service principals and managed identities."
  - "Each identity gets 500 platform calls, 200 Job Scheduler calls and 500 long-running operation calls per minute."
  - "A 202 response means Fabric accepted the work, not that the work is finished. Poll the URL in the Location header."
  - "Semantic model refresh and embed tokens belong to the Power BI REST API, which has a different host."
faq:
  - q: "Do I need a Fabric capacity to use the REST API?"
    a: "It depends on the item. Microsoft requires a supported Fabric capacity for the workspace when you create a non-Power BI item, such as a notebook. Creating a Power BI item requires the appropriate license instead."
  - q: "Do Fabric REST API calls cost capacity units?"
    a: "Microsoft says the API quota doesn't affect billing or capacity consumption. The quota only limits how many calls an identity can send per minute. A separate error, CapacityLimitExceeded, tells you that the Fabric capacity itself is overloaded."
  - q: "Can I call the Fabric REST API without writing C#?"
    a: "Yes. Any tool that can send an HTTP request with a bearer token works, including PowerShell and Python. Microsoft also documents a Fabric command line interface, the fabric-cicd Python library and a Terraform provider."
  - q: "Why does my list of workspaces stop before the end?"
    a: "The List Workspaces API is paginated. If the response contains a continuationUri, call that address to get the next page. Repeat until continuationUri and continuationToken are missing or null."
  - q: "Can I pause a Fabric capacity with the same API?"
    a: "No, that is an Azure Resource Manager call. Suspend, resume and update for Fabric capacities are Azure REST APIs on management.azure.com, so you need a token and permissions for Azure, not only for Fabric."
---

The Microsoft Fabric REST API lets you automate Fabric: create workspaces and items, run jobs, set schedules, assign roles and commit to Git. To make your first call, get a Microsoft Entra token for `https://api.fabric.microsoft.com`, put it in the Authorization header and send a GET request to `/v1/workspaces`.

New to HTTP methods and status codes? Start with [what a REST API is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-rest-api-microsoft-graph-examples/).

## What can you do with the Microsoft Fabric REST API?

You can manage workspaces, items, jobs and Git connections. Microsoft splits the reference into Core APIs, which work across all item types, and Workload APIs, which target one item type.

| Task | API | Endpoint |
|---|---|---|
| List workspaces | Fabric Core | `GET /v1/workspaces` |
| Create an item | Fabric Core | `POST /v1/workspaces/{workspaceId}/items` |
| Give someone a workspace role | Fabric Core | `POST /v1/workspaces/{workspaceId}/roleAssignments` |
| Run a job now | Job Scheduler | `POST /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances` |
| Schedule a job | Job Scheduler | `POST /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules` |
| Commit workspace changes to Git | Fabric Core | `POST /v1/workspaces/{workspaceId}/git/commitToGit` |
| Refresh a semantic model | Power BI | `POST /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes` |
| Pause a capacity | Azure | `POST .../Microsoft.Fabric/capacities/{capacityName}/suspend` |

The Fabric rows use the host `api.fabric.microsoft.com`. The last two rows use `api.powerbi.com` and `management.azure.com`.

## How does Fabric REST API authentication work?

Every call needs a Microsoft Entra access token. Three identity types can get one:

| Identity | Best for | What controls access |
|---|---|---|
| User | Testing, interactive tools | Delegated scopes plus the user's own permissions |
| Service principal | CI/CD and scripts outside Azure | Tenant setting plus workspace role or item permission |
| Managed identity | Automation hosted in Azure | Same as a service principal, without a secret to manage |

A scope such as `Workspace.Read.All` limits what an app can do on behalf of a user. Scopes [don't apply](https://learn.microsoft.com/en-us/rest/api/fabric/articles/scopes) to service principals and managed identities. Check each endpoint's reference page for supported identities: the item type must support yours too, or the call fails.

### Which tenant settings does a service principal need?

[Two developer settings](https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal-developer) matter:

- **Service principals can call Fabric public APIs** covers APIs protected by Fabric permissions. It is enabled by default for new customers. Some Learn pages call it **Service principals can use Fabric APIs**.
- **Service principals can create workspaces, connections, and deployment pipelines** covers those three create calls. It is disabled by default for new customers.

My recommendation: Use a managed identity if the code runs in Azure. Otherwise, use one service principal per integration, give it a role only in the workspaces it needs, and keep its secret in Azure Key Vault.

## How do you make your first Fabric REST API call?

Start with a read-only request: it tests sign-in and permissions without changing anything. With a service principal:

1. Register an app in Microsoft Entra ID and create a client secret.
2. Ask a Fabric administrator to check that the public API setting covers your app's security group.
3. Give the service principal a role in a test workspace.
4. Sign in with Azure CLI, get a token and send the request.

This PowerShell example is adapted from [Microsoft Learn](https://learn.microsoft.com/en-us/fabric/data-warehouse/service-principals) to list workspaces. I have not run it:

```powershell
az login --service-principal `
  -u <APP_ID> `
  -p <SECRET> `
  --tenant <TENANT_ID> `
  --allow-no-subscriptions

$accessToken = az account get-access-token `
  --resource https://api.fabric.microsoft.com `
  --query accessToken -o tsv

$headers = @{ Authorization = "Bearer $accessToken" }
Invoke-RestMethod -Method GET `
  -Uri "https://api.fabric.microsoft.com/v1/workspaces" `
  -Headers $headers
```

The `--allow-no-subscriptions` flag lets the sign-in work without access to an Azure subscription.

A successful call returns status 200 and a `value` list. This is Microsoft's [sample response](https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/list-workspaces), shortened:

```json
{
  "value": [
    {
      "id": "cfafbeb1-8037-4d0c-896e-a46fb27ff227",
      "displayName": "Marketing",
      "type": "Workspace"
    }
  ]
}
```

Use the `id` as `{workspaceId}` in later calls. If something goes wrong:

- **A workspace is missing:** The API returns only workspaces the caller can access. Check the role, then look for a `continuationUri`.
- **The call is rejected:** Check the token's audience (`https://api.fabric.microsoft.com`), the public API tenant setting and its allowed security groups.

To sign in as a user instead, follow Microsoft's [C# quickstart](https://learn.microsoft.com/en-us/rest/api/fabric/articles/get-started/fabric-api-quickstart) with the MSAL library.

## What does a 202 response mean in the Fabric REST API?

A 202 response means Fabric accepted a long-running operation. Creating an item can return 201 immediately or 202 with an empty body.

The response carries three headers:

- `Location`: the URL to poll for the status
- `x-ms-operation-id`: the operation ID
- `Retry-After`: the seconds to wait before you ask again

Poll until the status is `Succeeded` or `Failed`. Then get any result from `/v1/operations/{operationId}/result`. An on-demand job also returns 202, but its `Location` header points to a job instance instead.

## What are the Fabric REST API throttling limits?

Fabric counts calls per identity in a fixed 60-second window. The [documented quotas](https://learn.microsoft.com/en-us/rest/api/fabric/articles/throttling) are 500 calls per minute for platform APIs, 200 for Job Scheduler APIs and 500 for long-running operations APIs. Some endpoints set lower limits: Commit to Git allows 50 per minute.

A 429 error has two possible causes, and `errorCode` tells you which:

| errorCode | Cause | What to do |
|---|---|---|
| `RequestBlocked` | Your identity sent too many calls | Wait for `Retry-After`, then retry a limited number of times |
| `CapacityLimitExceeded` | The Fabric capacity is overloaded | Back off exponentially and check [capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/) |

To stay under the limits, spread out requests and prefer list calls. The video blames skipped "incremental authentication" for throttling, but Microsoft Learn ties the limits only to call volume per identity.

## When should you use the Fabric REST API instead of the UI?

Use the API when a task must repeat without a person, or must run the same way in many workspaces. My rule of thumb: If you do it once, use the UI. If you do it every week, script it.

To bring in data from your own API, use a pipeline: the [REST connector](https://learn.microsoft.com/en-us/fabric/data-factory/connector-rest-overview) in the Copy activity reads from and writes to REST endpoints. Example: [Business Central to Fabric](https://www.m365.fm/community/u/mirko-p/blog/business-central-to-fabric-api-vs-mirroring/).

## Fabric REST API vs Power BI REST API: which one do you need?

Use the Fabric REST API for items, workspaces and jobs, and the Power BI REST API for semantic model refresh and embedding.

| | Fabric REST API | Power BI REST API |
|---|---|---|
| Base URL | `https://api.fabric.microsoft.com/v1/` | `https://api.powerbi.com/v1.0/myorg/` |
| Typical use | Create items, run jobs, Git | Refresh models, generate embed tokens |

Fabric's Create Item API also supports semantic models, but only if you send a definition or payload with the request. For refresh, Learn requires a token with the audience `https://api.powerbi.com`.

To deploy a model's metadata with tools such as Tabular Editor, use the [XMLA endpoint](https://www.m365.fm/community/u/mirko-p/blog/power-bi-semantic-model-deployment-xmla-endpoint-service-principal/).

## Sources

- [Microsoft Learn: Using the Microsoft Fabric REST APIs](https://learn.microsoft.com/en-us/rest/api/fabric/articles/get-started/using-fabric-apis)
- [Microsoft Learn: Fabric REST API documentation structure](https://learn.microsoft.com/en-us/rest/api/fabric/articles/api-structure)
- [Microsoft Learn: Fabric API quickstart](https://learn.microsoft.com/en-us/rest/api/fabric/articles/get-started/fabric-api-quickstart)
- [Microsoft Learn: Identity support](https://learn.microsoft.com/en-us/rest/api/fabric/articles/identity-support)
- [Microsoft Learn: Scopes](https://learn.microsoft.com/en-us/rest/api/fabric/articles/scopes)
- [Microsoft Learn: Developer tenant settings](https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal-developer)
- [Microsoft Learn: Service principals in Fabric Data Warehouse](https://learn.microsoft.com/en-us/fabric/data-warehouse/service-principals)
- [Microsoft Learn: Throttling](https://learn.microsoft.com/en-us/rest/api/fabric/articles/throttling)
- [Microsoft Learn: Long running operations](https://learn.microsoft.com/en-us/rest/api/fabric/articles/long-running-operation)
- [Microsoft Learn: Pagination](https://learn.microsoft.com/en-us/rest/api/fabric/articles/pagination)
- [Microsoft Learn: List Workspaces](https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/list-workspaces)
- [Microsoft Learn: Create Item](https://learn.microsoft.com/en-us/rest/api/fabric/core/items/create-item)
- [Microsoft Learn: Run On Demand Item Job](https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/run-on-demand-item-job)
- [Microsoft Learn: Create Item Schedule](https://learn.microsoft.com/en-us/rest/api/fabric/core/job-scheduler/create-item-schedule)
- [Microsoft Learn: Add Workspace Role Assignment](https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/add-workspace-role-assignment)
- [Microsoft Learn: Item management overview](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/item-management-overview)
- [Microsoft Learn: Plan CI/CD for Fabric](https://learn.microsoft.com/en-us/fabric/fundamentals/understand-best-practices-fabric-cicd)
- [Microsoft Learn: Commit to Git](https://learn.microsoft.com/en-us/rest/api/fabric/core/git/commit-to-git)
- [Microsoft Learn: REST connector overview](https://learn.microsoft.com/en-us/fabric/data-factory/connector-rest-overview)
- [Microsoft Learn: Refresh Dataset In Group](https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/refresh-dataset-in-group)
- [Microsoft Learn: Enhanced refresh with the Power BI REST API](https://learn.microsoft.com/en-us/power-bi/connect-data/asynchronous-refresh)
- [Microsoft Learn: Generate an embed token](https://learn.microsoft.com/en-us/power-bi/developer/embedded/generate-embed-token)
- [Microsoft Learn: Suspend a Fabric capacity](https://learn.microsoft.com/en-us/rest/api/microsoftfabric/fabric-capacities/suspend)
- [Microsoft Learn: Fabric capacity operations](https://learn.microsoft.com/en-us/rest/api/microsoftfabric/fabric-capacities)
