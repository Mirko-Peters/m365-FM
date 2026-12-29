---
title: "Call an Azure Function From Power Apps: Setup, Auth and Limits"
summary: "Call an Azure Function from Power Apps through a custom connector. See the setup steps, Entra ID authentication, licensing, timeouts and error handling."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [power-apps, azure-functions, custom-connectors, entra-id, power-fx]
video: ZXVk3F40eC8
video_title: "Power Apps + Azure Functions: Break Through Low-Code Limits"
video_date: 2026-12-27
keypoints:
  - "A canvas app calls an Azure Function through a custom connector that describes the function's HTTP endpoint as an action."
  - "Custom connectors require a standalone Power Apps or Power Automate plan; the use rights included in Microsoft 365 don't cover them."
  - "Power Apps stops waiting for a single outgoing request after 180 seconds, while an HTTP-triggered function has at most 230 seconds to respond."
  - "Microsoft says access keys help prevent unwanted access, but only authenticating the clients truly secures function endpoints."
  - "Custom connectors don't support the OAuth client credentials grant, so an Entra ID connection normally signs in the user."
  - "The Power Apps limits page lists 4 retry attempts per request, so a function that writes data should handle repeated calls safely."
faq:
  - q: "Can Power Apps call an Azure Function without a custom connector?"
    a: "Yes, indirectly. The app can start a Power Automate flow that calls the function's URL with the HTTP action. It isn't a way around licensing: if such a flow uses premium connectors, every user who runs it needs a suitable license, such as Power Apps Premium or a per app plan. The flow must also answer the app within 120 seconds. I'd choose it only if you need its other steps, such as approvals."
  - q: "Do I need Azure API Management in front of the function?"
    a: "No. A custom connector can point directly at the function app. API Management becomes useful when several apps share the API, because it can import a function app and create the Power Platform connector for you from its Power Platform menu."
  - q: "Does the custom connector accept an OpenAPI 3.0 file?"
    a: "No. Microsoft's custom connector FAQ says only OpenAPI 2.0 is supported and that the file must be smaller than 1 MB. If your tool exports version 3.0, convert the file or build the action by hand from a sample request."
  - q: "How many calls can a custom connector handle?"
    a: "For Power Apps and Power Automate, Microsoft lists 10,000 requests per minute for each connection created by a custom connector. Calls also count toward the user's daily Power Platform requests, which are 40,000 per 24 hours with Power Apps Premium and 6,000 with a per app plan."
---

To call an Azure Function from Power Apps, give the function an HTTP trigger, describe its endpoint in a custom connector and add that connector to your canvas app. You then call the function from a Power Fx formula, such as a button's `OnSelect`. Protect it with Microsoft Entra ID, and plan for a premium license and a 180-second timeout.

## How do you call an Azure Function from Power Apps step by step?

A custom connector is a description of an API: it tells Power Platform which operations exist and what they expect and return.

1. **Publish the function.** Use an HTTP trigger that accepts and returns JSON.
2. **Create the connector.** In Power Apps, open **Solutions**, edit or create an unmanaged solution, then select **New** > **Automation** > **Custom connector** > **Create from blank**.
3. **Set the host.** On **General**, choose HTTPS and enter the function app's host name.
4. **Set the authentication** on **Security**. The next section covers this.
5. **Describe the action.** On **Definition**, select **New action** and enter an operation ID. Use **Import from sample** for the request and **Add default response** for the result.
6. **Test it.** On **Test**, create a connection and run the operation.
7. **Use it.** Add the connection to the app and call the operation from a control, for example `Set(varResult, LoanScoring.GetRiskScore({applicationId: txtId.Text}))`. `LoanScoring` (connector) and `GetRiskScore` (operation ID) are placeholders.

If you already have a definition file, follow the guide to [building a custom connector from an OpenAPI definition](https://www.m365.fm/community/u/mirko-p/blog/build-custom-connector-from-openapi-definition-power-platform/) instead of steps 3 to 5.

Always fill in the response sample so the app knows which fields it can use in formulas.

## How do you secure the function with Microsoft Entra ID?

Use two app registrations in the same directory: one protects the function app, the other represents the connector. Users then sign in with their own account, and requests without a valid token are rejected before your code runs.

**Function app**

1. In the Azure portal, open the function app and select **Settings** > **Authentication** > **Add identity provider** > **Microsoft**.
2. Require authentication and return **HTTP 401 Unauthorized**, the option Microsoft recommends for APIs.
3. In this app registration, open **Expose an API** and make sure the `user_impersonation` scope exists.

**Connector**

1. Create a second app registration with a client secret. Under **API permissions**, add the delegated `user_impersonation` permission of the first one.
2. On the connector's **Security** tab, choose OAuth 2.0 with Microsoft Entra ID. Enter the second app's client ID and secret. For a single-tenant app, replace `common` with your tenant ID. As the resource URL, enter the first app's client ID.
3. Save, copy the generated **Redirect URL** and add it to the second app registration under **Authentication**.
4. Back in the function app, allow requests from specific client applications and list the connector's client ID.
5. Check the trigger's authorization level. Unless it is `anonymous`, the function also expects an access key, which the OAuth connection doesn't send. Switch to `anonymous` only when required authentication and the client restriction from step 4 are active. Then confirm that a call without a token returns 401. Entra ID is now the only protection: without it, the endpoint is public.

Client secrets expire. You can avoid that by selecting managed identity on the **Security** tab and adding its issuer and subject to the app registration as a federated credential. This needs a single-tenant app and a real tenant ID. After importing the connector into another environment, add its new identity too.

### Is a function key enough to secure it?

Not for sensitive data. The video says that, by default, Azure Functions don't care who calls them. Microsoft's documentation is more nuanced: the level generally defaults to `function`, which requires a key, although some Node.js functions default to `anonymous`. Check yours.

A key still doesn't tell you *who* is calling. Microsoft calls client authentication the only way to truly secure function endpoints. A [managed identity](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-managed-identity/) solves a different problem: it lets the function reach resources such as Key Vault without stored secrets.

## Which license do you need to call an Azure Function from Power Apps?

Every user of the app needs a license beyond Microsoft 365. Microsoft's licensing FAQ requires a standalone Power Apps or Power Automate plan for all premium, on-premises and custom connectors. Azure usage is billed separately.

If users suddenly see a prompt, read [why Power Apps asks for a premium license](https://www.m365.fm/community/u/mirko-p/blog/power-apps-asks-for-premium-license-why-it-happens-how-to-fix/).

## How long can the function run before Power Apps times out?

Power Apps stops waiting after 180 seconds, before the function reaches its own 230-second response limit.

| Limit | Value | What it means for you |
|---|---|---|
| Power Apps request timeout | 180 seconds | The real ceiling for a direct call |
| HTTP-triggered function response | 230 seconds | Applies regardless of the function app's timeout setting |
| Power Apps retry attempts | 4 (can vary) | The same request may arrive more than once |

A function that hits the 230-second limit keeps running, but can't return its response. A failed call therefore doesn't prove that nothing was saved.

My rule of thumb: if a call regularly takes more than a few seconds, don't let the user wait. Have the function return a job ID at once, do the work in the background and offer a second operation that reads the status. If the function writes data, send a unique request ID so that a retry doesn't create a second record.

## How do you show errors from the function in the app?

Wrap the call in `IfError`, and return proper HTTP status codes from the function. For network errors, `FirstError.Details` contains the `HttpStatusCode` and the response body in `HttpResponse`.

```
Set(
    varResult,
    IfError(
        LoanScoring.GetRiskScore({applicationId: txtId.Text}),
        Notify("No score was returned. " & FirstError.Message, NotificationType.Error);
        Blank()
    )
)
```

If the call fails, `varResult` is blank, so no old score stays on screen. The example is untested. A function that catches an exception and still returns 200 looks like a success to the app.

For troubleshooting, connect both the app and the function to Application Insights. The experimental setting **Enable Azure Application Insights correlation tracing** links actions in the app to the API calls behind them. It works only with custom connectors and isn't meant for production.

## When should you use an Azure Function instead of Power Fx?

Use an Azure Function when the logic needs real code, protected algorithms or several systems in one call. Keep checks that Power Fx can do on the screen in the app.

| Requirement | Better choice |
|---|---|
| Required fields, formats, simple thresholds | Power Fx in the app |
| A service that already has a connector | That connector |
| Filtering a large table | A delegable query, not a function |
| Proprietary calculation, legacy system or several APIs | Azure Function |

The video presents delegation warnings as a reason to use Azure Functions. My recommendation is to [fix the delegation warning](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/) first. A function adds code and another point of failure that someone has to own.

## Sources

- [Create a custom connector from scratch (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/define-blank)
- [Use a custom connector from Power Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/use-custom-connector-powerapps)
- [Authenticate your API and connector with Microsoft Entra ID (Microsoft Learn)](https://learn.microsoft.com/connectors/custom-connectors/azure-active-directory-authentication)
- [Create a custom connector for a web API (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/create-web-api-connector)
- [Custom connector authentication types (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/connection-parameters)
- [Custom connector FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/faq)
- [Configure Microsoft Entra sign-in for App Service and Functions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/app-service/configure-authentication-provider-aad)
- [Securing Azure Functions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-functions/security-concepts)
- [Azure Functions HTTP trigger (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-http-webhook-trigger)
- [Azure Functions hosting options (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale)
- [Power Apps limits and configuration (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/limits-and-config)
- [Power Platform request limits (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations)
- [Power Platform licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)
- [Power Automate licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs)
- [Limits of automated, scheduled, and instant flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Import an Azure function app as an API (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/import-function-app-as-api)
- [Export APIs from API Management to Power Platform (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/export-api-power-platform)
- [IfError function (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror)
- [Application Insights for canvas apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/application-insights)
