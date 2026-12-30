---
title: "How to Find Your IP Address in Windows 11"
summary: "Find your IP address in Windows 11 in Settings, with ipconfig or PowerShell, and learn the difference between your local IP and your public IP address."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "Open Settings, Network & internet, select your Wi-Fi or Ethernet connection and read the IPv4 address."
  - "In Command Prompt or Terminal, ipconfig /all shows the full configuration of all adapters."
  - "PowerShell Get-NetIPConfiguration lists addresses and DNS servers for connected interfaces."
  - "The address shown in Windows is usually your local one, not the public address websites see."
faq:
  - q: "How do I find my IP address in Windows 11?"
    a: "Open Settings, select Network & internet, then select Wi-Fi and your network, or Ethernet. The address is next to IPv4 address."
  - q: "What is the command to show my IP address?"
    a: "Type ipconfig in Command Prompt or Terminal. Add /all to see details for every adapter. In PowerShell, Get-NetIPConfiguration gives a short overview."
  - q: "How do I find my public IP address?"
    a: "Windows settings show the address inside your network. You see the public address on your router's status page or on a website that reports the address it sees (general experience)."
---
Windows 11 shows your IP address in **Settings**. Select **Network & internet**, then **Wi-Fi** and your network, or **Ethernet**. Read the value next to **IPv4 address**. You can also open Command Prompt and type **ipconfig**. This is your address on the local network.

## Find the IP address in Settings

1. Select **Start**, then **Settings**.
2. Select **Network & internet**.
3. Select **Wi-Fi**, then your connected network. For a cable, select **Ethernet**.
4. Look for **IPv4 address**.

## Use ipconfig

1. Press **Windows key + X** and open **Terminal**, or search for **Command Prompt**.
2. Type:

```
ipconfig
```

3. Find your active adapter and read the **IPv4 Address** line.

For more detail, run:

```
ipconfig /all
```

This shows the full TCP/IP configuration for all adapters, including virtual ones. Choose the adapter you are using. The **Default Gateway** is normally your router.

## Use PowerShell

```
Get-NetIPConfiguration
```

Without parameters, it shows the connected, non-virtual interfaces, with IP addresses and DNS servers. Add `-All` to include virtual, loopback and disconnected ones. To list only IPv6 addresses, use `Get-NetIPAddress -AddressFamily IPv6`.

## Which address is which

This table is general networking knowledge.

| Address | What it is |
|---|---|
| 192.168.x.x, 10.x.x.x, 172.16 to 172.31 | Private address in your network |
| 169.254.x.x | The PC got no address from a server |
| 127.0.0.1 | The PC itself |
| Public IP | What websites see, shared by your whole network |

## Get a new address

If your connection has a stale or wrong address and it is assigned automatically (DHCP), release and renew it:

```
ipconfig /release
ipconfig /renew
```

The first command drops the current address, so the connection stops until the second command succeeds. Do not run it over a remote session, because you can lose access.

If names do not resolve even though the address looks fine, clear the DNS cache with `ipconfig /flushdns`, or see [how to change the DNS server](https://www.m365.fm/community/u/mirko-p/blog/how-to-change-dns-server-windows-11/).

## Change or fix the address

For a printer or a home server, a fixed address can help. **Warning:** wrong manual values cut the PC off from the network. Write down the current values from `ipconfig /all` first, and do not do this over a remote session.

1. For Wi-Fi, select **Wi-Fi**, **Manage known networks** and your network. For a cable, select **Ethernet**.
2. Next to **IP assignment**, select **Edit**, choose **Manual** and turn on **IPv4**.
3. Enter IP address, subnet mask, gateway and DNS. Choose an address that no other device uses.
4. Select **Save**.

To go back, select **Edit** again and choose **Automatic (DHCP)**.

## Why you might need it

You need the local address to reach a device inside your home or office network, for example with Remote Desktop, a printer or a file share. You need the public address for things outside your network, such as an allow list that an IT team maintains.

An address that is assigned automatically can change, so check it again if a connection stops working (general experience).

If several addresses appear, use the adapter that has a default gateway. Virtual adapters from VPN or virtual machine software can make the list confusing. Send the output of `ipconfig /all` only to people you trust, because it describes your network.

## If it doesn't work

- **The address starts with 169.254.** Check the cable or Wi-Fi password, then restart the router and the PC.
- **No adapter appears.** Check the device and driver in Device Manager.
- **You need the address for remote access.** See [how to enable Remote Desktop in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/enable-remote-desktop-windows-11/).
- **A network drive fails.** Check the server name and address, see [how to map a network drive](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/).

## Common mistakes

- **Reading a virtual adapter.** VPN, Hyper-V and similar adapters have their own addresses.
- **Sharing the wrong address.** Another device in your home needs the local address, not the public one.

## Sources

- [Microsoft Support: Essential network settings and tasks in Windows](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows)
- [Microsoft Learn: ipconfig](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig)
- [Microsoft Learn: Get-NetIPConfiguration](https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netipconfiguration?view=windowsserver2025-ps)
