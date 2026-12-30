---
title: "How to Find Your Wi-Fi Password in Windows 11"
summary: "Find your Wi-Fi password in Windows 11: check the current network or a saved one in Settings, or export a profile with netsh from the command line."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "For the connected network, go to Start, Settings, Network & internet, Wi-Fi, open the network properties and select Show next to Wi-Fi network password."
  - "For a saved network you are not connected to, use Manage known networks on the Wi-Fi page."
  - "netsh wlan show profiles lists all saved wireless profiles on the PC."
  - "A profile export with key=clear contains the password in plain text only when you run it as a local administrator."
  - "An exported file can hold the password in clear text. Delete it right after use, and only export networks you may use."
faq:
  - q: "Where do I find the Wi-Fi password on Windows 11?"
    a: "Open Start, Settings, Network & internet, Wi-Fi. Select the properties entry with your network's name, then select Show next to Wi-Fi network password."
  - q: "Can I see the password of a network I am not connected to?"
    a: "Yes, if the PC has saved it. On the Wi-Fi settings page, select Manage known networks, pick the network and select Show next to Wi-Fi network password."
  - q: "Can Windows show the password of a network I never joined?"
    a: "No. These methods only read profiles that are saved on your PC. For a new network, ask the owner or check the router."
---
To find your Wi-Fi password in Windows 11, go to **Start** > **Settings** > **Network & internet** > **Wi-Fi**, select the **properties** entry with your network's name, then select **Show** next to **Wi-Fi network password**. For a saved network you are not using now, select **Manage known networks** on the Wi-Fi page first.

This only works for networks that your PC already knows. Use it only for your own network or one you are allowed to use, for example when you want to connect a phone or a second laptop. Do not pass on a work, school or guest password without permission.

## Show the password of the current network

These steps come from Microsoft's page on [finding your wireless network password](https://support.microsoft.com/en-us/help/4023501/windows-find-wireless-network-password):

1. Select **Start** > **Settings**.
2. Select **Network & internet** > **Wi-Fi**.
3. Select the **properties** entry that carries your network's name.
4. Next to **Wi-Fi network password**, select **Show**.

Type the password into the other device exactly as shown. Check capital letters and look-alike characters such as zero and the letter O.

## Show the password of a saved network

You do not need to be connected to the network.

1. Go to **Start** > **Settings** > **Network & internet** > **Wi-Fi**.
2. Select **Manage known networks**.
3. Select the network you need.
4. Select **Show** next to **Wi-Fi network password**.

If the network is not in the list, this PC has no saved profile for it.

## Use the command line

The command line is useful when you want to list all saved networks at once. Open Terminal or Command Prompt and run:

```
netsh wlan show profiles
```

Microsoft's [netsh wlan reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan) describes this as the list of all configured wireless network profiles.

To read a password, you can export one profile to a file. **Warning: with `key=clear`, the exported file contains the Wi-Fi password in clear text.** Anyone who can open the file can read it, so delete it right after use. Settings is the safer way for a single password.

Open the window as administrator, create a folder such as `C:\WiFiProfiles` (it must exist before the export), and run:

```
netsh wlan export profile name="YourNetwork" folder="C:\WiFiProfiles" key=clear
```

Replace `YourNetwork` with the profile name from the list. The reference says the XML file holds the key in plain text only if a local administrator runs the command. Otherwise the key is encrypted in the file. Open the XML file in Notepad and look for the key. In general experience, it sits in an element called `keyMaterial`.

**Delete the file when you are done** and empty the Recycle Bin. Do not leave it on a shared PC, in a synced folder or in an email.

## Which method to use

| Situation | Method |
| --- | --- |
| Connected to the network now | Wi-Fi properties in Settings |
| Network saved, but not connected | Manage known networks |
| List the names of all saved networks (no passwords) | netsh wlan show profiles |
| Need the password from a script | netsh wlan export profile as administrator |

## If it doesn't work

- **No Show button or no password:** The network may use a sign-in with a user name and password instead of one shared key. Ask your IT team.
- **The network is missing:** It was never saved on this PC, or someone removed it. Check a different device that still connects.
- **The password does not work on the other device:** The router password may have changed after your PC saved it. Look in the router settings or ask the person who manages the router.
- **You cannot get it from any PC:** In general experience, many home routers print the default key on a label, and you can change it in the router's admin page.

## Remove a network you no longer want

The same reference documents `netsh wlan delete profile name="YourNetwork"`. Be careful: the name can contain wildcard characters, and all matching profiles are removed. After that, you need the password again to reconnect.

If you are troubleshooting the connection itself, see [Wi-Fi not showing in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/wifi-not-showing-windows-11/).

## Common mistakes

- Confusing the Wi-Fi password with your Windows password or Microsoft account password. They are separate. For the sign-in side, see [Windows Hello PIN vs password](https://www.m365.fm/community/u/mirko-p/blog/windows-hello-pin-vs-password-which-is-more-secure/).
- Looking for the router's admin password on the Wi-Fi page. Windows only shows the network key.
- Leaving the exported XML file on the PC.

## Sources

- [Windows: find your wireless network password](https://support.microsoft.com/en-us/help/4023501/windows-find-wireless-network-password)
- [netsh wlan command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan)
