# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Entra Workload Identities: Secure Apps and Bots (57 characters) |
| Meta description | Service principals, managed identities and workload identity federation explained, with a secretless pattern, CA, risk and licensing as of Dec 2026. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/` |
| Main keyword | Microsoft Entra workload identities |
| Search intent | Informational with a practical follow-up: "What are workload identities in Entra, how do app registrations, service principals and managed identities differ, and how do I secure them?" Audience: identity admins, cloud admins and security engineers who own app and automation access |
| Secondary keywords | service principal vs managed identity, app registration vs enterprise application, system-assigned vs user-assigned managed identity, workload identity federation GitHub Actions, Conditional Access for workload identities, Workload ID Premium, client secret best practices, app management policies, risky workload identities |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,589 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Entra workload identities service principals managed identities security". Page one is almost entirely Microsoft: the Learn overview "What are workload identities?", the Workload ID documentation hub, the ID Protection page "Securing workload identities", a Microsoft Learn training unit, the developer marketing page for Workload ID and older Tech Community blog posts.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "What are workload identities?" (May 8, 2026) | clean definitions of application, service principal and managed identity, key scenarios | no decision path, no admin checklist, no licensing view, no worked example |
| learn.microsoft.com "Securing workload identities" | full list of workload risk detections and remediation steps | assumes you already know which identities exist and who owns them |
| developer.microsoft.com Workload ID page | positioning | marketing level |
| Tech Community blog posts | background on the launch | dated (2022 to 2025), names and portal paths changed since |

**Gaps this article fills:** Microsoft explains each building block on a separate page. Nobody puts them in one order: which identity type to pick, which credential to use, how to keep permissions small, what Conditional Access and ID Protection can and cannot see, and what is free versus Workload ID Premium. This article gives one decision path, a 30-day cleanup plan, a worked example (moving a GitHub deployment off a client secret) and a licensing table as of December 2026. OAuth consent and Microsoft Graph permission design are covered in the neighbouring units and are only linked here.

---

# Microsoft Entra Workload Identities: Service Principals, Managed Identities and How to Secure Them

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Microsoft Entra workload identities are the identities that software uses to sign in: applications (app registrations), service principals and managed identities [1]. They cannot do multifactor authentication, often have no lifecycle process and need a credential stored somewhere [8]. You secure them by removing stored secrets (managed identities and workload identity federation), granting the smallest possible permissions, naming an owner for each one and monitoring their sign-ins. With a Workload ID Premium license, Conditional Access can block your own single-tenant service principals, and ID Protection risk policies and full risk details become available [8][9][10].

> **Key takeaways**
> - An app registration is the global template. A service principal is the local instance in your tenant that actually receives permissions. A managed identity is a special service principal whose credential Azure manages for you [1][2].
> - Credential order of preference: managed identity, then federation with a trusted platform such as GitHub Actions, then a certificate. Microsoft's guidance on secrets is blunt: "Don't use password credentials" [6].
> - A managed identity proves who the workload is. It does not grant access. You still assign a role or app permission, and permission changes can take hours to apply because managed identity tokens are cached for around 24 hours [3][11].
> - Conditional Access for workload identities can only block, only covers single-tenant service principals and does not cover managed identities [8].
> - Managed identities and workload identity federation are free. Conditional Access, ID Protection risk policies, access reviews for privileged service principals and app health recommendations need Workload ID Premium, listed at $3 per workload identity per month, as of December 2026 [10][12][14].

> **About this unit:** This is unit 13 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Microsoft Graph permissions](https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/). This unit is about the identities that hold those permissions when no person is signed in. The next unit covers [Microsoft Entra ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/).

## Why workload identities need their own security model

A Logic App reads a mailbox at 2 a.m. A pipeline deploys to Azure. Neither can tap "Approve" on a phone.

Microsoft's Conditional Access documentation lists three reasons why these identities are harder to protect than users. Workload identities [8]:

- "Can't perform multifactor authentication."
- "Often have no formal lifecycle process."
- "Need to store their credentials or secrets somewhere."

Microsoft also notes that "adversaries are increasingly targeting non-human identities over human identities" [1].

The video for this unit, "Microsoft Entra Workload Identities Explained", opens with the old pattern many tenants still have: a user account used as a service account, shared by several apps. A workload identity does not pretend to be a person. It gets its own permissions, its own credential and its own sign-in log entries.

Microsoft counts workload identities and device identities together as machine identities [1]. AI agents get their own construct, Microsoft Entra Agent ID, with "enforced human sponsorship" and lifecycle governance [1]. This unit covers classic workloads: apps, scripts, services, containers and pipelines.

## The three terms that confuse everyone

You will meet the same three words in the Microsoft Entra admin center, the Azure portal and every log: app registration, service principal and managed identity. They are connected, but they are not the same thing.

| Term | What it is | Where you see it | Who manages the credential |
|---|---|---|---|
| Application (app registration) | The *global* template of an app. It "describes how tokens are issued, the resources the application needs to access, and the actions that the application can take" [1] | **Entra ID > App registrations** in the home tenant | The app owner (secret, certificate or federated credential) |
| Service principal (enterprise application) | The *local* instance of an app in one tenant. It "defines what the app can actually do in a specific tenant, who can access the app, and what resources the app can access" [1] | **Entra ID > Enterprise apps** in every tenant that uses the app | Usually inherited from the app; can also have its own credentials |
| Managed identity | "A special type of service principal that eliminates the need for developers to manage credentials" [1] | Azure resource **Identity** page; also listed under Enterprise apps | Azure; "Credentials aren't even accessible to you" [3] |

Microsoft's object model page names three kinds of service principal: **Application** (the local copy of an app object), **Managed identity** (no app object behind it, can be granted access "but can't be updated or modified directly") and **Legacy** (old apps created before app registrations existed, only usable in the tenant where they were created) [2].

### Why the split between app and service principal matters

The video uses a good image: the app registration is the design of an empty form, the service principal is the filled-in folder in your company's cabinet. A vendor builds a meeting app once. Every customer tenant that consents gets its own service principal. Your decisions about that app only apply in your tenant [2].

Two practical consequences:

1. **Permissions live on the service principal.** Admin consent, Azure RBAC roles and group membership all attach to the service principal. To answer "what can this app do here?", look at the enterprise application.
2. **Object IDs differ.** The app registration and the service principal have different object IDs. Conditional Access needs the service principal's object ID, which you copy from **Entra ID > Enterprise apps > (app) > Overview**. Microsoft warns that "the Object ID in Microsoft Entra App registrations can't be used" [8].

### System-assigned vs user-assigned managed identities

Managed identities come in two types [3]:

| Property | System-assigned | User-assigned |
|---|---|---|
| Creation | Enabled on one Azure resource (VM, App Service, Function, Logic App) | Created as a standalone Azure resource |
| Life cycle | Deleted automatically with the resource | Independent; "Must be explicitly deleted" |
| Sharing | One resource only | Can be assigned to several resources |
| Typical use | A single app on a single resource | Several resources need the same access; resources are recycled often; access must exist before the resource |

Microsoft calls user-assigned managed identities "the recommended managed identity type for Microsoft services" [3]. The trade-off: they outlive their resources, so someone must delete them when the workload is retired.

## How a workload signs in: authentication vs authorization

The video traces a Logic App that needs a password stored in Azure Key Vault every morning. The secretless flow works like this:

1. The Logic App asks Microsoft Entra ID for an access token. It sends no password. Azure proves the managed identity in the background.
2. Entra ID checks the identity: is this really the managed identity bound to this Logic App?
3. Entra ID issues a short-lived access token for Key Vault.
4. Key Vault checks its own access rules: may this identity read this secret? Yes returns the secret, no returns an error.

Two checks, two questions. **Authentication** answers "who is this?". **Authorization** answers "what may it do?". A workload can prove its identity perfectly and still be denied. That is not a bug, it is the security boundary.

The video calls out the most common beginner mistake: you enable a managed identity, see that Azure created it, and expect the app to work. It doesn't, because the identity has no access yet. Microsoft's own three steps make the order clear: create the managed identity, "authorize the managed identity to have access to the 'target' service", then use it from code with the Azure.Identity library or MSAL [3].

### The caching catch the video leaves out

The video says the token expires after a short time. That is true for the token the workload sees, but there is a caveat for permission changes. Microsoft's best practice page explains that groups and roles are claims in the token, and "the back-end services for managed identities maintain a cache per resource URI for around 24 hours". So "it can take several hours for changes to a managed identity's group or role membership to take effect", and "it isn't possible to force a managed identity's token to be refreshed before its expiry" [11].

In practice, removing a role is not an instant kill switch: if you suspect abuse, also stop the resource that holds the identity. And a new role may not work right away, so do not keep adding broader roles because "it still fails after five minutes".

### Graph permissions for managed identities

Managed identities can call Microsoft Graph, not only Azure resources [6]. Graph application permissions are app roles on the Microsoft Graph service principal. You assign them to the managed identity's service principal with Microsoft Graph PowerShell or the Azure CLI; Microsoft documents both paths [13]. The rules for choosing the smallest Graph permission are in [unit 12, Graph permissions](https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/), and consent flows are in [unit 11, OAuth 2.0 and consent](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/).

## Choose the right pattern: a decision path

You do not need an architecture project. Start with one question: where does the workload run?

| Situation | Use | Why |
|---|---|---|
| Runs in Azure (VM, App Service, Functions, Logic Apps, AKS) and does not sign in users, is not a web API and is single-tenant | Managed identity | Microsoft recommends a managed identity if the service runs in Azure, doesn't sign in users, doesn't act as a resource and doesn't operate in multiple tenants [6] |
| Runs outside Azure on a platform that issues its own tokens (GitHub Actions, Kubernetes, Google Cloud, AWS, SPIFFE, Azure Pipelines) | Workload identity federation on a user-assigned managed identity or an app registration | The external token is exchanged for an Entra token; no secret is stored [4] |
| Needs an app registration (signs in users, multitenant, exposes an API) and runs in Azure | App registration with a managed identity as federated credential | Microsoft calls this "the recommended way to be credential-free" whenever an Entra app is required [3] |
| None of the above works | App registration with a certificate from a trusted CA, stored in Key Vault | Better than a secret; self-signed is still better than a password [6] |
| Legacy app that only supports a client secret | Client secret with a short lifetime, as a documented exception | Plan to replace it |

### Workload identity federation in plain words

The video explains federation with GitHub: GitHub can prove which workflow is running, from which repository and under which conditions. Entra trusts that proof for a defined setup and issues a short-lived token. No long-lived Entra secret waits in GitHub to be copied.

Technically, you add a **federated identity credential** to a user-assigned managed identity or an app registration. It names the external identity provider (issuer), the external workload (subject) and the audience. When the workload presents a token, the Microsoft identity platform validates it against the issuer's OpenID Connect endpoint and the configured values, then issues an access token [4]. Rules you need to know [4][5]:

- `issuer`, `subject` and `audience` "must case-sensitively match" the values in the external token.
- "A maximum of 20 federated identity credentials can be added to an application or user-assigned managed identity."
- "Wildcard characters aren't supported in any federated identity credential property value." Each branch, environment or tag that deploys needs its own subject.
- A wrong subject is saved without error and only fails at token exchange. New credentials also need time to replicate; an early token request can fail with `AADSTS70021: No matching federated identity record found for presented assertion.` Add retry logic.
- Entra ID issued tokens cannot be used as the external token for federation.

Microsoft also adds a security warning that matters for admins: "only configure federated credentials from platforms you trust. An app is only as secure as the identity platform it has configured as a credential" [6]. If anyone can push to the branch named in the subject, anyone can deploy with that identity. Protect the branch or use a GitHub environment with required reviewers.

## Credentials: from secrets to nothing to steal

An attacker does not try to trick an app into approving a prompt. They look for what the app signs in with: a client secret in a config file, a certificate on a build agent or a stolen token. The video's example is common: a secret pasted into a config file and a pipeline ends up in a repository months later, and anyone holding it signs in as the app.

Microsoft's credential guidance for app registrations, in order [6]:

1. "Use a managed identity as a credential whenever possible."
2. If the service runs on another platform with automated credential management, use that platform's identity as a federated credential.
3. Otherwise use certificate credentials, stored in a key vault and preferably issued by a trusted CA. "Don't use password credentials, also known as *secrets*."
4. Review credentials for use and expiry, roll them over often and "don't share credentials across applications". Public client apps should have no credentials at all.

### Enforce it with app management policies

Guidance is not enforcement. App management policies let you block weak credentials tenant-wide. You find them under **Entra ID > Enterprise apps > Application policies** in the Microsoft Entra admin center, or in Microsoft Graph as `defaultAppManagementPolicy` [7]. Restrictions available as of December 2026 include [7]:

| Restriction | Admin center name | What it prevents |
|---|---|---|
| passwordAddition plus symmetricKeyAddition | Block password addition | New client secrets on apps and service principals |
| passwordLifetime plus symmetricKeyLifetime | Restrict max password lifetime | Long-lived secrets |
| asymmetricKeyLifetime | Restrict max certificate lifetime | Long-lived certificates |
| customPasswordAddition | Block custom passwords | User-chosen app passwords |
| credentialAddition | Block service principal credentials | Credentials added on the service principal instead of the app |
| foreignServicePrincipalCredentialAddition | Block foreign service principal credentials | Attacker persistence through credentials on service principals of apps from other tenants |
| audiences | Block multitenant / consumer account applications | Unsanctioned multitenant or consumer apps |
| trustedCertificateAuthority | (Graph only) | Certificates from untrusted issuers |

Configuring them needs Security Administrator plus Cloud Application Administrator or Application Administrator, or Global Administrator [7]. The Workload ID FAQ lists application management policies as a free capability [10]. Roll out in two steps: first apply to new apps only (or with a date cutoff), then fix existing apps before you widen the scope, so you do not break running pipelines.

## Least privilege for workloads

A workload should get only what its task needs. The video gives three rules:

- A reporting app that needs one SharePoint folder does not get access to every site.
- A workload that needs one Key Vault secret does not get rights to read all secrets.
- A pipeline that deploys into one resource group does not get Owner on the whole subscription.

Broad access turns a stolen identity into a much bigger incident. Microsoft adds: request the least permissive permission, remove permissions the app no longer needs and prefer delegated over app-only access where possible [6].

### Ownership

Each workload identity needs a named owner. Microsoft recommends keeping app owners "to a minimal set of people" and reviewing the owners list "once every few months" [6]. Owners "can manage all aspects of a registered application" [6], including adding credentials, so check app ownership during offboarding.

## Conditional Access for workload identities

Conditional Access is no longer only for users. Microsoft extended it to "service principals owned by the organization" [8]. What it can do [8]:

- Block service principals "from outside of known public IP ranges".
- Block based on risk detected by ID Protection (the **Service principal risk** condition).
- Work with authentication contexts.

How to create a location-based policy [8]:

1. Sign in to the Microsoft Entra admin center as at least Conditional Access Administrator.
2. Browse to **Entra ID > Conditional Access > Policies** and select **New policy**.
3. Under **Assignments**, select **Users or workload identities**, then **What does this policy apply to? > Workload identities**, and select the service principals.
4. Under **Target resources**, include **All resources**. The policy applies only when a service principal requests a token.
5. Under **Conditions > Locations**, include **Any location** and exclude the named locations you allow.
6. Under **Grant**, **Block access** is the only option.
7. Start in **Report-only** and check the result under **Entra ID > Monitoring & health > Sign-in logs > Service principal sign-ins**, tab **Conditional Access**.

Limits you must know (as of December 2026) [8]:

| Limit | Consequence |
|---|---|
| Only single-tenant service principals registered in your tenant | Microsoft apps, third-party SaaS and multitenant apps are not covered |
| Managed identities aren't covered | Use access reviews and RBAC hygiene instead |
| Group assignment doesn't work | A service principal in a group that is targeted by a policy is not enforced; assign it directly as a workload identity |
| Block is the only grant control | No MFA, no "require compliant device" for workloads |
| Workload ID Premium needed to create or modify | Without licenses, existing policies keep working but cannot be changed |

## Detect compromised workloads with ID Protection

ID Protection watches service principals as well as users. It "detects risk on single tenant, non-Microsoft SaaS, and multitenant apps. Managed Identities aren't currently in scope" [9]. All workload detections are offline (calculated after the fact). They include [9]:

| Detection | What it means |
|---|---|
| Leaked credentials | Valid credentials of the app found on GitHub, paste sites, the dark web or in a breach |
| Suspicious sign-ins | Unfamiliar IP, ASN, target resource, user agent, country or credential type compared with a learned baseline (2 to 60 days to learn) |
| Anomalous service principal activity | Unusual administrative changes to the directory by a service principal |
| Suspicious API traffic | Abnormal Graph traffic or directory enumeration, possible reconnaissance or exfiltration |

Where to look: **ID Protection > Risky workload identities**, as at least Security Reader, or the Graph collections `riskyServicePrincipals` and `servicePrincipalRiskDetections` [9]. Without Workload ID Premium you "still receive all detections with limited reporting details"; full details and risk-based Conditional Access need the Premium license [9].

When a workload is compromised, Microsoft's remediation steps are [9]:

1. Inventory all credentials on the service principal and the application object.
2. Add a new credential; Microsoft recommends x509 certificates.
3. Remove the compromised credentials, or all existing credentials if the account is at risk.
4. Rotate any Key Vault secrets the service principal can access.

You can also disable the service principal to stop further sign-ins, and confirm or dismiss the risk in the report [9]. The user side of ID Protection, with sign-in risk, user risk and self-remediation, is the topic of the [next unit](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/).

## Licensing: free vs Workload ID Premium (as of December 2026)

Microsoft Entra Workload ID comes in two editions. The free edition comes with commercial online services such as Azure and Power Platform. Workload ID Premium is "a standalone stock-keeping unit (SKU), $3 per workload identity per month, and not part of another SKU" [10]. The Microsoft Entra pricing page lists the same price, paid yearly, as of December 2026 [14]. It "isn't included in other premium product plans" [10], so Microsoft 365 E5 or Entra ID P2 do not unlock it.

| Capability | Free | Workload ID Premium |
|---|---|---|
| Create and manage workload identities, sign-in logs and audit trail | Yes | Yes |
| Managed identities | Yes | Yes |
| Workload identity federation | Yes | Yes |
| Application management policies | Yes | Yes |
| Access reviews for service principals in privileged roles | No | Yes |
| App health recommendations (unused or inactive workload identities) | No | Yes |
| Conditional Access for workload identities | No | Yes |
| ID Protection for workload identities (full details, risk policies) | Detections with limited details | Yes |

Source: Workload ID FAQ [10] and ID Protection workload page [9]. Managed identities have "no licensing requirements" and "can be used at no extra cost" [3][12].

No individual license assignment is needed: "One license in the tenant unlocks all features for all workload identities", but only workload identities eligible for premium features require licensing, and there is no dashboard to track use [10]. Buy for the number of service principals you protect with premium features. A 90-day trial is available (30 days in the Modern channel) [10].

## Worked example: moving a GitHub deployment off a client secret

**Situation.** A 1,200-user company deploys its intranet API to Azure App Service from GitHub Actions. Two years ago a developer created an app registration "intranet-deploy" with a client secret valid for 24 months and the Contributor role on the whole subscription. The secret sits in GitHub repository secrets. The same secret was copied into a second repository for a test environment. The developer has left.

**Step 1: Own it and shrink it.** The app has no owners; the platform team lead becomes owner. Azure RBAC shows Contributor on the subscription, but the deployment only touches one resource group, so the role becomes Website Contributor on that resource group.

**Step 2: Add federation.** On the app registration, under **Certificates & secrets > Federated credentials**, the admin adds a GitHub Actions credential for the organization, repository and the `production` environment. A second credential covers the test repository's environment. The GitHub workflows switch to the Azure login action with OpenID Connect and the client ID, tenant ID and subscription ID only, no secret [4].

**Step 3: Protect the trust.** The `production` environment in GitHub gets required reviewers, so only an approved run can obtain the token. Without this, anyone who can run the workflow could deploy [6].

**Step 4: Remove the secret and block new ones.** After two successful deployments, the client secret is deleted from the app and from both repositories. The tenant enables **Block password addition** for new apps in **Application policies** [7].

**Step 5: Monitor.** The team checks **Service principal sign-ins** weekly for the first month. With a few Workload ID Premium licenses it adds a policy that blocks the service principal at high service principal risk [8][9]. An IP-range policy was tested in report-only mode and dropped, because the hosted runner ranges change often.

**Result.** No stored secret, one scoped role, a named owner and a sign-in pattern the team understands. The leaked-secret risk the video describes no longer exists for this pipeline.

## A 30-day cleanup plan for existing workload identities

The video ends with five questions to ask before any workload goes live: Who owns it? What can it access? How does it sign in? Where will someone check the logs? When is its access removed? Use them on what already exists, too.

| Week | Focus | Actions |
|---|---|---|
| 1 | Inventory | Export enterprise apps, app registrations and managed identities; record owner, credential type, expiry and permissions; find last use in the **Service principal sign-ins** and **Managed identity sign-ins** log tabs |
| 2 | Owners and dead weight | Assign owners; disable identities with no sign-ins in 90 days and no known purpose; delete orphaned user-assigned managed identities |
| 3 | Credentials | Move Azure workloads to managed identities, pipelines to federation, the rest to certificates [6]; enable app management policies for new apps [7] |
| 4 | Permissions and monitoring | Remove unused Graph permissions and broad Azure roles; review service principals in privileged roles [1][10]; check risky workload identities weekly [9] |

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Using a user account as a service account | MFA and password policies break the job, or get excluded; no clear audit trail | Use a workload identity with its own permissions |
| Granting Owner or Contributor on the subscription "to make it work" | A stolen identity can change everything | Scope to the resource or resource group with the smallest role |
| Assuming a role removal on a managed identity takes effect at once | Access continues for hours due to token caching [11] | Stop the resource during incidents; document the delay |
| Targeting a group of service principals in Conditional Access | The policy is not enforced [8] | Assign service principals directly |

## FAQ

### What is a workload identity in Microsoft Entra ID?

An identity that software uses to authenticate and access resources: an application, a service principal or a managed identity [1]. It is the non-human counterpart to a user account.

### What is the difference between a service principal and a managed identity?

A managed identity is a special type of service principal. With a normal service principal you manage the credential (secret, certificate or federation). With a managed identity Azure manages it and you never see it [1][3]. Managed identity service principals also can't be modified directly [2].

### Should I use a system-assigned or a user-assigned managed identity?

System-assigned for one workload on one resource, deleted with the resource. User-assigned when several resources share access, when resources are rebuilt often, or when access must exist before the resource. Microsoft calls user-assigned the recommended type for Microsoft services [3].

### How do I use GitHub Actions with Azure without a client secret?

Use workload identity federation. Add a federated credential for your GitHub organization, repository and branch or environment to a user-assigned managed identity or an app registration, and use OpenID Connect in the workflow [4][5].

### Can Conditional Access require MFA for a service principal?

No. Workload identities can't do MFA, and **Block access** is the only grant control. You can block by location or by service principal risk, for single-tenant service principals, with Workload ID Premium [8].

### Is Workload ID Premium included in Microsoft 365 E5 or Entra ID P2?

No. Microsoft states that it is a standalone product and "isn't included in other premium product plans" [10]. Managed identities and federation are free [10][12].

## Conclusion and next steps

Workload identities are where many tenants keep their oldest secrets and broadest permissions. The fix is an order of work: know what exists, name owners, remove stored secrets, shrink permissions and watch sign-ins. Conditional Access and ID Protection add a layer for your own single-tenant apps, but they don't replace the basics and don't see managed identities.

Next steps: run the video's five questions against your ten most privileged service principals, move one secret-based pipeline to federation, and turn on **Block password addition** for new apps. Then continue with [unit 14, Microsoft Entra ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/), on how risk signals become access decisions for users. Later, [unit 16, Privileged Identity Management](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/), and [unit 17, identity governance](https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/), cover reviews of privileged access.

All units are on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/). Related m365.fm topics: [Microsoft Entra Workload ID](https://www.m365.fm/entity/entra-workload-id/), [service principal](https://www.m365.fm/entity/service-principal/), [managed identity](https://www.m365.fm/entity/managed-identity/), [workload identity federation](https://www.m365.fm/entity/workload-identity-federation/), [non-human identity](https://www.m365.fm/entity/non-human-identity/) and [Azure Key Vault](https://www.m365.fm/entity/azure-key-vault/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. What are workload identities? (last updated May 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview (S)
2. Application and service principal objects in Microsoft Entra ID (last updated October 1, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/app-objects-and-service-principals (S)
3. What is managed identities for Azure resources? (last updated August 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview (S)
4. Workload identity federation concepts (last updated April 9, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation (S)
5. Important considerations and restrictions for federated identity credentials (last updated February 28, 2024; includes the federated credential configuration considerations). Microsoft Learn. https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation-considerations (S)
6. Security best practices for application properties in Microsoft Entra ID (last updated October 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/security-best-practices-for-app-registration (S)
7. Configure restrictions on how applications can be configured (app management policies; last updated December 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-app-management-policies (S)
8. Conditional Access for workload identities (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity (S)
9. Securing workload identities with Microsoft Entra ID Protection (last updated August 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/concept-workload-identity-risk (S)
10. Frequently asked questions about Microsoft Entra Workload ID (last updated March 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-faqs (S)
11. Managed identity best practice recommendations (last updated March 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations (S)
12. Microsoft Entra licensing (last updated October 7, 2026; managed identities section). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/licensing (S)
13. Assign a managed identity to an application role using PowerShell (last updated September 9, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/assign-app-role-managed-identity-powershell (S)
14. Microsoft Entra plans and pricing (opened December 8, 2026; Microsoft Entra Workload ID from $3.00 per workload identity per month, paid yearly). Microsoft. https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): developer.microsoft.com "Simplify identity management for your apps and services" (Workload ID), Microsoft Learn training unit "Implement security for workload identities", Microsoft Tech Community blog posts on managing and securing identities for apps and services.

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 13 "Workload identities". Video: 0KS6c2W6914 "Microsoft Entra Workload Identities Explained" (16:45). No English summary in `data/video_seo/en.json.gz`; German transcript read in full. Video content matches the documentation; points added or qualified in the text: managed identity token caching of about 24 hours (video says tokens expire "after a short time"), Conditional Access and ID Protection scope (no managed identities, CA only single-tenant, Premium license), user-assigned recommended by Microsoft. The video's Key Vault example "access to this one secret, not the whole vault" is kept as a least-privilege principle without claiming a specific Key Vault scope mechanism.
- Boundaries: OAuth consent (unit 11) and Graph permission selection (unit 12) only linked. User risk and sign-in risk are in unit 14. PIM and access reviews in units 16 and 17.
- Our recommendation, not from a source: decision path table layout, 30-day cleanup plan, worked example (illustrative), common mistakes table, advice on GitHub environment reviewers (based on the trust warning in [6]), advice not to enforce IP-range CA for GitHub-hosted runners.
- Volatile: Workload ID Premium price ($3 per identity per month, FAQ dated March 2025, pricing page checked December 8, 2026), Conditional Access scope, app management policy names in the admin center, Agent ID. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of 0KS6c2W6914 and 13 Microsoft Learn sources. All sources were read today from the MicrosoftDocs/entra-docs GitHub source files (main branch), which back the cited learn.microsoft.com pages; dates are the `ms.date` values in those files.
- Competitive analysis: one web search on December 8, 2026.
- Internal links: course page (3x), unit 11, unit 12 (previous), unit 14 (next), units 16 and 17 (slugs from `artikel-slugs.txt`; neighbouring articles are written in parallel); entities entra-workload-id, service-principal, managed-identity, workload-identity-federation, non-human-identity, azure-key-vault, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,592.
- Open (resolved in Round A): Workload ID Premium price not rechecked on the microsoft.com pricing page (only FAQ [10]).

### Round A: fact check 2026-12-08

- Workload ID Premium price rechecked on the Microsoft Entra plans and pricing page (microsoft.com): Workload ID "now starting from $3.00" per workload identity per month, paid yearly. Added as source [14] and cited in the takeaways and licensing section; FAQ [10] matches.
- Verified against MicrosoftDocs/entra-docs source files: managed identity token cache "around 24 hours" [11]; CA for workload identities scope, group and license limits [8]; federated credential limits (20 per app or user-assigned identity, no wildcards, case-sensitive match, AADSTS70021) [4][5]; app management policy names, roles and admin path [7]; free vs Premium table, one license per tenant, no tracking dashboard [10]; ID Protection workload scope [9]; user-assigned recommended [3].
- Fixed: worked example steps renumbered (Step 2 was missing). Trial note now says 90 days, 30 days in the Modern channel [10].
- Trimmed two sentences (video recap in the opening and Conditional Access sections) to stay under 4,600 words.
- Open: none. Recheck price and CA scope quarterly.
- Word count (`wc -w`, H1 to end of conclusion): 4,577.

### Round B: critic/SEO/expert 2026-12-08

- Search intent ("what are workload identities and how do I secure them") answered in the short answer before the first H2; keyword in H1, intro and several H2s; FAQ 6 questions; course page linked 2x; prev (unit 12) and next (unit 14) links correct.
- Expert fix: the short answer implied ID Protection only covers single-tenant service principals. Now: Conditional Access blocks only your own single-tenant service principals; ID Protection risk policies and full details need Workload ID Premium (ID Protection also sees multitenant and SaaS apps [9]).
- Added: last-use check via the **Service principal sign-ins** and **Managed identity sign-ins** log tabs in the 30-day plan. Removed a sentence that repeated the first row of the CA limits table.
- Meta title and description character counts corrected (57 and 148).
- Licensing wording checked against units 14 and 15: no conflict (Workload ID Premium is a standalone SKU).
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,589.
