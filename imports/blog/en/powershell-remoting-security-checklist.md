---
title: "PowerShell Remoting Security: Risks, Checklist and JEA Setup"
summary: "PowerShell remoting security: Kerberos and NTLM sessions are encrypted even over HTTP. Use this checklist to fix TrustedHosts, CredSSP and admin access."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [powershell, just-enough-administration, least-privilege, audit-logs, windows-server, exchange-online-powershell]
video: IPZ8umPAGDU
video_title: "Why Your PowerShell Remoting is a Security Risk (M365 Guide)"
video_date: 2026-12-31
keypoints:
  - "With Kerberos or NTLM, WinRM encrypts PowerShell remoting traffic after initial authentication over both HTTP (port 5985) and HTTPS (port 5986)."
  - "The default PowerShell remoting endpoints grant access to local Administrators and, in Microsoft's sample output, to the Remote Management Users group."
  - "Adding a server to TrustedHosts doesn't make it trusted. It suppresses the error that its identity can't be verified."
  - "CredSSP caches credentials on the remote server, so an attacker who compromises that server gets them."
  - "Just Enough Administration (JEA) limits a remoting session to approved commands and can run them under a temporary virtual account."
  - "With module or script block logging enabled, event ID 4104 records commands run in a JEA session, including the connected user and the run-as user."
  - "Exchange Online PowerShell has used REST API connections for all cmdlets since 2023 and doesn't need Basic authentication in WinRM."
faq:
  - q: "Is PowerShell remoting enabled by default?"
    a: "Yes on Windows Server 2012 and higher, according to Microsoft. Elsewhere, an administrator can turn it on with Enable-PSRemoting. That cmdlet only affects the PowerShell edition you run it in: PowerShell 7 doesn't change the Windows PowerShell endpoints, so check both."
  - q: "Do I need HTTPS for PowerShell remoting inside a domain?"
    a: "Not for encryption. With Kerberos over HTTP, WinRM still encrypts the messages, and Kerberos verifies the server's identity. HTTPS with a trusted certificate matters when Kerberos isn't possible, for example with workgroup servers or connections by IP address."
  - q: "Why does remoting to an IP address fail when the server name works?"
    a: "Kerberos doesn't support IP addresses, so PowerShell uses NTLM. NTLM requires either HTTPS transport or an entry in the client's TrustedHosts list, plus the Credential parameter. The better fix in a domain is to connect by computer name."
  - q: "Does JEA protect a server from its own administrators?"
    a: "No. Microsoft states that JEA doesn't protect against users who already have administrator privileges. They could use RDP or an unconstrained PowerShell endpoint, or change the JEA configuration. JEA helps only if you remove those users from the Administrators group."
  - q: "Can I use JEA on a domain controller?"
    a: "Yes, but with extra care. A domain controller has no local Administrators group, so JEA virtual accounts belong to Domain Admins by default. Keep the visible commands very narrow, or set RunAsVirtualAccountGroups to a less privileged domain security group."
---

PowerShell remoting is reasonably secure by default inside an Active Directory domain: Kerberos verifies the server, WinRM encrypts the traffic, and only privileged groups can connect. It becomes risky through shortcuts such as wildcard TrustedHosts, CredSSP and shared admin accounts. The checklist below closes those gaps.

PowerShell remoting runs commands on remote Windows computers through the WinRM service, on port 5985 (HTTP) or 5986 (HTTPS).

## PowerShell remoting security checklist

1. Connect by computer name so that Kerberos can work.
2. Use HTTPS with a trusted certificate where Kerberos isn't possible.
3. Keep TrustedHosts empty, or list individual servers.
4. Leave CredSSP disabled.
5. Allow WinRM ports only from your admin network.
6. Delegate tasks through JEA instead of local administrator rights.
7. Log script blocks and transcripts, and store them centrally.
8. Review access, TrustedHosts, JEA roles and firewall rules every quarter.

Not using remoting? Run `Disable-PSRemoting` in both Windows PowerShell and PowerShell 7. It doesn't undo everything: if nothing else needs WinRM, also stop and disable the service, delete the listener, disable the firewall exceptions and set `LocalAccountTokenFilterPolicy` back to 0.

## Is PowerShell remoting encrypted over HTTP?

Yes, with Kerberos or NTLM. After initial authentication, WinRM encrypts the traffic over both HTTP and HTTPS. The exception is Basic authentication over HTTP, which provides no encryption; WinRM blocks unencrypted traffic by default.

| Connection | Encryption | Server identity verified? | My recommendation |
|---|---|---|---|
| Kerberos, HTTP 5985 | Message-level, AES-256 on modern systems | Yes | Default inside a domain |
| NTLM, HTTPS 5986 | TLS | Yes, with a trusted certificate | Workgroup servers |
| NTLM, HTTP plus TrustedHosts | Message-level, RC4 with a 128-bit key | No | Short-term exception |
| Basic, HTTP | None; blocked by default | No | Don't use |

For HTTPS, the server needs a valid, CA-issued Server Authentication certificate whose name matches the hostname. Then run `winrm quickconfig -transport:https` and open port 5986.

## How do you restrict who can connect?

Limit both the network and the accounts. On private networks, the default Windows firewall rule accepts remoting from any address; on public networks, only from the same subnet. Restrict the rules to your admin network:

```powershell
Get-NetFirewallRule -Name 'WINRM-HTTP-In-TCP*'
Set-NetFirewallRule -Name 'WINRM-HTTP-In-TCP*' -RemoteAddress 10.0.10.0/24  # your admin subnet
```

Rule names vary by Windows version, so check the output first. HTTPS needs its own rule.

Then review the local Administrators and Remote Management Users groups. Some Microsoft pages say only administrators can connect, but Microsoft's sample endpoint permissions include both groups. Check yours with `Get-PSSessionConfiguration`.

## What are the main PowerShell remoting security risks?

The main risks are TrustedHosts, which hides an identity problem; CredSSP, which leaves credentials on the remote server; and stored or shared passwords.

### Is it safe to set TrustedHosts to a wildcard?

No. TrustedHosts is a list of hosts for which the client suppresses the "can't verify identity" error. With `*`, you could send an NTLM authentication to an impostor without a warning. The value applies to all users of the computer.

Check every admin workstation:

```powershell
Get-Item WSMan:\localhost\Client\TrustedHosts
```

### Should you use CredSSP for the second hop?

Only in the most trusted environments; it's disabled by default. The second hop problem means that server B can't reach server C as you, because it never receives your credentials. CredSSP solves this by caching them on server B.

| Option | Microsoft's assessment | Limit |
|---|---|---|
| CredSSP | Balances ease of use and security, but opens you to credential theft | Doesn't work with Protected Users |
| Resource-based Kerberos constrained delegation | Higher security, credentials aren't stored | Doesn't support a second hop over WinRM |
| JEA | Can provide the best security | Must be configured on every intermediate server |

I recommend connecting to each server directly. If server B only needs a file share on server C, use resource-based constrained delegation.

## What is Just Enough Administration (JEA)?

[Just Enough Administration](https://www.m365.fm/entity/just-enough-administration/) is a PowerShell feature that restricts a remoting endpoint to approved commands by role. Users connect with a normal account; JEA can run the allowed commands under a temporary virtual account or a group-managed service account.

JEA is preinstalled on Windows Server 2016 and later. A JEA session runs in NoLanguage mode with eight default commands, no providers and no external programs.

### How do you set up a JEA endpoint?

This Windows PowerShell 5.1 example, adapted from Microsoft's documentation, is untested. Try it on a lab server first.

1. Create a module with a `RoleCapabilities` folder and a role file in an elevated session:

```powershell
$m = "$Env:ProgramFiles\WindowsPowerShell\Modules\ContosoJEA"
New-Item -ItemType Directory -Path "$m\RoleCapabilities"
New-Item -ItemType File -Path "$m\ContosoJEA.psm1"
New-ModuleManifest -Path "$m\ContosoJEA.psd1" -RootModule 'ContosoJEA.psm1'
New-PSRoleCapabilityFile -Path "$m\RoleCapabilities\DnsOperator.psrc" -VisibleCmdlets @{
  Name = 'Restart-Service'
  Parameters = @{ Name = 'Name'; ValidateSet = 'Dns' }
}
```

2. Create the session configuration and map a group to the role:

```powershell
New-PSSessionConfigurationFile -Path .\JEA.pssc `
  -SessionType RestrictedRemoteServer -RunAsVirtualAccount `
  -TranscriptDirectory 'C:\ProgramData\JEAConfiguration\Transcripts' `
  -RoleDefinitions @{ 'CONTOSO\JEA_DNS' = @{ RoleCapabilities = 'DnsOperator' } }
```

3. Test and register it in a maintenance window; registration restarts WinRM and ends all sessions.

```powershell
Test-PSSessionConfigurationFile -Path .\JEA.pssc
Register-PSSessionConfiguration -Path .\JEA.pssc -Name 'JEAMaintenance' -Force
```

4. Check what a user can run, then connect as that user:

```powershell
Get-PSSessionCapability -ConfigurationName 'JEAMaintenance' -Username 'CONTOSO\Alice'
Enter-PSSession -ComputerName SERVER01 -ConfigurationName 'JEAMaintenance'
```

5. Give standard users no access to the transcript folder.
6. Remove the group's members from the local Administrators group. Otherwise they can bypass JEA.

Avoid wildcards. `*-Process` also allows `Start-Process`, which can start any program with administrator rights if the virtual account has them.

## How do you log and audit PowerShell remoting?

Combine script block logging, transcripts and named accounts. I also recommend sending the logs to a system that server admins can't edit.

- **Script block and module logging:** Enable both in Group Policy under **Computer Configuration > Administrative Templates > Windows Components > Windows PowerShell**. Find event ID 4104 in `Microsoft-Windows-PowerShell/Operational`. PowerShell 7 has its own policy and writes to `PowerShellCore/Operational`.
- **Transcripts:** Set `TranscriptDirectory` for JEA, or enable system-wide transcription in Group Policy.
- **User mapping:** Application logs show only JEA's run-as account. Event ID 193 in the Windows Remote Management operational log links it to the connecting user.
- **Sensitive data:** Script block logs can contain credentials. Microsoft recommends Protected Event Logging, which encrypts the content and requires an encryption certificate.

## Does Microsoft 365 use PowerShell remoting?

Exchange Online no longer does. The video compares remoting to plumbing that links every part of Microsoft 365, but Microsoft says Exchange Online PowerShell and Security & Compliance PowerShell have used REST API connections for all cmdlets since 2023.

For the cloud side, see how to [connect to Exchange Online PowerShell](https://www.m365.fm/community/u/mirko-p/blog/connect-to-exchange-online-powershell/), use [certificate-based sign-in for Microsoft Graph](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/) and [schedule PowerShell scripts](https://www.m365.fm/community/u/mirko-p/blog/schedule-powershell-scripts-microsoft-365/).

## Sources

- [Security considerations for PowerShell remoting using WinRM](https://learn.microsoft.com/en-us/powershell/scripting/learn/remoting/winrmsecurity)
- [about_Remote_Troubleshooting](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_remote_troubleshooting?view=powershell-7.6)
- [Making the second hop in PowerShell remoting](https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/ps-remoting-second-hop?view=powershell-7.6)
- [Enable-PSRemoting](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/enable-psremoting?view=powershell-7.6)
- [Disable-PSRemoting](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/disable-psremoting?view=powershell-7.6)
- [Installation and configuration for Windows Remote Management](https://learn.microsoft.com/en-us/windows/win32/winrm/installation-and-configuration-for-windows-remote-management)
- [Configure WinRM for HTTPS](https://learn.microsoft.com/en-us/troubleshoot/windows-client/system-management-components/configure-winrm-for-https)
- [Set-NetFirewallRule](https://learn.microsoft.com/en-us/powershell/module/netsecurity/set-netfirewallrule)
- [JEA prerequisites](https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/jea/prerequisites?view=powershell-7.6)
- [JEA role capabilities](https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/jea/role-capabilities?view=powershell-7.5)
- [JEA session configurations](https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/jea/session-configurations?view=powershell-7.5)
- [Registering JEA configurations](https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/jea/register-jea?view=powershell-7.6)
- [JEA security considerations](https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/jea/security-considerations?view=powershell-7.6)
- [Auditing and reporting on JEA](https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/jea/audit-and-report?view=powershell-7.6)
- [about_Logging_Windows](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logging_windows?view=powershell-7.6)
- [About the Exchange Online PowerShell module](https://learn.microsoft.com/en-us/powershell/exchange/exchange-online-powershell-v2?view=exchange-ps)
