---
title: "How to Flush DNS in Windows 11 (ipconfig /flushdns)"
summary: "Flush DNS in Windows 11 with ipconfig /flushdns or Clear-DnsClientCache, check the cache first, and know what to try if the website still fails."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "Open Command Prompt or Terminal and run ipconfig /flushdns to reset the DNS client resolver cache."
  - "In PowerShell, Clear-DnsClientCache does the same job."
  - "ipconfig /displaydns shows what is in the cache, including entries preloaded from the Hosts file."
  - "Flushing removes cached and negative entries. It does not change your DNS server or edit the Hosts file."
  - "If the problem stays, test another device, check the DNS server and only then renew the IP address."
faq:
  - q: "How do I flush DNS on Windows 11?"
    a: "Open Start, type cmd, open Command Prompt and run ipconfig /flushdns. In PowerShell you can run Clear-DnsClientCache instead."
  - q: "Is it safe to flush the DNS cache?"
    a: "Yes. It only discards cached lookups. Windows asks the configured DNS servers again the next time you open a site."
  - q: "Why does a website still fail after flushing DNS?"
    a: "The cause may be elsewhere: the DNS server itself, a Hosts file entry, the browser's own cache, a proxy or VPN, or a problem at the website."
---
You can flush DNS in Windows 11 with one command. Open **Start**, type **cmd**, open **Command Prompt** and run **`ipconfig /flushdns`**. Windows empties its DNS resolver cache and asks your DNS server again on the next lookup. In PowerShell, **`Clear-DnsClientCache`** does the same.

A flush is useful when a website moved to a new address, when a lookup failed earlier and Windows remembers the failure, or after you changed your DNS server.

## Flush DNS with Command Prompt

1. Select **Start** and type `cmd`.
2. Open **Command Prompt**. If you get an access error, right-click it and choose **Run as administrator**.
3. Type the following and press **Enter**:

```
ipconfig /flushdns
```

Microsoft's [ipconfig reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) says this flushes and resets the DNS client resolver cache. It also discards negative entries, which are remembered failed lookups, and other entries that were added dynamically.

## Flush DNS with PowerShell

Open Terminal or PowerShell and run:

```
Clear-DnsClientCache
```

The [Clear-DnsClientCache documentation](https://learn.microsoft.com/en-us/powershell/module/dnsclient/clear-dnsclientcache) states that it deletes the contents of the DNS client cache and is equivalent to `ipconfig /flushdns`. It suits scripts and remote management, since it accepts a CIM session.

## Look at the cache before you flush

Run this command:

```
ipconfig /displaydns
```

This lists the resolver cache, including recently resolved records and entries preloaded from the local Hosts file. The list can be long. To save it, run `ipconfig /displaydns > dns.txt` and open the file.

This helps you see whether Windows holds an old address for the site. If the wrong address comes from the Hosts file, a flush will not remove it, because the file is read into the cache again. In general experience, the Hosts file is in `C:\Windows\System32\drivers\etc`, and you need administrator rights to edit it.

## Related commands

| Command | What it does |
| --- | --- |
| `ipconfig /flushdns` | Empties the DNS resolver cache |
| `ipconfig /displaydns` | Shows the cache |
| `ipconfig /registerdns` | Starts dynamic registration of this PC's names and addresses |
| `ipconfig /release` | Drops the DHCP address |
| `ipconfig /renew` | Requests a DHCP address again |
| `ipconfig /all` | Shows the full network configuration |

`/release` disconnects adapters that get their address automatically until you renew. Do not run it in a remote session, or you may lose the connection. `/renew` only works on adapters that obtain an address automatically.

## If it doesn't work

Work from the simplest check to the bigger change:

1. **Restart the browser.** In general experience, browsers keep their own cache, so close all windows and try a private window.
2. **Test another device** on the same network. If it fails too, the cause is probably the router, the DNS server or the website.
3. **Check which DNS server you use** with `ipconfig /all`. To try another one, follow [how to change the DNS server in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-change-dns-server-windows-11/). On a work PC, ask IT first, because company names may only resolve on company DNS.
4. **Check VPN and proxy settings.** They can send lookups somewhere else.
5. **Renew the address** with `ipconfig /release` followed by `ipconfig /renew`. This interrupts the network connection, so save online work first and do not do it in a remote session.

If you want to connect to a network share and the name does not resolve, the steps to [map a network drive](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/) may help once the lookup works.

## When to use which step

A flush is the right first step when only your PC shows the old or failed result. If every device on the network shows it, the cache on your PC is not the cause. If only one name fails while others work, compare the answer on a second network, such as a phone hotspot.

For a support ticket, note the website name, the exact error, the time and what `ipconfig /all` shows as DNS server. This saves your IT team several questions.

## Common mistakes

- Mistyping the switch. It is `/flushdns`, with a forward slash and no spaces inside it.
- Expecting the flush to change your DNS server. It only clears remembered answers.
- Forgetting that the router may cache answers too.

## Sources

- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig)
- [Clear-DnsClientCache](https://learn.microsoft.com/en-us/powershell/module/dnsclient/clear-dnsclientcache)
