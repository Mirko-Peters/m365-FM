---
title: "How to Change DNS Server in Windows 11"
summary: "Change the DNS server in Windows 11 in Settings or PowerShell, turn on DNS over HTTPS, use common public DNS addresses and reset to automatic."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "In Settings, Network & internet, edit IP assignment, choose Manual and enter your current IP values plus the new DNS."
  - "PowerShell Set-DnsClientServerAddress changes only the DNS servers and can reset them."
  - "Wrong manual values cut the connection. To undo the change, set IP assignment back to Automatic (DHCP)."
  - "Do not replace company DNS on a domain-joined work PC without asking IT."
faq:
  - q: "How do I change my DNS server in Windows 11?"
    a: "Open Settings, Network & internet and your connection, select Edit next to IP assignment and choose Manual. Copy your current IP values, enter Preferred DNS and Alternate DNS and save. To change only DNS and leave the IP address alone, use Set-DnsClientServerAddress in PowerShell."
  - q: "Which DNS servers can I use?"
    a: "Microsoft lists these as known DNS over HTTPS servers: Cloudflare 1.1.1.1 and 1.0.0.1, Google 8.8.8.8 and 8.8.4.4, and Quad9 9.9.9.9 and 149.112.112.112. Your provider or company may require its own."
  - q: "How do I reset DNS to automatic?"
    a: "In Settings, set IP assignment back to Automatic (DHCP). In PowerShell run Set-DnsClientServerAddress with your interface alias and the -ResetServerAddresses parameter, then run ipconfig /flushdns."
---
To change the DNS server in Windows 11, open **Settings**, select **Network & internet** and your **Wi-Fi** or **Ethernet** connection. Select **Edit** next to **IP assignment**, choose **Manual**, turn on **IPv4**, enter your current address values plus **Preferred DNS** and **Alternate DNS**, and select **Save**. Wrong values cut the connection. **Automatic (DHCP)** undoes the change.

## Change DNS in Settings

**Warning:** choosing **Manual** here also fixes your IP address. A wrong address, subnet mask or gateway cuts the connection. Run `ipconfig /all` first and write down **IPv4 Address**, **Subnet Mask**, **Default Gateway** and **DNS Servers**. Do not do this over a remote session.

1. Open **Settings**, then **Network & internet**.
2. For Wi-Fi, select **Wi-Fi**, then **Manage known networks**, and choose your network. For cable, select **Ethernet** and your network.
3. Next to **IP assignment**, select **Edit**.
4. Choose **Manual** and turn on **IPv4**.
5. Fill in **IP address**, **Subnet mask** and **Gateway** with your current values, then **Preferred DNS** and **Alternate DNS**.
6. Select **Save**.

If your PC shows a separate **DNS server assignment** entry with its own **Edit** button, use that one instead (general experience). It changes only DNS and leaves the IP address on automatic. The PowerShell command below does the same.

### Go back to automatic

1. Open the same network in **Settings**.
2. Next to **IP assignment**, select **Edit**.
3. Choose **Automatic (DHCP)** and select **Save**.

If you used the separate DNS entry, set that entry back to automatic. Do this first if the internet stops working after your change.

## Why change it

A DNS server turns names such as example.com into IP addresses. Changing it can help when your provider's server fails, and it lets you use a service that supports encrypted lookups.

After saving, open a few websites. To see which servers are in use, run `ipconfig /all` and read the **DNS Servers** line.

## Common public DNS servers

Microsoft lists these as known DNS over HTTPS servers:

| Provider | IPv4 | IPv6 |
|---|---|---|
| Cloudflare | 1.1.1.1, 1.0.0.1 | 2606:4700:4700::1111, 2606:4700:4700::1001 |
| Google | 8.8.8.8, 8.8.4.4 | 2001:4860:4860::8888, 2001:4860:4860::8844 |
| Quad9 | 9.9.9.9, 149.112.112.112 | 2620:fe::fe, 2620:fe::fe:9 |

## Turn on DNS over HTTPS

In the same edit dialog, under **DNS over HTTPS**, choose **On (automatic template)**, or **On (manual template)** and type the provider's address in **DNS over HTTPS template**. **Off** sends queries unencrypted.

**Fallback to plaintext** decides what happens to a query that cannot be encrypted. When it is on, the query is sent unencrypted. When it is off, the query is not sent at all. Windows 10 does not have this setting.

## Change only DNS with PowerShell

This is the safer way if you do not want to touch the IP address. The servers you set replace the ones from DHCP, and everything else stays automatic. Open **Terminal** as administrator and find the interface name:

```
Get-NetIPConfiguration
```

Then set the servers, replacing Wi-Fi with your interface alias:

```
Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ServerAddresses ("1.1.1.1","1.0.0.1")
```

Reset to the DHCP default:

```
Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ResetServerAddresses
```

Then clear the cache with `ipconfig /flushdns`.

## Work and domain PCs

A company network often needs its own DNS to find internal servers. Microsoft's guidance for Windows Server domain members says not to point them at provider DNS, because domain join and sign-in can fail. Ask IT before you change a work PC.

## If it doesn't work

- **No internet after the change.** Set **IP assignment** back to **Automatic (DHCP)** and test again. If it works, one of the manual values was wrong.
- **Old results still appear.** Run `ipconfig /flushdns` and restart the browser.
- **Only internal sites fail.** You probably replaced a required internal DNS server. Go back to automatic.
- **A VPN is active.** Disconnect it and test again.

To check the active address and adapter, see [how to find your IP address in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-find-ip-address-windows-11/).

## Common mistakes

- **Typing a DNS address into the Gateway box.** The gateway is your router, not the DNS provider. This mix-up breaks the connection.
- **Entering only an IPv4 server while IPv6 DNS stays active.** Set both if your network uses IPv6.

If a mapped drive stops resolving after the change, check [how to map a network drive](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/) and use your internal DNS again.

## Sources

- [Microsoft Support: Essential network settings and tasks in Windows](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows)
- [Microsoft Learn: Secure DNS Client over HTTPS](https://learn.microsoft.com/en-us/windows-server/networking/dns/doh-client-support)
- [Microsoft Learn: Set-DnsClientServerAddress](https://learn.microsoft.com/en-us/powershell/module/dnsclient/set-dnsclientserveraddress?view=windowsserver2025-ps)
- [Microsoft Learn: DNS client settings recommendations](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/best-practices-for-dns-client-settings)
