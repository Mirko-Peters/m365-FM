---
title: "What Is a REST API? Explained With Microsoft Graph Examples"
summary: "What is a REST API? A way for programs to exchange data over HTTP with a URL, a method, headers and a JSON reply. Learn to read it with Microsoft Graph."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [rest-api, graph, http, json, oauth-2-0, throttling]
video: a0m7Pc6w_bA
video_title: "REST APIs Explained: How Apps Really Talk to Each Other"
video_date: 2026-11-27
keypoints:
  - "A REST API lets one program ask another for data over HTTP, using a URL for the resource and an HTTP method for the action."
  - "Every Microsoft Graph call follows one shape: {HTTP method} https://graph.microsoft.com/{version}/{resource}?{query-parameters}."
  - "Microsoft recommends Graph v1.0 for all production apps and beta only for testing apps in development, because beta can change."
  - "A 401 means authentication is missing or invalid. A 403 means you are signed in but lack the permission or license."
  - "A 429 means you are throttled. Wait the seconds in the Retry-After header, then retry, instead of retrying immediately."
  - "Power Automate, Power Apps, Logic Apps and Copilot Studio use OpenAPI behind the scenes to define connectors that wrap REST APIs."
faq:
  - q: "Is a REST API the same as an HTTP API?"
    a: "Not strictly. Most APIs called RESTful use HTTP methods on resource URLs, but Microsoft's Azure Architecture Center notes that only APIs with hypermedia links are truly RESTful by Fielding's definition. In everyday Microsoft 365 work, people use both terms for the same kind of URL-plus-method API."
  - q: "Do I need to write code to call a REST API?"
    a: "No. Power Automate, Power Apps and Copilot Studio connectors build the request for you from the boxes you fill in. Code or PowerShell becomes useful when you need loops, bulk changes or scheduled scripts."
  - q: "What is the difference between delegated and application permissions?"
    a: "Delegated permissions, also called scopes, let an app act on behalf of the signed-in user, and both the app and the user must be authorized. Application permissions, also called app roles, let an app access data on its own without a signed-in user. Microsoft advises requesting the least privileged permissions the app needs."
  - q: "Why does a Graph error message change between runs?"
    a: "Microsoft documents the error message as developer-ready text that can change and shouldn't be relied on by code. Build your logic on the HTTP status code and the machine-readable error code instead, and use the most detailed innererror code you understand."
---

A REST API is a way for one program to ask another for data or actions over HTTP, using a URL that names the resource, an HTTP method that names the action, headers that carry identity, and a response with a status code and usually a JSON body. Microsoft Graph is the clearest example in Microsoft 365.

Power Automate connectors, Copilot Studio actions and Microsoft Graph PowerShell scripts usually end up sending exactly this kind of request. Once you can read one, you can read a failed flow's error and know what to fix.

## What is a REST API in plain terms?

A REST API is a fixed set of addresses another program may call, with an agreement about what it can ask for and what shape the answer has. REST stands for Representational State Transfer, an architectural approach to designing web services. A website is built for people; an API returns raw data for software.

Microsoft's Azure Architecture Center describes a RESTful web API as one that uses REST principles "to achieve a stateless, loosely coupled interface between a client and service." Two ideas matter here:

- **Stateless:** each request stands on its own and carries everything the server needs. The server doesn't remember your previous call.
- **Loose coupling:** client and service can change internally without breaking each other, as long as the contract stays the same.

By Fielding's strict definition, a truly RESTful API also returns hypermedia links to related resources. Microsoft's guidance notes that many published web APIs sit one level below, using resource URLs plus HTTP methods. That practical level is what Microsoft 365 people mean by "REST API".

## What does a REST API request look like?

A request has a method, a URL, optional headers and, for write operations, a body. Microsoft Graph documents the shape as:

```http
{HTTP method} https://graph.microsoft.com/{version}/{resource}?{query-parameters}
```

A real call to read your own profile looks like this:

```http
GET https://graph.microsoft.com/v1.0/me
Authorization: Bearer EwAoA8l6BAAU...
```

The **version** is either `v1.0` or `beta`. Microsoft says to use v1.0 for all production apps and beta only for testing apps in development, because beta APIs can get breaking changes. `me` stands for the signed-in user, and related data hangs off it: `me/messages`, `me/drive`, `me/events`.

**Query parameters** trim the answer without changing the resource. OData options such as `$select` let you choose which properties come back, and `$filter` narrows a list, for example `me/messages?$filter=emailAddress eq 'jon@contoso.com'`.

The **response** has three parts: an HTTP status code, response headers (such as `request-id`, which correlates the response with the request), and a body that can be empty. Large result sets include an `@odata.nextLink` URL for the next page.

## Which HTTP methods does a REST API use?

Five methods cover nearly all daily work. Microsoft Graph defines them this way:

| Method | What it does in Graph | Request body | Safe to retry blindly? |
|---|---|---|---|
| GET | Read data from a resource | No | Yes, it only reads |
| POST | Create a resource or perform an action | Yes | No, may create duplicates |
| PATCH | Update a resource with new values, or upsert | Yes | Not guaranteed |
| PUT | Replace a resource with a new one | Yes | Yes, PUT must be idempotent |
| DELETE | Remove a resource | No | Check the result first |

The last column is where automations go wrong. Microsoft's API design guidance states that PUT requests must be idempotent (sending the same request several times gives the same result), while POST and PATCH aren't guaranteed to be. A flow that retries a failed GET just reads again. A flow that retries a POST to `me/sendMail` may send the email twice.

My rule of thumb: before you enable automatic retries on an action, ask which method sits underneath. Reads are harmless; creates need a duplicate check.

## What do REST API status codes mean?

The first digit tells you the family: 2xx worked, 4xx is a problem with your request, 5xx is a problem on the server. The 2xx codes are standard HTTP; the error meanings come from Microsoft Graph's error reference:

| Code | Meaning (Microsoft Graph) | What to do |
|---|---|---|
| 200 / 201 / 204 | Success, created, success with no body | Nothing |
| 400 | Request is malformed or incorrect | Check URL, JSON and parameter names |
| 401 | Authentication information missing or not valid | Fix the sign-in or token |
| 403 | Access denied: missing permission or license | Grant the right permission, check licensing or Conditional Access |
| 404 | Resource doesn't exist | Check IDs and the path |
| 409 | Conflict with the current state | Retry later for concurrency errors |
| 429 | Client has been throttled | Wait for Retry-After, then retry |
| 503 | Service temporarily unavailable | Retry after the Retry-After delay |

The pair people confuse is 401 and 403. **401 is about who you are**; the server doesn't accept your identity. **403 is about what you may do**; it knows you, but you lack the permission or license. Graph also returns 403 with `insufficient_claims` when Conditional Access applies.

Error bodies are JSON with an `error` object holding a machine-readable `code` and a human `message`.

## How does REST API authentication work?

Most REST APIs require proof of identity on every request. For Microsoft Graph, the app attaches an access token as a **Bearer** token in the **Authorization** header. Your password never travels with the API call; the token stands in for it.

Graph knows two permission types. **Delegated permissions** let an app act on behalf of the signed-in user, so both app and user must be allowed. **Application permissions** let an app work on its own without a user, which is common for scheduled scripts. Microsoft's best practice is to request the least privileged permissions the app needs. For more on the API itself, see the [Microsoft Graph](https://www.m365.fm/entity/graph/) entity.

My recommendation: when a script works for you but fails as an unattended job with 403, compare delegated and application permissions first. That mismatch causes more of these failures than broken code.

## Where do REST APIs show up in Microsoft 365 tools?

Almost everywhere you click. Microsoft describes custom connectors as "a wrapper around a REST API" for Logic Apps, Power Automate, Power Apps and Copilot Studio, and says these products use OpenAPI behind the scenes to define connectors. When you fill out boxes in a connector action, the connector builds the method, URL, headers and body for you.

That is why the same status codes appear in flow run history. A 429 in a flow means the same as a 429 in a script: slow down. Microsoft Graph's throttling guidance says to wait the number of seconds in the `Retry-After` header, retry, and avoid immediate retries, because every request counts against your limits. To try your first calls from PowerShell, start with [Microsoft Graph PowerShell first commands](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-powershell-sharepoint-first-commands/). And if you wonder how AI agents fit in, [MCP vs API](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/) explains when a direct API call is still the better choice.

## Sources

- https://learn.microsoft.com/en-us/graph/use-the-api
- https://learn.microsoft.com/en-us/graph/errors
- https://learn.microsoft.com/en-us/graph/throttling
- https://learn.microsoft.com/en-us/graph/auth/auth-concepts
- https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
- https://learn.microsoft.com/en-us/connectors/custom-connectors/
