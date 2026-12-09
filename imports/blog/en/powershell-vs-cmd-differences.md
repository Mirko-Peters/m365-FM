---
title: "PowerShell vs CMD: Differences and When to Use Each"
summary: "PowerShell vs CMD: CMD runs Windows Commands and passes text, PowerShell passes .NET objects through a pipeline. What that changes and when to use each shell."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [powershell, powershell-pipeline, powershell-module, automation, windows-11, windows-server]
video: WlL2O-Q7fYI
video_title: "PowerShell vs CMD: Why Objects Change Everything"
video_date: 2026-10-21
keypoints:
  - "Windows has two command-line shells: the Command shell (cmd.exe) and PowerShell."
  - "PowerShell accepts and returns .NET objects instead of text, which makes it easier to connect commands in a pipeline."
  - "PowerShell can run both Windows Commands and PowerShell cmdlets. The Command shell can only run Windows Commands."
  - "Microsoft recommends PowerShell instead of Windows Commands or Windows Script Host for Windows automation."
  - "PowerShell 7 (pwsh.exe) installs side by side with Windows PowerShell 5.1 (powershell.exe), so you can test before you switch."
  - "Get-Help, Get-Command and Get-Member let you discover commands, syntax and object properties from inside the shell."
faq:
  - q: "Can I still run my old CMD commands and batch files in PowerShell?"
    a: "Mostly yes. Microsoft states that you can run both Windows Commands and PowerShell cmdlets in PowerShell, and PowerShell lets you run any command available on your system. Test batch files before you rely on them, because PowerShell syntax for variables and quoting differs from CMD."
  - q: "Is PowerShell replacing the Command Prompt?"
    a: "Not according to current Microsoft documentation. The Windows Commands reference describes both shells side by side and recommends PowerShell for the most robust, up-to-date Windows automation. For new scripts, start in PowerShell and keep CMD for existing batch files."
  - q: "What is the difference between powershell.exe and pwsh.exe?"
    a: "powershell.exe starts Windows PowerShell 5.1, which is built on the .NET Framework and comes with Windows. pwsh.exe starts PowerShell 6 and later, which is open source, built on .NET and runs on Windows, Linux and macOS. Both can be installed on the same machine."
  - q: "Do my Windows PowerShell 5.1 scripts work in PowerShell 7?"
    a: "Many do, but not all. PowerShell 7 removed the WMI v1 cmdlets such as Get-WmiObject and the -ComputerName parameter of the *-Service cmdlets. Use the CimCmdlets module and Invoke-Command instead, and test scripts side by side before you move scheduled jobs."
  - q: "Is PowerShell 7 included in Windows?"
    a: "Not in current releases, where you install it yourself. In November 2026 the PowerShell team announced that PowerShell 7 will be included as the upgrade for Windows PowerShell 5.1 starting with the next Windows release, running side by side with Windows PowerShell 5.1."
---

PowerShell vs CMD comes down to one difference: CMD (cmd.exe) runs Windows Commands and returns text, while PowerShell returns .NET objects with properties you can filter, sort and export without parsing. PowerShell also runs the classic Windows Commands, so for any new automation on Windows, Microsoft recommends PowerShell over CMD and batch files.

## What is the difference between PowerShell and CMD?

CMD is the original Windows command shell for running Windows Commands and batch files. PowerShell is a command-line shell and scripting language in one, built on .NET.

Microsoft's Windows Commands reference describes the Command shell as "the first shell built into Windows to automate routine tasks" with batch (.bat) files. PowerShell was designed to extend it with cmdlets, PowerShell's own commands. The key line from that page: you can run both Windows Commands and cmdlets in PowerShell, but the Command shell can only run Windows Commands.

| Aspect | CMD (cmd.exe) | PowerShell |
|---|---|---|
| Output between commands | Text | .NET objects with properties and methods |
| Commands | Windows Commands (dir, copy, tasklist) and batch files | Cmdlets, functions, scripts, plus all Windows Commands |
| Naming | No common pattern | Verb-Noun, for example `Get-Process` |
| Built-in discovery | `help` and `/?` per command | `Get-Help`, `Get-Command`, `Get-Member` |
| Extending | External tools | Modules loaded on demand |
| Platforms | Windows | PowerShell 7 runs on Windows, Linux and macOS |
| Remote management | Separate tools | Remoting over WinRM or SSH, `Invoke-Command` |
| Microsoft's guidance for Windows automation | Use PowerShell instead | Recommended |

## Why do objects instead of text matter?

Objects keep the structure of the data, so the next command can read a property by name instead of cutting characters out of a line.

In CMD, a command like `tasklist` prints a text table. To find processes above a threshold, you write parsing logic that depends on column widths and headers. Change the column layout or the language of the system, and the script breaks.

PowerShell's documentation says that "every action you take in PowerShell occurs within the context of objects". An object has a type, properties (data such as `Name` or `Id`) and methods (actions such as `Kill`). When commands are combined in a [pipeline](https://www.m365.fm/entity/powershell-pipeline/), they pass these objects to each other.

```powershell
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU
```

This one line sorts by the `CPU` property and keeps three columns. No string handling is involved. To see which properties exist, pipe any command to `Get-Member`:

```powershell
Get-Process | Get-Member
```

My rule of thumb: if you have ever written `for /f "tokens=..."` in a batch file to pull a value out of command output, that task belongs in PowerShell.

## How do PowerShell commands work compared with CMD commands?

Every cmdlet follows a Verb-Noun pattern: the verb names the action, the noun names the resource. `Get-Service`, `Stop-Service` and `Restart-Service` all target services.

CMD commands grew over decades and have no shared naming or switch convention. In PowerShell, the pattern makes commands guessable, and three discovery cmdlets fill the gaps:

- **Get-Help** shows the syntax, parameters and examples of a command. `Get-Help Get-Process -Examples` jumps straight to working code.
- **Get-Command** lists the commands installed on your machine. `Get-Command -Noun Service` shows every command that works with services.
- **Get-Member** shows the properties and methods of the objects a command returns.

Cmdlets are not stand-alone executables. They are grouped into [PowerShell modules](https://www.m365.fm/entity/powershell-module/) that load on demand, which is how the same shell manages Exchange Online, Microsoft Graph or SharePoint once the right module is installed.

## When should you still use CMD?

Use CMD for existing batch files that work and for quick one-off Windows Commands. Use PowerShell for anything new, anything you repeat and anything that runs on more than one machine.

CMD is still on every Windows machine and starts fast. If a vendor ships a `.bat` installer or a login script has run cleanly for years, rewriting it adds risk without benefit.

PowerShell wins as soon as the output has to be filtered, reported or reused. A daily report of stopped services is one line:

```powershell
Get-Service | Where-Object Status -eq 'Stopped' | Select-Object Name, DisplayName | Export-Csv StoppedServices.csv
```

For several servers, wrap it in `Invoke-Command -ComputerName SRV01, SRV02 -ScriptBlock { ... }`. In PowerShell 7 that is the documented way, because the `-ComputerName` parameter was removed from the `*-Service` cmdlets.

My recommendation: open new terminals in PowerShell by default and call Windows Commands from there when you need them. You lose nothing, because PowerShell runs them too.

## Windows PowerShell 5.1 vs PowerShell 7: which should you use?

If you move from CMD to PowerShell, use PowerShell 7 for new scripts and keep Windows PowerShell 5.1 for modules that still need it. The two install side by side.

| Aspect | Windows PowerShell 5.1 | PowerShell 7 |
|---|---|---|
| Executable | `powershell.exe` | `pwsh.exe` |
| Built on | .NET Framework | .NET (open source) |
| Platforms | Windows | Windows, Linux, macOS |
| Remoting | WinRM | WinRM (Windows to Windows) and SSH |
| WMI v1 cmdlets (`Get-WmiObject`) | Included | Removed, use CimCmdlets |

PowerShell 7 includes a Windows PowerShell compatibility feature for modules that still require the full .NET Framework. In November 2026 the PowerShell team announced that PowerShell 7 will be included as the upgrade for Windows PowerShell 5.1 starting with the next Windows release, packaged as MSIX and running side by side with 5.1. The team lists open gaps, such as running as SYSTEM and DISM cmdlets, so test scheduled tasks before you switch them.

## How do you start moving from CMD to PowerShell?

Pick one task you do every week and write it as a one-liner. Run `Get-Help` on the main cmdlet, check the object with `Get-Member`, then add `Where-Object`, `Select-Object` and `Export-Csv`.

Once a one-liner proves useful, save it as a script and schedule it. Whether it should run on a server, in Azure Automation or in Power Automate is covered in [Task Scheduler, Azure Automation or Power Automate for admin jobs](https://www.m365.fm/community/u/mirko-p/blog/schedule-powershell-scripts-microsoft-365/). If you manage Microsoft 365, the next step is a service module, for example [Exchange Online PowerShell](https://www.m365.fm/community/u/mirko-p/blog/connect-to-exchange-online-powershell/). The pipeline pattern stays the same: get, filter, act, export.

## Sources

- https://learn.microsoft.com/windows-server/administration/windows-commands/windows-commands
- https://learn.microsoft.com/powershell/scripting/discover-powershell
- https://learn.microsoft.com/powershell/scripting/powershell-commands
- https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_objects
- https://learn.microsoft.com/powershell/scripting/install/migrating-from-windows-powershell-51-to-powershell-7
- https://learn.microsoft.com/powershell/scripting/whats-new/differences-from-windows-powershell
- https://devblogs.microsoft.com/powershell/?p=21040
