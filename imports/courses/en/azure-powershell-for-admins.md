# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure PowerShell for Admins: Az Module, Sign-in, Daily Tasks (60 characters) |
| Meta description | Azure PowerShell for admins: install the Az module on PowerShell 7.6, sign in with MFA or managed identity, switch contexts and automate daily Azure tasks. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-powershell-for-admins/` |
| Main keyword | Azure PowerShell for admins |
| Search intent | Practical how-to: "How do I set up and use the Az PowerShell module to manage Azure day to day, and what changed recently (MFA, versions, tokens)?" Audience: Azure and Windows administrators who know the portal and want repeatable, scriptable work |
| Secondary keywords | Az PowerShell module, install Az module, Connect-AzAccount, Azure PowerShell MFA, Connect-AzAccount -Identity, Set-AzContext, Azure PowerShell context, Search-AzGraph, AzureRM retirement, PowerShell objects vs text |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,945 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure PowerShell Az module for admins guide install Connect-AzAccount". Page one is almost only Microsoft: Learn pages "Install Azure PowerShell on Windows/Linux", "Get started with Azure PowerShell" (several version and locale copies, some very old such as azps-0.10.0), the Learn training unit "Install the Azure PowerShell module", the 2018 Azure blog post introducing Az, and a vendor product page that uses the module for its own setup.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Install Azure PowerShell on Windows" | authoritative install steps, execution policy, AzureRM check | no guidance on which PowerShell version is still supported, nothing on daily use |
| Learn "Get started with Azure PowerShell" | sign-in, Cloud Shell, command discovery, MFA note | short; no multi-subscription patterns, no automation identities, no reporting examples |
| Learn training module | structured basics | older; does not cover MFA enforcement or the token change |
| Old version copies and the 2018 blog | rank well | outdated (AzureRM era, old versions) and confusing for new admins |

**Gaps this article fills:** One page that connects the "objects, not text" idea from the videos with the Az module as Azure admins use it in December 2026: which PowerShell to run now that 7.4 and 7.5 are out of support, the mandatory MFA rules for Azure PowerShell, managed identity sign-in for automation, contexts across many subscriptions, Resource Graph for fast inventory, the `Get-AzAccessToken` breaking change, a worked automation example and common mistakes. Bicep and Terraform are the next units and are not covered here.

---

# Azure PowerShell for Admins: Az Module Setup, Secure Sign-in and Daily Tasks

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure PowerShell is the Az module set running on PowerShell 7 (or Windows PowerShell 5.1). You install it with `Install-Module -Name Az`, sign in with `Connect-AzAccount`, pick a subscription with `Set-AzContext`, and then work with cmdlets that return objects you can filter, sort and export [1][2][5]. Since October 2025, user sign-ins that create, update or delete through Azure PowerShell need MFA; automation should use managed identities or service principals, which are not affected [6]. As of December 2026, PowerShell 7.6 is the supported LTS release [9].

> **Key takeaways**
> - PowerShell passes objects with properties, not text. That is why one pipeline can find, filter and export Azure resources without parsing [2].
> - Run Az on PowerShell 7.6 LTS. PowerShell 7.4 and 7.5 reached end of support on November 10, 2026 [9]. Windows PowerShell 5.1 still works through the MSI installer [1].
> - `Connect-AzAccount` uses Web Account Manager on Windows and a browser elsewhere. Cloud Shell signs you in automatically [2].
> - Mandatory MFA phase 2 covers Azure PowerShell for create, update and delete operations. Workload identities are not affected; user accounts used as service accounts are [6].
> - A context is account plus subscription plus token cache. Contexts are saved between sessions by default; use `-Scope Process` on shared machines [5].
> - Since Az 14.0.0, `Get-AzAccessToken` returns the token as a `SecureString` [7]. Old scripts that paste `.Token` into a header break.
> - AzureRM has been deprecated since February 29, 2024 and is "no longer maintained or supported" [8].

> **About this unit:** This is unit 4 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 3 explained [Azure Policy vs RBAC and landing zones](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/). This unit gives you the shell. Unit 5 then moves from commands to declarations with [Bicep and ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/).

## Why objects beat text for Azure work

The two videos in this unit, "PowerShell Simply Explained" and "PowerShell vs CMD: Why Objects Change Everything", teach PowerShell itself: the verb-noun pattern, the discovery cmdlets and the pipeline. The second video's core point is that traditional command lines return text you must cut apart, while PowerShell returns objects "with properties and methods" that you can filter, sort or export in one line. Its examples are Windows ones (processes, services, locked accounts). This article applies the same ideas to Azure.

Azure PowerShell follows the same rules. "Azure PowerShell cmdlets follow the standard PowerShell naming convention of `Verb-Noun`" and "Nouns in Azure PowerShell start with the prefix `Az`" [2]. So `Get-AzVM`, `New-AzResourceGroup` and `Remove-AzStorageAccount` read like their Windows cousins.

Here is the difference in practice. You want every VM in a subscription that is not running, with its resource group, as a CSV for the change meeting:

```powershell
Get-AzVM -Status |
  Where-Object PowerState -ne 'VM running' |
  Select-Object Name, ResourceGroupName, Location, PowerState |
  Export-Csv .\vms-not-running.csv -NoTypeInformation
```

No column positions, no regex. Each VM is an object; `Where-Object` reads a property; `Select-Object` picks the properties you want; `Export-Csv` writes them. When you are not sure which properties exist, pipe one object to `Get-Member`, as the video recommends.

**One correction to the video for Azure admins:** the video suggests collecting stopped services from 50 servers with one command. On PowerShell 7 the `-ComputerName` parameter was removed from the `*-Service` cmdlets "to encourage the consistent use of PSRP" [10]. Use `Invoke-Command` against the servers (or Azure Run Command and Azure Arc for cloud and hybrid machines, covered in later units) instead of `Get-Service -ComputerName`.

## Choose where you run Azure PowerShell

You have three options. As of December 2026:

| Option | When to use | Notes |
|---|---|---|
| PowerShell 7.6 (LTS) on Windows, macOS or Linux | Default for admin workstations and build agents | Current LTS, supported until November 14, 2028; runs on .NET 10 [9] |
| Windows PowerShell 5.1 | Legacy hosts and scripts that need Windows-only modules | Az can be installed with the MSI, which "can only be used to install the Az PowerShell module for use with Windows PowerShell 5.1"; needs .NET Framework 4.7.2 or later [1] |
| Azure Cloud Shell | Quick tasks, no local install, already signed in | "Cloud Shell runs PowerShell on a Linux container, so Windows-specific features aren't available" [2] |

**Watch the support dates.** Microsoft's lifecycle table shows PowerShell 7.4 (LTS) and 7.5 both ended support on November 10, 2026. 7.6 LTS was released on March 18, 2026 [9]. If your jump hosts or pipeline images still run 7.4, update them.

## Install and update the Az module

Steps from Microsoft's Windows install guide, which was updated on December 1, 2026 [1]:

1. **Check for AzureRM.** `Get-Module -Name AzureRM -ListAvailable`. If it is there, read Microsoft's coexistence guidance before installing Az [1]. AzureRM "has been officially deprecated as of February 29, 2024" and, although it "may still function, it's no longer maintained or supported" [8]. Plan to remove it.
2. **Set the execution policy** for your user if needed:
   ```powershell
   Get-ExecutionPolicy -List
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. **Install Az** from the PowerShell Gallery:
   ```powershell
   Install-Module -Name Az -Repository PSGallery -Force
   ```
4. **Update regularly** with `Update-Module -Name Az -Force`. Microsoft notes that this "doesn't remove old versions of the Az PowerShell module from your system" [1]. Remove old versions on purpose, or you will one day debug a script that loaded the wrong one.

`Az` is a roll-up of service modules. Microsoft's start guide maps resource types to modules, for example Az.Resources for resource groups, Az.Compute for VMs, Az.Storage for storage accounts, Az.KeyVault, Az.Websites and Az.Sql [2]. On a build agent you can install only the modules a pipeline needs, plus Az.Accounts, which handles sign-in. Az.ResourceGraph, which this unit uses for inventory, is included in the current roll-up; on such a lean agent you install it separately [11].

**Version note (as of December 2026):** the Azure PowerShell documentation was at version 17.1.0 when we checked [1][2]. Microsoft recommends Azure PowerShell 14.3 or later for compatibility with mandatory MFA [6].

## Sign in the right way

### Interactive sign-in for people

```powershell
Connect-AzAccount
```

"Azure PowerShell defaults to Web Account Manager (WAM) for authentication on Windows systems, while other platforms use browser-based login." If you have access to several subscriptions, "you're prompted to select one upon login" [2]. For sovereign clouds you add `-Environment`, for example `AzureChinaCloud` [2]. In Cloud Shell you skip this step [2]. On a server without a browser, for example over SSH, `Connect-AzAccount -UseDeviceAuthentication` forces the device code flow: you open microsoft.com/devicelogin on another device and enter the code shown [15].

### Mandatory MFA (as of December 2026)

Microsoft enforces MFA for Azure in two phases [6]:

| Phase | Since | Covers |
|---|---|---|
| Phase 1 | October 2024 | Azure portal, Microsoft Entra admin center, Intune admin center, for any create, read, update or delete operation |
| Phase 2 | Gradual from October 1, 2025 | Azure CLI, **Azure PowerShell**, Azure mobile app, IaC tools and REST API endpoints, for create, update and delete. "Read operations won't require MFA." |

What this means for scripts [6]:

- "Workload identities, such as managed identities and service principals, aren't impacted by either phase."
- "If user identities are used to sign in as a service account to run automation ... those user identities need to sign in with MFA once enforcement begins."
- Tenants could postpone phase 2 until July 1, 2026. That window has closed. After enforcement, only a Global Administrator can ask Microsoft support to lift it temporarily.

Microsoft's PowerShell pages describe the same change in their own words: "Starting in September 2025, Azure PowerShell will require multifactor authentication (MFA) when signing in with a Microsoft Entra ID user identity" [3]. The dates differ slightly between pages; plan as if enforcement is already active in your tenant, because by December 2026 it is.

If you still have a scheduled task that runs `Connect-AzAccount -Credential` with a user name and password, it is either already broken or about to be. Move it to one of the options below.

### Sign-in for automation

Microsoft calls managed identity "the best practice for writing secure automation scripts" because it "minimizes the risk of credential leaks" [4].

| Where the script runs | Identity | Command [4] |
|---|---|---|
| Azure VM, Automation account, Function, container with a system-assigned identity | Managed identity | `Connect-AzAccount -Identity` |
| Same, with a user-assigned identity | Managed identity | `Connect-AzAccount -Identity -AccountId <clientId or resourceId>` |
| On-premises server or external CI system | Service principal with certificate | `Connect-AzAccount -ServicePrincipal -ApplicationId $appId -Tenant $tenantId -CertificateThumbprint <thumbprint>` |
| Same, if certificates are impossible | Service principal with secret | `Connect-AzAccount -ServicePrincipal -Credential $pscredential -Tenant $tenantId` |

Two warnings from Microsoft on secrets [4]: the service principal secret "is stored in the `AzureRmContext.json` file in your user profile", so protect that directory, and "use appropriate password storage practices when automating service principal connections". Our recommendation: prefer managed identity, then certificate, then secret, and give each identity only the roles it needs (unit 2).

## Contexts: never run a script in the wrong subscription

"Azure contexts are PowerShell objects representing your active subscription to run commands against and the authentication information needed to connect to an Azure cloud" [5]. A context holds the account, the subscription (and its tenant) and a reference to a token cache [5].

The commands you need every day:

```powershell
Get-AzContext                                   # where am I?
Get-AzSubscription                              # what can I see?
Set-AzContext -Subscription 'sub-prod-app01'    # switch
```

Rules that prevent the classic "I deleted it in production" incident:

1. **Know that contexts persist.** "By default, Azure contexts are saved for use between PowerShell sessions" [5]. Your new window may still point at yesterday's subscription.
2. **Use process scope on shared machines.** `Connect-AzAccount -Scope Process` creates a context that is "valid for the current session only" [5]. Note that `Disable-AzContextAutosave` does not clear stored tokens; `Clear-AzContext` removes stored context information [5].
3. **Pass the context explicitly in scripts.** Cmdlets with an `-AzContext` parameter "can be run against a given context" without switching the whole session [5]:
   ```powershell
   $prod = Get-AzContext -Name 'prod'
   Get-AzVM -AzContext $prod
   ```
4. **Know where tokens live.** Context information and tokens are stored in `$env:USERPROFILE\.Azure` on Windows and `$HOME/.Azure` elsewhere [5]. Treat that folder like a password store.

To loop through all subscriptions you can see:

```powershell
foreach ($sub in Get-AzSubscription) {
  Set-AzContext -Subscription $sub.Id | Out-Null
  Get-AzResourceGroup |
    Select-Object @{n='Subscription';e={$sub.Name}}, ResourceGroupName, Location
}
```

This works, but it is slow at scale. For read-only inventory, Resource Graph (below) is faster.

## Find the right cmdlet without memorizing anything

The videos call `Get-Help`, `Get-Command` and `Get-Member` the three learning tools. They work the same in Azure:

| Need | Command |
|---|---|
| All VM read cmdlets | `Get-Command -Verb Get -Noun AzVM* -Module Az.Compute` [2] |
| All cmdlets in a module | `Get-Command -Module Az.Network` |
| Examples for a cmdlet | `Get-Help New-AzResourceGroup -Examples` |
| Properties of what came back | `Get-AzVM -Name vm01 -ResourceGroupName rg01 \| Get-Member` |

Tip: Azure objects are nested. A VM object's disks sit under `StorageProfile`, network interfaces under `NetworkProfile`. `Get-Member` shows the top level; `Select-Object -ExpandProperty` takes you one level deeper.

## The video's five cmdlet groups, mapped to Azure

The second video recommends starting with five cmdlet groups that cover most daily work: discovery, the file system, the system (processes and services), filtering and formatting, and export. For an Azure admin, each has a direct counterpart:

| Video group (Windows) | Azure counterpart | Example |
|---|---|---|
| Discovery: `Get-Help`, `Get-Command`, `Get-Member` | Same cmdlets, pointed at Az modules | `Get-Command -Module Az.Compute` |
| File system: `Get-ChildItem`, `Copy-Item`, `Get-Content` | Resource containers: resource groups and storage | `Get-AzResourceGroup`, `Get-AzStorageAccount` |
| System: `Get-Process`, `Get-Service`, `Restart-Computer` | Compute and its state | `Get-AzVM -Status`, `Start-AzVM`, `Restart-AzVM` |
| Filter and format: `Where-Object`, `Select-Object`, `Sort-Object`, `Group-Object` | Unchanged | `Get-AzResource \| Group-Object ResourceType` |
| Export: `Export-Csv`, `Out-File`, `ConvertTo-Json` | Unchanged | the pipeline at the top of this article |

The last two rows are the important ones. The filter and export cmdlets do not care whether the objects came from Windows or from Azure. Learn them once, and every Az module becomes a source for reports.

One difference from the Windows examples in the video: Azure calls go over the network to Azure Resource Manager, so they are slower and can be throttled. Filter as early as possible with the cmdlet's own parameters (`-ResourceGroupName`, `-Name`, `-Location`) before you pipe to `Where-Object`.

## Write scripts that others can run

A one-liner in your console is fine. A script that runs every week, or that a colleague runs during an incident, needs more structure. Our checklist for admin scripts:

1. **Parameters instead of hard-coded values.** Put subscription, resource group and dry-run switches in a `param()` block, so nobody edits the script to change targets.
2. **Splatting for long commands.** Microsoft's own Policy quickstart builds a hashtable of parameters and passes it to `New-AzPolicyAssignment` to "improve readability" [13]. Do the same for any cmdlet with more than three parameters.
3. **Stop on errors.** Many Az cmdlets write non-terminating errors. Use `-ErrorAction Stop` with `try`/`catch` around changes, so the script does not continue after a failed step.
4. **Check the context at the top.** Print `(Get-AzContext).Subscription.Name` and stop if it is not the expected one.
5. **Support `-WhatIf` in your own script.** Add `[CmdletBinding(SupportsShouldProcess)]` and wrap changes in `if ($PSCmdlet.ShouldProcess(...))`. Your script then behaves like the built-in cmdlets.
6. **Parallelize carefully.** Since PowerShell 7.0, `ForEach-Object -Parallel` runs script blocks in parallel with a `-ThrottleLimit` [10]. It speeds up per-subscription work, but each parallel runspace needs the Azure context passed in, and Azure throttling still applies. Start with a limit of 5.
7. **Keep scripts in source control.** The same rule as for policies in unit 3: changes go through review, not through a file share.

## Daily admin tasks with the Az module

### Fast inventory across subscriptions with Resource Graph

Azure Resource Graph answers inventory questions across subscriptions in one call. The Az.ResourceGraph module ships with current Az versions; install it on its own only where you use selected modules [11]:

```powershell
Install-Module -Name Az.ResourceGraph -Repository PSGallery -Scope CurrentUser
Search-AzGraph -Query 'Resources | project name, type | limit 5'
```

A practical query: every public IP address you can see, with its address. Public IPs are a common audit question and slow to collect per subscription.

```powershell
Search-AzGraph -UseTenantScope -First 1000 -Query @"
Resources
| where type =~ 'microsoft.network/publicipaddresses'
| project subscriptionId, resourceGroup, name, ipAddress = tostring(properties.ipAddress)
| order by name asc
"@
```

Without `-First`, `Search-AzGraph` returns only 100 rows. Set `-First` (1 to 1,000) and page with `-Skip` or skip tokens for more; `-UseTenantScope` queries every subscription you can see in the tenant [14].

One trap from Microsoft's quickstart: if a query misses a subscription you can access, "`Search-AzGraph` cmdlet defaults to subscriptions in the default context" [11]. Check your context first.

### Policy compliance from the shell

The governance from unit 3 is scriptable. Microsoft's Policy docs show these cmdlets [12][13]:

```powershell
Start-AzPolicyComplianceScan -ResourceGroupName 'rg-app-prod'   # on-demand evaluation
$job = Start-AzPolicyComplianceScan -AsJob                      # whole subscription, in the background
Get-AzPolicyStateSummary -Top 1                                 # worst assignment first
Get-AzPolicyState -Filter "ResourceType eq '/Microsoft.Network/virtualNetworks'"
```

Assignments themselves are created with `New-AzPolicyAssignment` in Az.Resources [13]. For more than a handful, keep them in code (unit 5).

### Change with a safety net

Most Az cmdlets that change or delete resources support the PowerShell common parameters `-WhatIf` and `-Confirm`. Make it a habit:

```powershell
Get-AzResourceGroup -Name 'rg-test-*' |
  Remove-AzResourceGroup -WhatIf
```

Read the output, then run it again without `-WhatIf`. For large changes, run the same pipeline first in a test subscription by passing `-AzContext`.

### Calling REST APIs directly

When a feature has no cmdlet yet, admins call the Azure REST API with a token from `Get-AzAccessToken`. Since Az 14.0.0 (Az.Accounts 5.0.0), "the default output type is changed from `PSAccessToken` to `PSSecureAccessToken`", so `.Token` is now a `SecureString` [7]. Microsoft's migration guide shows how to convert it safely for an authorization header, freeing the memory in a `finally` block [7]. Scripts written before 2025 that build `'Bearer ' + (Get-AzAccessToken).Token` produce an invalid header and must be updated. `Invoke-AzRestMethod` handles the token for you and is often the simpler choice.

## Worked example: a weekly tag report that runs without a person

**Situation.** A mid-size company with 25 subscriptions. Finance needs a weekly list of resources without the `costCenter` tag. Today an admin runs a script on his laptop every Monday with his own account. Since MFA enforcement, the scheduled version fails, and the report depends on one person.

**Design.**

1. **Identity.** An Azure Automation account with a system-assigned managed identity. Workload identities are not affected by mandatory MFA [6]. The identity gets the Reader role at the organization management group from unit 3, so it sees all workload subscriptions and nothing more.
2. **Runtime.** The runbook uses a PowerShell 7 runtime with Az.Accounts and Az.ResourceGraph imported. The team confirms the runtime version is still supported, given the November 2026 end of support for 7.4 and 7.5 [9].
3. **Script.**
   ```powershell
   Connect-AzAccount -Identity | Out-Null
   $rows = Search-AzGraph -UseTenantScope -First 1000 -Query @"
   Resources
   | where isnull(tags['costCenter'])
   | project subscriptionId, resourceGroup, name, type, location
   "@
   $rows | Export-Csv "$env:TEMP\untagged.csv" -NoTypeInformation
   # upload the CSV to a storage account or send it on, using the same identity
   ```
   `-UseTenantScope` covers every subscription the identity can read, and `-First 1000` lifts the default of 100 rows to the maximum per call; larger tenants page with `-Skip` [14].
4. **Schedule.** Mondays at 06:00, output to a storage container that Finance can read.
5. **Follow-up.** The report feeds the tag remediation from unit 3. Once the numbers drop, the platform team switches the tag assignment from `DoNotEnforce` to `Default`, as in unit 3.

**Result.** No user password, no MFA prompts, no laptop dependency, and the identity can read but not change anything. If someone asks "who ran this?", the activity log shows the managed identity, not a colleague.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Running scripts in a saved context from last week | Changes land in the wrong subscription | Check `Get-AzContext`, pass `-AzContext`, use `-Scope Process` [5] |
| Automation with a user account and password | Fails under mandatory MFA [6] | Managed identity or service principal [4] |
| Keeping PowerShell 7.4 on jump hosts | Out of support since November 10, 2026 [9] | Move to 7.6 LTS |
| AzureRM and Az side by side for years | Conflicts, unsupported code [8] | Migrate scripts, remove AzureRM |
| Never removing old Az versions | Scripts load an unexpected version [1] | Uninstall old versions after updates |
| Building a bearer header from `.Token` as text | Invalid header since Az 14 [7] | Convert the `SecureString` or use `Invoke-AzRestMethod` |
| Looping `Set-AzContext` over 200 subscriptions for inventory | Slow, throttling | One Resource Graph query [11] |
| Destructive pipelines without `-WhatIf` | Deletes more than intended | Dry run first, then run |
| Secrets in scripts or in the shared profile folder | Credential leak | Managed identity; protect `.Azure` folder [4][5] |

## Limits and versions to know (as of December 2026)

- **PowerShell:** 7.6 LTS is supported until November 14, 2028; 7.4 and 7.5 ended on November 10, 2026; 7.7 is in preview [9].
- **Az module:** documentation at 17.1.0; Microsoft recommends 14.3 or later for MFA compatibility [1][2][6].
- **MFA:** phase 2 enforcement for Azure PowerShell create, update and delete operations since October 2025; reads are not affected; workload identities are not affected [6].
- **Cloud Shell:** Linux container, no Windows-only features [2].
- **Licensing:** Azure PowerShell itself has no license cost; you pay for the Azure resources your scripts create, and the account needs RBAC roles for every action (unit 2).

## FAQ

### How do I install the Azure PowerShell Az module?

On PowerShell 7, run `Install-Module -Name Az -Repository PSGallery -Force`. Set the execution policy to `RemoteSigned` for your user if scripts are blocked, and check for the old AzureRM module first [1].

### Does Azure PowerShell require MFA?

Yes for user accounts. Since October 2025, Microsoft gradually enforces MFA for Azure PowerShell sign-ins that create, update or delete resources. Read operations do not require MFA, and managed identities and service principals are not affected [6].

### How do I switch subscriptions in Azure PowerShell?

Use `Set-AzContext -Subscription <name or id>`. In scripts, pass a context object with `-AzContext` so a single command runs against a specific subscription without changing the session [5].

### How do I sign in to Azure PowerShell from an Automation runbook?

Use `Connect-AzAccount -Identity` for a system-assigned managed identity, or add `-AccountId` with the client ID or resource ID for a user-assigned identity [4]. Give the identity only the roles it needs.

### Is AzureRM still supported?

No. AzureRM was deprecated on February 29, 2024. It may still run, but it is "no longer maintained or supported" [8]. Migrate scripts to Az.

### Which PowerShell version should I use for Az in 2026?

PowerShell 7.6, the current LTS release. PowerShell 7.4 and 7.5 reached end of support on November 10, 2026 [9]. Windows PowerShell 5.1 works with the MSI installer for legacy cases [1].

### Why does my Get-AzAccessToken script fail after an update?

Since Az 14.0.0 the `Token` property is a `SecureString` instead of plain text [7]. Convert it as shown in Microsoft's migration guide or switch to `Invoke-AzRestMethod`.

### Should I use Azure PowerShell or Azure CLI?

Both manage the same Azure Resource Manager APIs, and both are covered by mandatory MFA [6]. Use PowerShell if your team already scripts Windows, Exchange or Microsoft 365 with it and values objects in the pipeline. Use the CLI if your team works mostly in Bash. Mixing both in one pipeline is possible but makes reviews harder; pick one per repository.

## Conclusion and next steps

Azure PowerShell turns portal clicks into objects you can filter, report on and repeat. The basics from the videos (verb-noun, `Get-Help`, `Get-Command`, `Get-Member`, the pipeline) carry over directly to the Az module. What changed recently is the ground under it: PowerShell 7.6 is the supported LTS, user sign-ins need MFA for changes, automation belongs on managed identities, and access tokens are now secure strings. Get those right, and the shell becomes the safest way to run Azure, not the riskiest.

Start this week:

1. Check the PowerShell version on every jump host and build agent; move to 7.6.
2. Update Az, remove old versions and any AzureRM installs.
3. List scheduled scripts that sign in with a user account and move them to managed identities.
4. Add `Get-AzContext` checks and `-WhatIf` dry runs to your change scripts.
5. Replace one inventory loop with a Resource Graph query.

Next, continue with [unit 5 on Bicep and ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/), where you describe the desired state instead of scripting each step. Later units use these skills for [update automation](https://www.m365.fm/learn/course/azure-administration-professional/azure-update-manager-automation/) and [hybrid servers with Azure Arc](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/). Glossary entries on m365.fm: [PowerShell](https://www.m365.fm/entity/powershell/), [PowerShell pipeline](https://www.m365.fm/entity/powershell-pipeline/), [Azure Cloud Shell](https://www.m365.fm/entity/azure-cloud-shell/), [managed identity](https://www.m365.fm/entity/managed-identity/), [Azure Resource Graph](https://www.m365.fm/entity/azure-resource-graph/) and [MFA](https://www.m365.fm/entity/mfa/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the "last updated" date on the page or, for pages read from the MicrosoftDocs GitHub source, the `ms.date` in the page metadata.

1. Install Azure PowerShell on Windows (last updated December 1, 2026; docs version 17.1.0). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/azure/install-azps-windows (S)
2. Get started with Azure PowerShell (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/azure/get-started-azureps (S)
3. Sign in to Azure PowerShell (authentication overview; last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/azure/authenticate-azureps (S)
4. Sign in to Azure PowerShell noninteractively for automation scenarios (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/azure/authenticate-noninteractive (S)
5. Azure PowerShell context objects (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/azure/context-persistence (S)
6. Planning for mandatory multifactor authentication for Azure and other admin portals (last updated April 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication (S)
7. Migration guide for Az 14.0.0 (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/azure/migrate-az-14.0.0 (S)
8. AzureRM retirement overview (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/azure/azurerm-retirement-overview (S)
9. PowerShell support lifecycle (ms.date August 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/scripting/install/powershell-support-lifecycle (S)
10. Differences between Windows PowerShell 5.1 and PowerShell 7.x (ms.date February 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/scripting/whats-new/differences-from-windows-powershell (S)
11. Quickstart: Run Resource Graph query using Azure PowerShell (ms.date June 27, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/resource-graph/first-query-powershell (S)
12. Get compliance data of Azure resources (Azure Policy; ms.date February 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/how-to/get-compliance-data (S)
13. Quickstart: Create a policy assignment to identify non-compliant resources using Azure PowerShell (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/assign-policy-powershell (S)
14. Search-AzGraph (Az.ResourceGraph cmdlet reference; read from its source file in the Azure/azure-powershell repository on December 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/module/az.resourcegraph/search-azgraph (S)
15. Sign in to Azure PowerShell interactively (device code authentication; read from the azps-17.1.0 source file on December 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/azure/authenticate-interactive (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training unit "Install the Azure PowerShell module", Azure blog "Azure PowerShell Az module version 1" (2018), older version copies of the Learn install pages, a vendor product page that uses the Az module for setup.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 4 "PowerShell for Azure admins". Videos: vkirisR5aCU "PowerShell Simply Explained" (15:43; no English summary and no German transcript in the repo, so only referenced by title) and WlL2O-Q7fYI "PowerShell vs CMD: Why Objects Change Everything" (15:42; English summary and German transcript read). Both videos teach general PowerShell with Windows examples; the Azure-specific content here comes from the sources.
- Video statement flagged: collecting stopped services from 50 servers "with one command" (on PowerShell 7, `-ComputerName` was removed from `*-Service` cmdlets [10]; use `Invoke-Command`).
- MFA date mismatch: the Entra planning page [6] says phase 2 starts October 1, 2025; Azure PowerShell pages [2][3][4] say "Starting in September 2025". Text uses [6] and mentions the difference.
- Not from a source (our recommendation or general PowerShell knowledge): the Get-AzVM/Export-Csv pipeline, the subscription loop, the untagged-resources KQL, `-WhatIf` on `Remove-AzResourceGroup`, `Invoke-AzRestMethod` as alternative, the worked example, the mistakes table, "prefer managed identity, then certificate, then secret".
- Boundaries: RBAC is unit 2, Policy concepts are unit 3, Bicep is unit 5, Terraform unit 6, Arc unit 11.
- Volatile: Az version, PowerShell lifecycle, MFA enforcement status. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of WlL2O-Q7fYI, the title of vkirisR5aCU and 13 sources opened today (all Microsoft Learn). No pre-written source article existed for this course. PowerShell lifecycle, PowerShell differences, Resource Graph and Policy pages were read from the MicrosoftDocs GitHub source; dates are their `ms.date`.
- Internal links: course page (3x), units 3 (previous), 5 (next), 10, 11 (slugs from `artikel-slugs.txt`; written in parallel); entities powershell, powershell-pipeline, azure-cloud-shell, managed-identity, azure-resource-graph, mfa, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,817.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- MFA: Entra planning page (ms.date April 3, 2026) confirms phase 2 from October 1, 2025 for Azure PowerShell, reads exempt, postponement until July 1, 2026, Az 14.3 or later [6]; the Azure PowerShell include still says "Starting in September 2025" [3]. Text already uses October 1, 2025 and notes the difference; kept.
- PowerShell lifecycle confirmed: 7.6 LTS released March 18, 2026, supported until November 14, 2028, .NET 10; 7.4 and 7.5 end November 10, 2026 [9]. Az docs still at 17.1.0. AzureRM, Az 14 SecureString token, WAM, Cloud Shell and context quotes confirmed.
- Fixed: Az.ResourceGraph is included in the Az roll-up (the draft said it is not) [11].
- `Search-AzGraph -UseTenantScope` and `-First` (1 to 1,000, default 100) verified in the cmdlet reference source; added as source [14], with a note that the default is 100 rows.
- Word count (`wc -w`, H1 to end of conclusion): 3,879. No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2; meta title 60 and description 155 characters; course page twice; previous (unit 3) and next (unit 5) links correct.
- Repetition removed: the standalone untagged-resources query duplicated the worked example (and unit 1's query 4). Replaced with a tenant-wide public IP address query.
- Consistency with unit 3: the worked example's follow-up now switches the tag assignment from `DoNotEnforce` to `Default` (the built-in tag policy has a fixed deny effect), not "audit to deny".
- Added: `Connect-AzAccount -UseDeviceAuthentication` for hosts without a browser (new source [15], opened today).
- Word count (`wc -w`, H1 to end of conclusion): 3,945. Open: example queries not run against a live tenant.
