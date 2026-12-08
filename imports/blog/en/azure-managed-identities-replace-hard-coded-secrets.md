---
title: "Azure Managed Identities: Replace Hard-Coded Secrets Step by Step"
summary: "Azure managed identities replace hard-coded secrets: turn on the identity, grant a least-privilege role, use Azure Identity in code, delete the secret."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [managed-identity, azure-key-vault, azure-sql-database, azure-app-service, entra-id, azure-rbac]
video: "NDyRBPw_Eko"
video_title: "Stop Hard-Coding Secrets: Azure Managed Identities Tutorial"
video_date: 2026-11-23
keypoints:
  - "A managed identity lets code on an Azure resource get Microsoft Entra tokens without any credential that you store, rotate or can even see."
  - "Microsoft Learn states that managed identities can be used at no extra cost and can authenticate to any resource that supports Microsoft Entra authentication."
  - "The replacement takes four steps: enable or create the identity, grant it a least-privilege role, switch the code to the Azure Identity library, delete the old secret."
  - "Managed identity tokens are valid for 24 hours and cached per resource, so permission changes can take hours to apply."
  - "Anyone who can run code on a resource can use every identity assigned to it, so control who can deploy code there."
  - "For systems without Entra authentication, keep the secret in Azure Key Vault and read it with the managed identity."
faq:
  - q: "Does a managed identity work on my laptop during development?"
    a: "Not directly, because the identity only exists on the Azure resource. Learn describes DefaultAzureCredential, which uses your own developer sign-in locally and the managed identity in Azure without code changes. Your own account then also needs access to the target resource."
  - q: "Should I use a system-assigned or a user-assigned identity?"
    a: "Learn calls user-assigned identities more efficient in a broader range of scenarios, for example replicated resources or access needed before deployment. System-assigned fits when each resource needs its own permissions and the identity should be deleted with the resource. For user-assigned identities, pass the client ID in code."
  - q: "Why does my app still get access denied after I granted the role?"
    a: "Managed identity tokens are cached per resource URI for around 24 hours, and Learn says you cannot force a refresh before expiry. A token issued before the role change does not carry the new permission. Also check that you granted the role on the right scope and, for Key Vault with access policies, that a policy exists."
  - q: "Can I use a managed identity outside Azure, for example in GitHub Actions?"
    a: "No, a managed identity is tied to an Azure compute resource. For workloads outside Azure, Microsoft points to workload identity federation, which trusts tokens from an external identity provider through a federated identity credential and also avoids stored secrets."
  - q: "What happens to role assignments when I delete the identity?"
    a: "They stay. Learn says role assignments are not deleted automatically and show as Identity not found in the portal. Remove them manually so they do not count against the role assignment limit of your subscription."
---

Azure managed identities replace hard-coded secrets by giving your app an identity in Microsoft Entra ID that Azure manages for you. You enable the identity on the resource, grant it a role on the target service, and let the Azure Identity library fetch tokens at runtime. No password, connection-string key or client secret stays in code or configuration.

The hard part is finding every copy of the old secret and knowing which systems still need one. This guide follows the steps documented on Microsoft Learn.

## What is an Azure managed identity?

A managed identity is an identity in Microsoft Entra ID that you assign to an Azure resource such as a virtual machine, App Service, Azure Functions or a Kubernetes cluster. Microsoft Learn states: "You don't need to manage credentials. Credentials aren't even accessible to you."

Code on the resource asks for a token, and Azure answers based on the environment the code runs in. On a virtual machine the request goes to the Instance Metadata Service endpoint at 169.254.169.254. Learn recommends the Azure Identity client library instead of calling that endpoint yourself. The resulting token is valid for 24 hours and is cached by the platform.

There are two types:

| | System-assigned | User-assigned |
|---|---|---|
| Created | As part of one Azure resource | As a standalone Azure resource |
| Lifecycle | Deleted with the resource | Independent, delete it manually |
| Sharing | One resource only | Can be assigned to several resources |
| Learn recommends it for | Audit logs per resource, permissions removed with the resource | Replicated resources, rapid creation, access before deployment |
| Code needs | Nothing extra | The identity's client ID |

Both types are free. Learn says managed identities "can be used at no extra cost." For a deeper comparison, see the [managed identity entity page](https://www.m365.fm/entity/managed-identity/).

## How do you replace a hard-coded secret with a managed identity?

Find every copy of the secret, enable the identity, give it a role on the target, change the code to request tokens, then delete the secret. Steps 2 to 4 follow the Learn developer guidance; the SQL tutorial also covers removing the old connection string.

1. **Find the secret.** Search code, app settings, pipeline variables and deployment templates for connection strings with passwords, storage account keys and client secrets.
2. **Enable or create the identity.** Turn on the system-assigned identity on the resource or create a user-assigned identity. For user-assigned identities, note the `clientId` for your code and the `principalId` for permissions.
3. **Grant least privilege.** Assign an Azure RBAC role on the narrowest scope that works. You need a role such as User Access Administrator or Owner on the target to create the assignment.
4. **Switch the code.** Use `DefaultAzureCredential` or `ManagedIdentityCredential` from the Azure Identity library and pass it to the Azure SDK client. Learn notes that `DefaultAzureCredential` uses your own credentials during development and the managed identity in Azure, with no code changes.
5. **Delete the old secret.** Remove it from configuration and revoke it at the source: reset the SQL password, regenerate the storage key, delete the client secret.

My rule of thumb: step 5 is the one that gets skipped. Until the old credential is revoked, you have added an identity but removed no risk.

## How do you connect App Service to Azure SQL without a password?

Make a Microsoft Entra user the admin of the SQL server, enable the managed identity on the web app, create a database user for that identity and grant only the database roles the app needs. Then replace the SQL login in the connection string with `Authentication=Active Directory Default`.

The Learn tutorial notes that the same setting works on your machine with your own Entra account and in App Service with the identity. After the switch you can delete the old connection string from the app configuration. Learn also warns that permission changes in the database apply only after the cached token expires.

## What if a service doesn't support Microsoft Entra authentication?

Keep the secret in Azure Key Vault and let the managed identity read it. Learn recommends this for resources without Entra or token support: store the credential as a Key Vault secret, retrieve it with the managed identity and pass it into the connection string.

In App Service, you don't need code for that. A Key Vault reference in an app setting resolves the secret through the app's system-assigned identity by default, or a user-assigned one if you set `keyVaultReferenceIdentity`. The identity needs the **Key Vault Secrets User** role (or the Get secrets permission with access policies). Without a pinned version, App Service picks up rotated secrets within 24 hours, and any configuration change triggers an immediate refetch. For the vault itself, see [what Azure Key Vault is](https://www.m365.fm/entity/azure-key-vault/).

| Target system | Supports Entra tokens? | Approach |
|---|---|---|
| Azure SQL Database, Azure Storage, Key Vault | Yes | Managed identity plus RBAC or database role |
| Your own API protected by Entra ID | Yes | Managed identity, API checks roles in the token |
| Third-party API with an API key | No | Key in Key Vault, read with the managed identity |
| Workload outside Azure (CI/CD, other clouds) | No managed identity available | Workload identity federation |

## When do you need the on-behalf-of flow instead of a managed identity?

You need the OAuth 2.0 on-behalf-of (OBO) flow when a call must run as the signed-in user; system calls use the managed identity. In OBO, the middle-tier API exchanges the incoming user token for a new token for the downstream API. Learn is explicit: do not send access tokens issued to the middle tier anywhere except their intended audience.

A clean chain looks like this: the user signs in to the front end, the front end calls your API, the API uses OBO to call another API as the user, and the API uses its managed identity to reach the database. Each hop gets its own scoped token. OBO only works for user principals. App-only calls use the client credentials flow, or a managed identity when the code runs in Azure.

## What are the security risks of managed identities?

A managed identity removes stored secrets, but not the risk from excessive permissions or from people who can run code on the resource. Learn warns that anyone who can install or execute code on a resource can use every identity assigned to it. Making the identity Contributor on a subscription when it doesn't need that role "increases the security blast radius."

Three more caveats from Learn:

- **Delayed permission changes.** You cannot force a token refresh, so removing a role takes effect only after the cached token expires.
- **Orphaned role assignments.** Deleting an identity leaves its role assignments behind, shown as "Identity not found."
- **Tokens are still credentials.** The developer guidance says to treat them like credentials: don't log them or pass them to other services.

My recommendation: treat the identity like a service account with no password. Review its role assignments, restrict who can deploy code to the resource and remove assignments when you retire it. The broader governance picture is in [Microsoft Entra workload identities](https://www.m365.fm/community/u/mirko-p/blog/what-are-microsoft-entra-workload-identities/) and [service principals in Entra ID: best practices and pitfalls](https://www.m365.fm/community/u/mirko-p/blog/service-principals-in-entra-id-best-practices-and-pitfalls/).

## Sources

- [Managed identities for Azure resources overview](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview)
- [Managed identities: developer guidance](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview-for-developers)
- [Managed identity best practice recommendations](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations)
- [How to use managed identities on an Azure VM to acquire an access token](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/how-to-use-vm-token)
- [Tutorial: Connect to SQL Database from App Service using a managed identity](https://learn.microsoft.com/en-us/azure/app-service/tutorial-connect-msi-sql-database)
- [Use Key Vault references in App Service](https://learn.microsoft.com/en-us/azure/app-service/app-service-key-vault-references)
- [Microsoft identity platform and OAuth 2.0 on-behalf-of flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-on-behalf-of-flow)
- [Migrate applications away from secret-based authentication](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/migrate-applications-from-secrets)
