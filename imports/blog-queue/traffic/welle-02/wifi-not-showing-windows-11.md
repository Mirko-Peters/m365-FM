---
title: "Wi-Fi Not Showing in Windows 11: How to Fix It"
summary: "Wi-Fi not showing in Windows 11? Check airplane mode and the adapter, restart the router, fix band settings and reset the network as a last step."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Check the Wi-Fi switch, airplane mode and any physical wireless key first."
  - "If other devices see the network but your PC does not, check the adapter's band support and settings."
  - "If the Wi-Fi option is missing, enable the adapter in Device Manager and restart the WLAN AutoConfig service."
  - "The netsh and ipconfig reset commands need an administrator command prompt."
  - "Network reset is the last step. VPN software and Hyper-V switches may need to be set up again."
faq:
  - q: "Why is my Wi-Fi network not showing on Windows 11?"
    a: "Wi-Fi or airplane mode may be set wrong, the router may need a restart, or the PC's adapter may not support the router's frequency band. Check whether a phone sees the network. If it does, focus on the PC."
  - q: "How do I fix a missing Wi-Fi option in Windows 11?"
    a: "Open Device Manager, expand Network adapters and enable the wireless adapter if it is disabled. Then run services.msc and restart the WLAN AutoConfig service. If no wireless adapter is listed, install the driver from the PC maker."
  - q: "Does network reset delete my saved Wi-Fi passwords?"
    a: "Expect to set up your connections again. Note your Wi-Fi password before you start. Microsoft also says VPN software and virtual switches may need to be reinstalled, and network profiles may return to public."
---
If Wi-Fi is not showing in Windows 11, check that **Wi-Fi** is on under **Settings** > **Network & internet** > **Wi-Fi**, turn **Airplane mode** off and restart the PC and router. If the whole Wi-Fi option is missing, enable the wireless adapter under **Network adapters** in **Device Manager**.

First decide which problem you have. Is one network missing from the list, or is the whole Wi-Fi option missing? The fixes differ.

## Quick checks

1. Turn on the laptop's physical wireless switch or key, if it has one.
2. Go to **Settings** > **Network & internet** > **Airplane mode** and make sure it is off.
3. Confirm **Wi-Fi** is on.
4. Restart the PC with **Start** > **Power** > **Restart**.
5. Check with a phone or second laptop whether the network is visible.

If your phone can't see the network either, restart the router. Unplug the router, then the modem. Wait about 30 seconds. Plug in the modem first, wait until its lights are steady, then plug in the router. If the router and modem are one device, restart it once.

## One network is missing

If other networks appear, your adapter works.

- **Check the band.** Routers often use 2.4 GHz and 5 GHz. Older adapters may support only 2.4 GHz. If both networks exist, try the other one.
- **Check adapter settings.** In **Device Manager**, expand **Network adapters**, open your adapter's **Properties** and the **Advanced** tab. Look at **Wireless Mode** or **Band** and make sure your network's frequency is allowed. The names depend on the driver.
- **Forget an old profile.** Under **Settings** > **Network & internet** > **Wi-Fi** > **Manage known networks**, select the network and choose **Forget**. Then connect again. You need the password for this. To look it up first, see [how to find the Wi-Fi password in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-find-wifi-password-windows-11/).

## Refresh the list

Select the network, sound or battery icon on the taskbar, then **Manage Wi-Fi connections**. Use **Refresh network list** to scan again. A network that has just been switched on can take a moment to appear.

## The Wi-Fi option is missing

1. Open **Device Manager** and expand **Network adapters**.
2. If the wireless adapter is disabled, right-click it and select **Enable device**.
3. Press **Windows key + R**, type `services.msc` and press **Enter**.
4. Find **WLAN AutoConfig** and restart it.

If no wireless adapter is listed, install the driver from the website of your PC or adapter maker. You may need a cable or a phone to download it. Also run **Settings** > **Windows Update** > **Check for updates**.

## Reset the network with commands

Open **Command Prompt** with **Run as administrator**, then run these one at a time:

```
netsh winsock reset
netsh int ip reset
ipconfig /release
ipconfig /renew
ipconfig /flushdns
```

Restart afterwards. If you use a fixed IP address, write it down first.

## Reinstall the adapter

Download the driver from the maker first. Without it you may have no connection.

1. In **Device Manager** > **Network adapters**, select the wireless adapter.
2. Choose **Uninstall device** and check **Attempt to remove the driver for this device**.
3. Select **Uninstall**, then restart.

## Network reset, the last step

1. Go to **Start** > **Settings** > **Network & internet** > **Advanced network settings**.
2. Select **Network reset**, then **Reset now** and **Yes**.

This removes your network adapters and their settings, then installs them again with defaults. The PC restarts, so save your work first. Note passwords and VPN settings before you start. Afterwards you may need to reinstall VPN software or Hyper-V virtual switches. Network profiles can return to public.

## If Wi-Fi keeps disappearing

Open the adapter's **Properties** > **Power Management** tab and clear **Allow the computer to turn off this device to save power**. Not every adapter shows this tab.

If the network connects but pages do not load, the problem is different. Check whether manual proxy settings are on, and whether your IP address starts with 169.254. Such an address means the PC did not get one from the router.

## After you are connected

Test a web page and any network drive you use. A drive that does not reconnect can be added again with the steps in [how to map a network drive](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/).

## Common mistakes

- Running network reset before restarting the router.
- Assuming the PC is at fault when no device can see the network.

## Sources

- [Fix Wi-Fi connection issues in Windows (Microsoft Support)](https://support.microsoft.com/help/10741)
- [Connect to a Wi-Fi network in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/connect-to-a-wi-fi-network-in-windows)
