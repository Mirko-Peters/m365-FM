---
title: "Remote Desktop Can't Connect to the Remote Computer: Fix"
summary: "Fix \"Remote Desktop can't connect to the remote computer\" on Windows 11: check sleep, name, permissions, port 3389, firewall, services and policy."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [remote-desktop-protocol, windows-11]
keypoints:
  - "First check that the remote PC is on, awake, connected, and has Remote Desktop turned on."
  - "Run Test-NetConnection with port 3389 to learn whether the problem is the network or the PC."
  - "Enable the Remote Desktop firewall rules and confirm the TermService service is running."
  - "Accounts must be administrators or members of the Remote Desktop users list."
  - "Group Policy can block Remote Desktop even when the switch is on. Check with gpresult."
faq:
  - q: "Why does Remote Desktop say it can't connect to the remote computer?"
    a: "Windows names three likely reasons: remote access is not enabled, the remote computer is turned off, or it is not available on the network. A blocked firewall port, a sleeping PC or a Group Policy setting can also be behind it."
  - q: "Which port does Remote Desktop use?"
    a: "The default is TCP port 3389. Test it with Test-NetConnection -ComputerName PCNAME -Port 3389 in PowerShell."
  - q: "Can I connect to a sleeping PC?"
    a: "No. Microsoft says you can't connect to a PC that is asleep or hibernating, and advises setting sleep and hibernation on the remote PC to Never."
---
If Remote Desktop can't connect to the remote computer, check on the remote PC that it is **awake and online** and that **Settings** > **System** > **Remote Desktop** is **On**. Then test the network from your own PC in PowerShell with `Test-NetConnection -ComputerName PCNAME -Port 3389`. The result tells you where to look next.

This article covers troubleshooting only. For the first-time setup, see [how to enable Remote Desktop in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/enable-remote-desktop-windows-11/).

The typical message begins: "Remote Desktop can't connect to the remote computer for one of these reasons". It then lists three reasons: remote access is not enabled, the computer is turned off, or it is not available on the network.

## Step 1: Check the basics

- **Power and sleep.** A PC that is asleep or hibernating can't be reached. On the remote PC, set sleep and hibernation to **Never**.
- **Edition.** Windows 11 Home can't host connections. The remote PC needs Pro, Enterprise or Education.
- **Switch.** Confirm Remote Desktop is turned on.
- **Name.** Check the PC name. If it fails, try the IP address. If the address works and the name doesn't, you have a name resolution (DNS) problem.
- **Location.** From outside your home or office network, use a VPN. Don't expose port 3389 to the internet. Microsoft doesn't recommend it either.

## Step 2: Check the account

The account must be in the Administrators group or on the list of Remote Desktop users. If you see the remote sign-in screen but can't sign in, this is a likely cause. If it worked before and you recently changed your password, update the saved password in your Remote Desktop settings.

The remote PC may also accept only devices that support **Network Level Authentication (NLA)**, which checks your identity before the session opens. If an old device or app fails for this reason, update it or use another one. Keep NLA turned on. It protects the remote PC.

## Step 3: Test port 3389

Run this on the PC you connect from:

```
Test-NetConnection -ComputerName PCNAME -Port 3389 -InformationLevel Detailed
```

| Result | What it suggests |
| --- | --- |
| TcpTestSucceeded: True | The port answers. Look at the remote PC's settings and the account. |
| TcpTestSucceeded: False | Something between the two PCs blocks the port, or nothing is listening on it. Continue with steps 4 and 5. |

## Step 4: Allow it through the firewall

On the remote PC, open `wf.msc` and enable the inbound rules **Remote Desktop - User Mode (TCP-In)** and **Remote Desktop - User Mode (UDP-In)**. Or run this in PowerShell as administrator:

```
Get-NetFirewallRule -DisplayGroup "Remote Desktop" | Set-NetFirewallRule -Enabled True
```

The command turns on every rule in this group and does not limit it to private networks. Do not use it on a laptop that connects to public Wi-Fi. There, allow Remote Desktop for private networks only in the Windows firewall settings. If you use a third-party firewall or security suite, or a router between two networks, check it too.

## Step 5: Check services and the listener

On the remote PC, make sure these services are running:

- **Remote Desktop Services** (TermService)
- **Remote Desktop Services UserMode Port Redirector** (UmRdpService)

Then open a command prompt as administrator and run `qwinsta`. A line for **rdp-tcp** with the state **Listen** means the PC is waiting for connections.

To see whether another program uses the port, run these two commands in the same administrator window:

```
tasklist /svc | findstr TermService
netstat -anob | findstr 3389
```

The process ID listening on 3389 should match the one for TermService.

## Step 6: Check Group Policy

A policy can switch Remote Desktop off. On the remote PC, run as administrator:

```
gpresult /h C:\gpresult.html
```

In the report, look for **Allow users to connect remotely by using Remote Desktop Services**. It sits under Computer Configuration, Administrative Templates, Windows Components, Remote Desktop Services, Remote Desktop Session Host, Connections. If it is **Disabled**, the report shows which policy sets it. On a PC you manage yourself, change it to **Enabled** or **Not Configured** and run `gpupdate /force`. On a company PC, ask your administrator. For opening the editor, see [how to open Group Policy Editor](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-group-policy-editor-windows-11/).

## Advanced fixes

Only continue if the steps above did not help.

**Registry.** Back up the registry first. Under `HKLM\SYSTEM\CurrentControlSet\Control\Terminal Server`, the value **fDenyTSConnections** should be **0**. A policy copy of this value under `HKLM\SOFTWARE\Policies\Microsoft\Windows NT\Terminal Services` can override it. The listener's **PortNumber** under `WinStations\RDP-Tcp` is 3389 by default. If someone changed it, connect with `PCNAME:port`.

**Certificate.** Open the Certificates snap-in for the **Computer account**. Under **Remote Desktop**, delete the self-signed RDP certificate, then restart Remote Desktop Services so Windows creates a new one. In general experience, restarting that service ends active remote sessions, so do this at the PC.

## Common mistakes

- Turning the firewall off completely and forgetting to turn it back on. Enable only the Remote Desktop rules.
- Testing only on the remote PC itself, then assuming that the network works.
- Forwarding port 3389 on the router to "fix" remote access. Use a VPN.
- Turning off Network Level Authentication to get past an error. Update the connecting device instead.

## Sources

- [General Remote Desktop connection troubleshooting (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-server/remote/rdp-error-general-troubleshooting)
- [Remote Desktop can't connect to the remote computer (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-server/remote/remote-desktop-cannot-connect-remote-computer)
- [Remote Desktop clients FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-pc-connections-faq)
- [Allow access to your PC with Remote Desktop (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access)
- [Allow access to your PC from outside your network (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-outside-access)
