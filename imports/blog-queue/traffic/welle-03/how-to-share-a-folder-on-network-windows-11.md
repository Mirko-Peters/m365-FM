---
title: "How to Share a Folder on a Network in Windows 11"
summary: "Share a folder on a network in Windows 11 with Give access to, open it from another PC, stop sharing, and fix discovery and permission problems."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Right-click the folder, select Show more options, then Give access to, then Specific people."
  - "To stop sharing, use Give access to and choose Remove access."
  - "Both PCs should be on the same network, with the Wi-Fi profile set to Private and network discovery and file and printer sharing turned on."
  - "Share with named people, start with Read permission, and leave password protected sharing and the firewall turned on."
  - "Map a network drive from This PC if you use the shared folder often."
faq:
  - q: "How do I share a folder on my network in Windows 11?"
    a: "Right-click the folder, select Show more options, choose Give access to and then Specific people. Add the person or account, then finish the dialog."
  - q: "Why can't the other PC see my shared folder?"
    a: "Check that both PCs are on the same network, the network profile is Private, and network discovery and file and printer sharing are on. Also check the four discovery services listed in Microsoft's troubleshooting section."
  - q: "How do I stop sharing a folder?"
    a: "Right-click the folder, select Show more options, choose Give access to and then Remove access."
---
To share a folder on a network in Windows 11, right-click the folder, select **Show more options**, choose **Give access to** and then **Specific people**. Pick who gets access and confirm. Both PCs need to be on the same network, with network discovery and file and printer sharing turned on.

These steps are for sharing between PCs in a home or small office. For company files, a managed service is usually the better place.

## Prepare the network

Microsoft's article on [file sharing over a network in Windows](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows) lists these settings:

1. Update Windows on every PC involved.
2. Connect all computers to the same network.
3. Set the Wi-Fi network profile to **Private**.
4. Select **Start** > **Settings**, search for **manage advanced sharing settings** and open it.
5. Under **Private networks**, turn on **Network discovery** and **File and printer sharing**.

Use the Private profile only for networks you trust. Do not turn on sharing on a public hotspot.

## Share the folder

1. Open File Explorer and find the folder.
2. Right-click it (or press and hold) and select **Show more options**.
3. Select **Give access to** > **Specific people**.
4. Choose a user. **Everyone** gives all network users access, so avoid it unless you know every device on the network.
5. Set the permission level. Start with **Read**.
6. Finish the dialog and note the network path it shows.

When Windows asks, the other person signs in with the name and password of the account you added. In general experience, this account must exist on the sharing PC, and a Windows Hello PIN does not work here.

## Open the folder from the other PC

In File Explorer, click the address bar, type `\\ComputerName\ShareName` and press **Enter**. You find the computer name in **Settings** > **System** > **About**.

To check what your own PC shares, type `\\localhost` in the address bar. Microsoft notes that this shows your whole user profile folder, which does not mean everything in it is shared.

For regular use, give the folder a drive letter:

1. In File Explorer, open **This PC**.
2. Open the **More** menu and select **Map network drive**.
3. Pick a drive letter and enter the folder path.
4. Choose whether to reconnect at sign-in, then finish.

The full walkthrough is in [how to map a network drive in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/).

## Stop sharing

1. Right-click the folder and select **Show more options**.
2. Select **Give access to** > **Remove access**.

## Command line option

The [net share command](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/hh750728(v=ws.11)) can manage shares. Open Command Prompt as administrator before you create or remove a share. The page is older server documentation, so test the commands first.

| Task | Command |
| --- | --- |
| List shares | `net share` |
| Create a share | `net share Data=C:\Data /grant:UserName,read` |
| Remove a share | `net share Data /delete` |

The `/grant` option accepts read, change or full. Deleting a share stops the sharing. In general experience, the files stay on disk, and NTFS permissions on the folder still apply in addition to share permissions.

## If it doesn't work

1. **Check the network.** Both PCs must be on the same network and profile type Private. Guest Wi-Fi may block devices from seeing each other.
2. **Try the IP address** instead of the name, such as `\\192.168.1.20\Data`. You can [find the IP address in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-find-ip-address-windows-11/). If the IP works but the name does not, the cause is probably a name or discovery problem.
3. **Check the sign-in.** Use the name and password of an account on the sharing PC, and check that this account has access to the folder.
4. **Check discovery services.** Press **Windows logo key + R**, type `services.msc` and select **OK**. Open **Properties** for Function Discovery Provider Host, Function Discovery Resource Publication, SSDP Discovery and UPnP Device Host. Start each one that is not running and set **Startup type** to **Automatic**.

Microsoft's article also lists turning off **password protected sharing**. You do not need this when people sign in with an account, and we do not recommend it: people on the network could then open shares without a password. Do not turn off the Windows firewall to make sharing work either.

## Common mistakes

- Sharing a whole drive or your user profile instead of one folder.
- Giving **Everyone** write access on a network with unknown devices.
- Expecting access while the sharing PC is asleep or off.
- Changing several settings at once, so you cannot tell which one fixed it.

For access from outside your home, do not open file sharing to the internet. A cloud service such as [OneDrive](https://www.m365.fm/community/u/mirko-p/blog/onedrive-basics-sign-in-sync-share-restore-files/) is the safer choice.

## Sources

- [File sharing over a network in Windows](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows)
- [Net share command](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/hh750728(v=ws.11))
