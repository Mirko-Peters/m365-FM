---
title: "Power Automate: Send Email Without a Service Account (Graph)"
summary: "Power Automate can send email without a service account: call Microsoft Graph sendMail as an app and limit it to approved mailboxes with Exchange RBAC."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [power-automate, microsoft-graph-permissions, app-registration, service-principal, exchange-online, custom-connectors]
video: D237EU6OSFs
video_title: "Stop Using Service Accounts for Power Automate Emails"
video_date: 2026-12-26
keypoints:
  - "The Office 365 Outlook connector does not support service principal authentication, so its email actions always run as a signed-in user account."
  - "RBAC for Applications in Exchange Online replaces Application Access Policies, which Microsoft now labels legacy and advises against for new configurations."
  - "An organization-wide Mail.Send grant in Microsoft Entra ID cancels the mailbox scope set in Exchange, because the two permissions add up."
  - "Microsoft's documentation says custom connectors do not support the client credentials grant, so a connector cannot sign in to Graph as an app that way."
  - "Graph sendMail returns 202 Accepted, which means the request was accepted, not that the email was delivered."
faq:
  - q: "Do I need a premium license to send email through Microsoft Graph in Power Automate?"
    a: "Yes, for the setup described here. Microsoft lists both the HTTP action and custom connectors as premium. For an automated or scheduled flow, the owner needs the Premium license. For an instant flow, every user who runs it needs one, unless the flow has a Process license."
  - q: "Can the app send from a shared mailbox?"
    a: "Yes. Put the shared mailbox address in the sendMail URL and include that mailbox in the Exchange management scope. The scoped Application Mail.Send role then authorizes the call, without a mailbox password."
  - q: "Can I restrict where the app signs in from?"
    a: "Yes. Conditional Access for workload identities can block token requests from outside chosen locations for single-tenant service principals. It requires Workload Identities Premium licenses, and the policy must target the service principal directly, not a group that contains it."
  - q: "Why can the app still send from a mailbox outside its scope?"
    a: "The usual cause is a Mail.Send application permission that is still consented in Microsoft Entra ID. Remove that grant, then wait: Exchange caches app permissions for 30 minutes to 2 hours, depending on how recently the app was used."
  - q: "How do I send large attachments?"
    a: "For files from 3 MB to 150 MB, Microsoft Graph uses an upload session on a draft message, which requires Mail.ReadWrite in addition to Mail.Send. My recommendation is to send a SharePoint link instead, so the app keeps only the right to send."
---

To make Power Automate send email without a service account, register an app in Microsoft Entra ID, give it the Exchange role **Application Mail.Send** for approved mailboxes only, and call Microsoft Graph `sendMail` from the flow's HTTP action. The app signs in as itself, so no password, mailbox sign-in or MFA prompt is involved.

Two points differ from the video: Microsoft now calls Application Access Policies legacy, and its documentation says custom connectors don't support client credentials. I haven't run this code in a live tenant, so test it first.

## Why do Power Automate emails from a service account fail?

A service account uses delegated authentication: the flow acts as a signed-in user, so it breaks when that sign-in breaks. The [Office 365 Outlook connector](https://learn.microsoft.com/en-us/connectors/office365/) can't avoid this, because it doesn't support service principal authentication.

Typical causes:

- **MFA:** if a policy requires MFA for the account, an unattended flow can't answer the prompt. Microsoft advises against user identities for automation.
- **Conditional Access:** a location or device rule can block the account. The connector page lists error AADSTS53003 for this case.
- **Expired connections:** refresh tokens can expire, which Microsoft calls common for connections unused for more than 90 days.

## Should you use an app registration or a service account?

Use an app registration for unattended email. Microsoft recommends moving user-based service accounts to workload identities, which include service principals.

| | Service account + Outlook connector | App registration + Graph |
|---|---|---|
| Identity | A user account | A [service principal](https://www.m365.fm/entity/service-principal/) |
| MFA prompts | Can block the flow | Don't apply |
| Who can it send as? | Itself and mailboxes it has permission on | Mailboxes in its Exchange scope |
| Power Automate license | Standard connector | Premium |
| Best for | Emails sent for a person | HR notices, alerts, confirmations |

For alternatives, compare [Graph sendMail, OAuth SMTP and High Volume Email](https://www.m365.fm/community/u/mirko-p/blog/secure-application-mail-relay-oauth-graph-sendmail-hve/).

## How do you limit an app to specific mailboxes in Exchange Online?

Use role-based access control (RBAC) for Applications. It assigns a Graph permission inside Exchange Online together with a mailbox scope, and Microsoft says it replaces Application Access Policies.

| | Application Access Policies | RBAC for Applications |
|---|---|---|
| Status | Legacy, not for new configurations | Current method |
| How it works | Restricts a tenant-wide Entra permission | Grants a permission for a defined scope |
| `Mail.Send` in Entra ID | Required | Must not be granted |

Microsoft gives no retirement date, but says a deprecation will be announced and will require migration.

### How do you set up the app and its mailbox scope?

You need the Organization Management role group.

1. In the Microsoft Entra admin center, register a single-tenant app and add a certificate or client secret.
2. **Don't** grant `Mail.Send` under **API permissions**. That grant covers every mailbox.
3. Open the app under **Enterprise applications** and copy its Application ID and Object ID. The Object ID on the App registrations page is a different value.
4. Mark the approved sender mailboxes, for example with a custom attribute.
5. Run this in Exchange Online PowerShell:

```powershell
Set-Mailbox -Identity "offers@contoso.com" -CustomAttribute1 "FlowSender"

New-ServicePrincipal -AppId <application-id> -ObjectId <enterprise-app-object-id> -DisplayName "HR Flow Mail"

New-ManagementScope -Name "Flow senders" -RecipientRestrictionFilter "CustomAttribute1 -eq 'FlowSender'"

New-ManagementRoleAssignment -App <application-id> -Role "Application Mail.Send" -CustomResourceScope "Flow senders"

Test-ServicePrincipalAuthorization -Identity <application-id> -Resource "offers@contoso.com"
```

`Test-ServicePrincipalAuthorization` ignores permissions granted in Entra ID, so also confirm that a real request from a blocked mailbox fails. Changes can take 30 minutes to 2 hours to reach a live app.

## How does Power Automate send email without a service account?

Use the premium **HTTP** action to post a JSON message to Microsoft Graph `sendMail` as the app.

1. Store the client secret in [Azure Key Vault](https://www.m365.fm/entity/azure-key-vault/) and reference it with a secret environment variable.
2. Read it in the flow with the Dataverse action **Perform an unbound action** and `RetrieveEnvironmentVariableSecretValue`. Enter the variable's unique name, not its display name, and turn on **Secure Outputs**.
3. Add the HTTP action with method **POST** and this URI: `https://graph.microsoft.com/v1.0/users/offers@contoso.com/sendMail`
4. Set the header `Content-Type` to `application/json`.
5. Choose **Active Directory OAuth** as the authentication type. Keep the default authority. Enter your tenant ID, `https://graph.microsoft.com` as the audience, the client ID and the secret from step 2.
6. Turn on **Secure Inputs** and **Secure Outputs**, which also hides the email text in run history.

### What does the sendMail JSON payload look like?

The body needs a `message` object. A copy goes to Sent Items unless you set `saveToSentItems` to false.

```json
{
  "message": {
    "subject": "Your offer letter",
    "body": {
      "contentType": "HTML",
      "content": "<p>Hello Dana, your offer is ready.</p>"
    },
    "toRecipients": [
      { "emailAddress": { "address": "dana@example.com" } }
    ]
  }
}
```

### How do you handle errors and duplicates?

Success is `202 Accepted` with an empty body, which doesn't prove delivery.

- **401:** the token is missing or invalid. Check the tenant ID, client ID and secret expiry.
- **403:** access is denied. Check the scope and the role assignment.
- **429:** Graph is throttling the app. Wait, then retry.

My recommendation: write a "sent" marker with your business ID and check it before every send. Power Automate retries temporary failures by default, and a repeated POST can mean a second email. See [Power Automate retry policy settings](https://www.m365.fm/community/u/mirko-p/blog/power-automate-retry-policy-defaults-settings/).

## Can a Power Automate custom connector use client credentials?

No. Microsoft's custom connector FAQ and connection parameters page both say the client credentials grant type isn't supported. A [custom connector](https://www.m365.fm/entity/custom-connectors/) can sign in to Graph with delegated OAuth, but that brings back the user account.

| Goal | Build this |
|---|---|
| A few flows that send mail | HTTP action in the flow |
| Many flows, one team | One child flow that holds the HTTP action |
| Many makers who must never touch the secret | Custom connector in front of your own small API |

### How do you build a custom connector for sending email?

Put a small API, such as an Azure Function, between the connector and Graph. It holds the app identity and calls `sendMail`.

1. Build an endpoint that accepts sender, recipient, subject and body, and rejects senders that aren't on your list.
2. In a Power Platform solution, select **New** > **Automation** > **Custom connector** > **Create from blank**.
3. On the **General** tab, enter the host and base URL of your API.
4. On the **Security** tab, choose a supported type: API key, basic authentication or OAuth 2.0. I prefer OAuth with Microsoft Entra ID.
5. On the **Definition** tab, add a `SendMail` action from a sample request.
6. Test it with an allowed and a blocked sender.

Data policies matter too: administrators can [block or restrict HTTP and custom connectors](https://www.m365.fm/community/u/mirko-p/blog/power-platform-data-policies-custom-connectors-http-actions/).

## Sources

- [Role Based Access Control for Applications in Exchange Online (Microsoft Learn)](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac)
- [Application Access Policies (legacy)](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-access-policies)
- [user: sendMail (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0)
- [Microsoft Graph error responses](https://learn.microsoft.com/en-us/graph/errors)
- [Attach large files to Outlook messages](https://learn.microsoft.com/en-us/graph/outlook-large-attachments)
- [Custom connector FAQ](https://learn.microsoft.com/en-us/connectors/custom-connectors/faq)
- [Custom connector connection parameters](https://learn.microsoft.com/en-us/connectors/custom-connectors/connection-parameters)
- [Create a custom connector from scratch](https://learn.microsoft.com/en-us/connectors/custom-connectors/define-blank)
- [Office 365 Outlook connector](https://learn.microsoft.com/en-us/connectors/office365/)
- [Use Azure Key Vault secrets in environment variables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables-azure-key-vault-secrets)
- [Secure access and data in workflows](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-securing-a-logic-app)
- [Mandatory multifactor authentication](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication)
- [Conditional Access for workload identities](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
- [Cloud flow error code reference](https://learn.microsoft.com/en-us/power-automate/error-reference)
- [Handle errors and exceptions in workflows](https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling)
- [Limits of automated, scheduled, and instant flows](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Power Automate licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs)
