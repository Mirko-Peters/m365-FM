---
title: "Logic Apps Custom Connector: When to Use One and When Not"
summary: "Build a Logic Apps custom connector when many workflows share one API. For one or two endpoints, use HTTP. Decision table, limits, Consumption vs. Standard."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [azure-logic-apps, custom-connectors, azure-functions, azure-api-management, openapi, managed-identity]
video: Cv1PtqHXYso
video_title: "Stop Using Custom Connectors   The Architect's Guide to Scaling Logic Apps"
video_date: 2026-12-05
keypoints:
  - "In Consumption, a Logic Apps custom connector wraps a Swagger-based or SOAP-based API and runs outside the workflow runtime."
  - "Logic Apps Standard doesn't support custom managed connectors. You can only build custom built-in connectors, written in .NET."
  - "Consumption custom connectors are limited to 500 requests per minute per connection and 1,000 connectors per Azure subscription."
  - "Custom connector calls are billed at Standard connector pricing in Consumption. Custom built-in connector operations are free in Standard."
  - "The HTTP action supports managed identity in both Consumption and Standard, so a single API call rarely needs a connector."
  - "In Standard, the Azure Functions action authenticates only with a key in the query string, not with a managed identity."
faq:
  - q: "Can I share a Logic Apps custom connector with another subscription?"
    a: "Not directly. A Consumption custom connector is available to its author and to logic app users in the same Microsoft Entra tenant, Azure subscription and region. Microsoft certification makes a connector public, but that suits publicly offered services, not internal APIs. For internal reuse across subscriptions, publish the API through API Management and call it over HTTP."
  - q: "Does a custom connector work with OpenAPI 3.0?"
    a: "No. Microsoft's custom connector FAQ says that only OpenAPI 2.0 is supported and that the definition file must be smaller than 1 MB. Convert an OpenAPI 3.0 file to 2.0 before you import it, or call the API with the HTTP action, which needs no definition at all."
  - q: "What happens to my custom connector when I move from Consumption to Standard?"
    a: "It doesn't move with the workflow, because Standard doesn't support custom managed connectors. Replace each call with an HTTP action, a local function or a custom built-in connector. List the workflows that use the connector before you plan the migration, since every one of them needs a change."
  - q: "Can I build a custom built-in connector in the Azure portal?"
    a: "No. Microsoft makes this authoring capability available only in Visual Studio Code. You write a .NET class library, package it with NuGet and add it to the extension bundle of your Logic Apps Standard project."
  - q: "How do I call an API that needs longer than the HTTP timeout?"
    a: "Let the API return 202 Accepted with a location header. In stateful workflows, the HTTP action follows this asynchronous pattern by default and polls until it gets another status code. Stateless workflows don't poll. A webhook with a callback URL is the alternative when you control the API."
---

A Logic Apps custom connector is worth building when many workflows call the same API and makers need typed, named operations in the designer. For one or two endpoints, use the HTTP action. Choose Azure Functions for code, API Management for central control, and a custom built-in connector for heavily used proprietary systems in Standard.

## When should you use a Logic Apps custom connector?

A Logic Apps custom connector makes an API that has no ready-made connector available as named operations in the workflow designer. Decide by reuse first, then by logic app type: Consumption or Standard.

| Your situation | Use | Main catch |
|---|---|---|
| One or two endpoints, few workflows | HTTP action | No typed operations; each workflow holds its own call |
| Same REST or SOAP API in many Consumption workflows | Custom connector | 500 requests per minute per connection |
| Transformation or calculation shared by several apps | Azure Functions | A separate app to deploy, secure and monitor |
| .NET logic for one Standard app | Local function | Authoring only in Visual Studio Code on Windows |
| Many consumers need keys, quotas and logs | API Management in front of the API | Another service to run |
| Proprietary system with high volume in Standard | Custom built-in connector | You own a .NET codebase |

My rule of thumb: start with the HTTP action, and build a connector when the third team asks for the same API. If Microsoft already offers a connector, compare [built-in and managed connectors](https://www.m365.fm/community/u/mirko-p/blog/logic-apps-built-in-vs-managed-connectors/) instead.

## What is the difference between custom connectors in Consumption and Standard?

In Consumption, a custom connector is a description of a Swagger-based or SOAP-based API. In Standard, a custom built-in connector is .NET code that runs inside the workflow runtime.

| Criterion | Consumption: custom managed connector | Standard: custom built-in connector |
|---|---|---|
| What you build | OpenAPI 2.0 definition or SOAP (preview) | .NET class library, shipped as a NuGet package |
| Where it runs | Separately in Azure | In the same process as the runtime |
| Number of connectors | 1,000 per Azure subscription | Unlimited |
| Throughput | 500 requests per minute per connection | Depends on your implementation |
| Connection timeout | 2 minutes | 4 minutes idle, 10 minutes active |
| Billing per call | Standard connector pricing | Free built-in operation |

Microsoft's comparison page says custom managed connectors "aren't currently supported" in Standard.

In Standard, you still pay for the hosting plan's compute. The connector removes the charge per call, not the base cost.

## When is the HTTP action better than a custom connector?

The HTTP action is better when a few workflows call a few endpoints. It is a built-in operation in both logic app types, needs no API definition and supports managed identity.

With a managed identity, the workflow gets a token from Microsoft Entra ID and stores no secret. The target API must accept Entra tokens, and the audience must match its resource ID exactly. In code view, this object belongs in the action's `inputs`:

```json
"authentication": {
  "type": "ManagedServiceIdentity",
  "audience": "api://<application-id-of-your-api>"
}
```

This uses the system-assigned identity, which you must first enable in Consumption. For a user-assigned identity, add an `identity` property with its resource ID.

A custom connector offers fewer sign-in options for unattended calls. Microsoft's connector FAQ lists basic authentication, API key and OAuth 2.0, and says the client credentials grant isn't supported. If the API expects that grant, I would pick the HTTP action.

Know its limits:

- **Timeout:** an outbound request times out after 120 seconds in Consumption. The Standard default is 225 seconds, and you can change it.
- **Headers:** the action silently removes some headers, including `Host`, `Origin` and most `Accept-*` headers.
- **Duplication:** ten workflows with the same call mean ten edits when the API changes. Keep the base URL in a parameter.

## When should you use Azure Functions instead of a connector?

Use [Azure Functions](https://www.m365.fm/entity/azure-functions/) instead of a custom connector when you need to run code rather than call an existing API. One example is parsing a proprietary file format.

The native Azure Functions action has restrictions:

- The function app must be in the same Azure subscription and use .NET or Node.js.
- The function must use the HTTP trigger template, and the request body must be a JSON object.
- Only Consumption workflows support managed identity in this action. In Standard, it supports only query string authentication with the function key.
- If someone renews that key, the action fails until you recreate the connection or update the app setting.

My recommendation for Standard: protect the function with Microsoft Entra ID and call it with the HTTP action and a managed identity. That removes the key problem.

If only one Standard app needs the code, consider a local function. It is .NET code in the same project as your workflows, without a separate function app. Microsoft advises against it for processes that might exceed 10 minutes. Azure Functions fits better when code must be shared across apps or scale independently.

## Does API Management replace a custom connector?

No. API Management controls access to an API, while a custom connector gives makers typed operations in the designer. [Azure API Management](https://www.m365.fm/community/u/mirko-p/blog/what-is-an-api-gateway-azure-api-management/) is a gateway in front of your APIs. It checks keys, tokens and certificates, enforces quotas and rate limits, transforms requests and emits logs.

If a vendor changes an endpoint, you can often adapt the gateway instead of editing every workflow.

Two catches apply. The built-in API Management operation doesn't support API Management's own Consumption tier. Microsoft's documentation also contradicts itself on whether Standard workflows have that operation. In Standard, plan with the HTTP action against the gateway URL.

## When is a custom built-in connector worth building?

A custom built-in connector is worth building when a proprietary system is called often from several Standard workflows and an HTTP action is too slow, too limited or too repetitive. Because it runs in the runtime's process, Microsoft promises higher throughput and low latency. Built-in connectors can also use virtual network integration to reach private systems.

The trade-off is ownership. You implement the `IServiceOperationsProvider` interface, register the connector as an Azure Functions extension and add it to the extension bundle.

My recommendation: don't build one unless a named .NET team will maintain it.

## Should you replace your existing custom connectors?

Not by default. I would move high-volume or private-network workloads to Logic Apps Standard, but in my view the usual problem is missing ownership, not the connector.

Audit your five busiest custom connectors with these questions:

1. Who owns the connector, and is that person still in the role?
2. How many workflows use it? If it is one or two, replace it with an HTTP action.
3. Does it come close to 500 requests per minute on one connection?
4. Is a move to Standard planned? Then stop investing in it now.

For flows that still live in Power Automate, first check [when a migration to Logic Apps is worth it](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-automate-to-logic-apps-when-worth-it/).

## Sources

- [Custom connectors in Azure Logic Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/custom-connector-overview)
- [Create custom built-in connectors for Standard workflows (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/create-custom-built-in-connector-standard)
- [Limits and configuration for Azure Logic Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-limits-and-config)
- [Usage metering, billing and pricing (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-pricing)
- [Differences between Standard and Consumption logic apps (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/single-tenant-overview-compare)
- [Built-in connectors overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/connectors/built-in)
- [Differences between built-in operations and Azure connectors in Standard (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/connectors/compare-built-in-azure-connectors)
- [Call HTTP or HTTPS endpoints from workflows (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/connectors/connectors-native-http)
- [Secure access and data in workflows (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-securing-a-logic-app)
- [Authenticate with managed identities (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/authenticate-with-managed-identity)
- [Call Azure Functions from workflows (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-azure-functions)
- [Create and run .NET code from Standard workflows (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/create-run-custom-code-functions)
- [Create custom APIs for Azure Logic Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-create-api-app)
- [Custom connector FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/faq)
- [Share a custom connector in your organization (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/share)
- [Create a SOAP custom connector, preview (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/create-register-logic-apps-soap-connector)
- [Azure API Management key concepts (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
