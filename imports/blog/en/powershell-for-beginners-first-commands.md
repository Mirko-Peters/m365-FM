---
title: "PowerShell for beginners: first commands and the pipeline"
summary: "PowerShell for beginners: install PowerShell 7, learn Get-Help, Get-Command and Get-Member, then filter, sort and export results with the pipeline."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [powershell, powershell-pipeline, powershell-module, microsoft-graph-powershell, exchange-online-powershell]
video: vkirisR5aCU
video_title: "PowerShell   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "PowerShell is a cross-platform task automation solution made up of a command-line shell, a scripting language and a configuration management framework."
  - "PowerShell commands are called cmdlets and use a Verb-Noun name such as Get-Process, so Get-Command -Noun Service lists the commands for services."
  - "Get-Help, Get-Command and Get-Member are the three core discovery cmdlets: how a command works, which commands exist and what data they return."
  - "Since PowerShell 3.0, help content isn't preinstalled. Run Update-Help once. In Windows PowerShell 5.1 it needs an elevated session."
  - "Windows PowerShell 5.1 is deprecated. Microsoft recommends PowerShell 7, which installs side by side and starts with the pwsh command."
  - "PowerShell 7.6 is the current LTS release, supported until November 14, 2028. PowerShell 7.4 and 7.5 reached end of support on November 10, 2026."
faq:
  - q: "Should a beginner learn Windows PowerShell 5.1 or PowerShell 7?"
    a: "Start with PowerShell 7. Microsoft has deprecated Windows PowerShell 5.1 and recommends PowerShell 7 for new automation. Both can run on the same Windows machine, so you can still open powershell.exe for an older module that needs it."
  - q: "Why does my first script fail with an execution policy error?"
    a: "On Windows client computers the default execution policy is Restricted, which doesn't run scripts. Windows servers default to RemoteSigned. Typing commands interactively still works. Check the current setting with Get-ExecutionPolicy before you change anything."
  - q: "Do the same cmdlets work on Linux and macOS?"
    a: "PowerShell itself runs on Windows, Linux and macOS, and the pipeline works the same everywhere. Some cmdlets manage Windows-only features, so a command such as Get-Service is only available on Windows. Check with Get-Command whether a cmdlet exists on your system."
  - q: "How do I get PowerShell commands for Microsoft 365?"
    a: "Microsoft 365 services ship their own modules, such as Exchange Online PowerShell and the Microsoft Graph PowerShell SDK. You install them from the PowerShell Gallery and then connect to your tenant. The discovery cmdlets and the pipeline work the same way with those modules."
---

PowerShell for beginners comes down to three habits: install PowerShell 7, learn commands with Get-Help, Get-Command and Get-Member, and chain cmdlets with the pipeline to filter, sort and export results. With these habits, a weekly manual check becomes a one-line command you can rerun any time.

PowerShell is a cross-platform task automation solution made up of a command-line shell, a scripting language and a configuration management framework. It runs on Windows, Linux and macOS. Unlike most shells, which accept and return text, PowerShell accepts and returns .NET objects. That difference is why a filter or a report takes a single line instead of text parsing.

## Which PowerShell version should a beginner install?

Install PowerShell 7. Windows PowerShell 5.1 is deprecated, and Microsoft recommends upgrading to PowerShell 7 for new automation.

The recommended way to install it on a Windows client is WinGet:

```powershell
winget install --id Microsoft.PowerShell --source winget
```

PowerShell 7 doesn't replace Windows PowerShell 5.1. It installs to a new directory, runs side by side and starts with the `pwsh` command. Windows PowerShell keeps its `powershell.exe`.

| | Windows PowerShell 5.1 | PowerShell 7 |
|---|---|---|
| Status | Deprecated, no longer in active development | Actively developed, current LTS is 7.6 |
| Platforms | Windows only | Windows, Linux, macOS |
| Start command | `powershell.exe` | `pwsh` |
| Support | Follows the Windows lifecycle, security updates continue | 7.6 LTS supported until November 14, 2028 |
| Future | Last enabled by default in Windows Server 2025 and Windows 11, version 26H2 | Recommended for new scripts |

PowerShell 7.4 and 7.5 reached end of support on November 10, 2026. If you installed one of them earlier, update to 7.6.

## How do PowerShell commands work?

PowerShell commands are called cmdlets, and each name is a Verb-Noun pair. The verb says what happens. The noun says what it happens to.

`Get-Process` lists running processes, `Get-Service` lists services, and `Stop-Service` stops one. PowerShell uses a standardized list of verbs, which you can see with `Get-Verb`. Because the verbs repeat, you can often guess a command before you look it up. Guessing is a starting point, not proof, which is why the discovery cmdlets matter.

These are the first commands worth knowing. Each one appears again later in this guide:

| Command | What it does |
|---|---|
| `Get-Help` | Explains a command, with examples |
| `Get-Command` | Finds commands by name, verb or noun |
| `Get-Member` | Shows the properties and methods of a result |
| `Get-Process` | Lists running processes |
| `Get-Service` | Lists services (Windows only) |
| `Get-ChildItem` | Lists files and folders |
| `Get-ExecutionPolicy` | Shows whether scripts are allowed to run |

## How do you find PowerShell commands with Get-Help, Get-Command and Get-Member?

Microsoft calls these the three core cmdlets. `Get-Help` explains a command, `Get-Command` finds commands, and `Get-Member` shows what a command returns.

First, download the help content. Since PowerShell 3.0, help isn't preinstalled. Run `Update-Help` once. In Windows PowerShell 5.1 you must run it in an elevated session as an administrator.

```powershell
Get-Help -Name Get-Process -Examples   # name, synopsis and examples
Get-Help -Name Get-Process -Full       # parameters, inputs, outputs, notes
Get-Command -Noun Service              # commands that work with services
Get-Service -Name w32time | Get-Member # properties and methods of the result
```

`Get-Member` reveals the type of object a command returns, with its properties (attributes) and methods (actions). That output tells you which property names you can filter and sort on in the next step. `Get-Help -Online` opens the latest version of a help article in your browser.

My rule of thumb: when a command doesn't do what you expect, run `Get-Help -Examples` before you search the web. The examples are written for exactly that cmdlet and usually show the parameters you need.

## How does the PowerShell pipeline work?

A pipeline is a series of commands connected by the pipe operator `|`. Each pipe operator sends the results of the previous command to the next one. PowerShell passes the objects one at a time.

Four cmdlets do most of the shaping work:

| Cmdlet | What it does | Example |
|---|---|---|
| `Where-Object` | Keeps only objects that match a condition | `Where-Object { $_.Status -eq 'Stopped' }` |
| `Select-Object` | Keeps the properties you name, or the first few objects | `Select-Object -Property Name, DisplayName` |
| `Sort-Object` | Orders objects by a property | `Sort-Object -Property CPU -Descending` |
| `Export-Csv` | Writes objects to a CSV file you can open in Excel | `Export-Csv -Path .\services.csv` |

Put together, this pipeline lists every stopped service on a Windows machine by name and display name and saves it as a report:

```powershell
Get-Service |
    Where-Object { $_.Status -eq 'Stopped' } |
    Select-Object -Property Name, DisplayName |
    Export-Csv -Path .\stopped-services.csv
```

Two more patterns are worth practicing early. The first shows the five processes using the most CPU time. The second finds files larger than 10 MB in a log folder.

```powershell
Get-Process | Sort-Object -Property CPU -Descending | Select-Object -First 5
Get-ChildItem -Path C:\Logs -Recurse | Where-Object { $_.Length -gt 10MB }
```

My recommendation: build a pipeline one step at a time. Run the first cmdlet alone, check the output, then add the next pipe. When a filter returns nothing, pipe the previous step to `Get-Member` and check the property name.

## What should you automate first with PowerShell?

Pick one task you repeat every week and that only reads data: a list of stopped services, large files on a share, or a quick inventory report. Read-only commands don't change anything, so they are safe to learn on.

Save the working one-liner as a `.ps1` script. On Windows client computers the default execution policy is Restricted, which doesn't run scripts, while Windows servers default to RemoteSigned. Check the setting with `Get-ExecutionPolicy` and agree on a policy with your security team before changing it. When the script runs reliably, you can schedule it. The options for Microsoft 365 jobs are compared in [how to schedule PowerShell scripts for Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/schedule-powershell-scripts-microsoft-365/).

Keep commands that start with `Remove-`, `Stop-` or `Set-` for later. Cmdlets that involve risk to the system or to user data usually support `-WhatIf`, which describes the effect of the command instead of running it. Check with `Get-Help <cmdlet> -Parameter WhatIf` before you rely on it.

## How do you use PowerShell for Microsoft 365?

The same discovery cmdlets and pipeline work with Microsoft 365 modules. Only the nouns change. You install a module such as [Exchange Online PowerShell](https://www.m365.fm/entity/exchange-online-powershell/) or the [Microsoft Graph PowerShell SDK](https://www.m365.fm/entity/microsoft-graph-powershell/), connect to your tenant and use `Get-Command -Module <name>` to see what it offers.

Good next steps are [connecting to Exchange Online PowerShell](https://www.m365.fm/community/u/mirko-p/blog/connect-to-exchange-online-powershell/) and [first Microsoft Graph PowerShell commands for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-powershell-sharepoint-first-commands/). For structured practice, Microsoft Learn offers the "Get started with Windows PowerShell" learning path.

## Sources

- https://learn.microsoft.com/en-us/powershell/scripting/overview
- https://learn.microsoft.com/powershell/scripting/discover-powershell
- https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/02-help-system
- https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/03-discovering-objects
- https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines
- https://learn.microsoft.com/powershell/scripting/install/install-powershell-on-windows
- https://learn.microsoft.com/en-us/powershell/scripting/install/powershell-support-lifecycle
- https://support.microsoft.com/en-us/help/5137172
- https://learn.microsoft.com/powershell/module/microsoft.powershell.security/set-executionpolicy
- https://learn.microsoft.com/en-us/training/paths/get-started-windows-powershell
- https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters
- https://learn.microsoft.com/powershell/module/microsoft.powershell.management/get-service
- https://learn.microsoft.com/powershell/exchange/exchange-online-powershell-v2
- https://learn.microsoft.com/powershell/microsoftgraph/installation
