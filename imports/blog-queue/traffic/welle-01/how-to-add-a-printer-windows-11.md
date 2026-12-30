---
title: "How to Add a Printer in Windows 11 (USB, Wi-Fi, IP)"
summary: "How to add a printer in Windows 11: USB, network, wireless and Bluetooth printers, manual setup, PowerShell by IP address and the default printer."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "Open Settings, Bluetooth & devices, Printers & scanners and select Add device."
  - "Connect a USB printer first, and put a network printer on the same network as the PC."
  - "If the printer is not listed, choose Add a new device manually."
  - "PowerShell can create a port for a printer's IP address with Add-PrinterPort and then add the printer."
  - "Turn off Let Windows manage my default printer to choose the default yourself."
faq:
  - q: "How do I add a wireless printer in Windows 11?"
    a: "Turn on the printer and connect it to the same Wi-Fi network as your PC, using the printer's own menu. Then open Settings, Bluetooth & devices, Printers & scanners, select Add device and add your printer from the list."
  - q: "Why is my printer not showing up?"
    a: "Check that it is on and on the same network, or try another USB port. Restart the Print Spooler service and the printer. If it still does not appear, use Add a new device manually or install the software from the printer maker."
  - q: "How do I set a default printer in Windows 11?"
    a: "In Printers & scanners, turn off Let Windows manage my default printer. Then select the printer and choose Set as default."
---
To add a printer in Windows 11, turn it on, connect it by USB or to the same network as your PC, then open **Start** > **Settings** > **Bluetooth & devices** > **Printers & scanners** and select **Add device**. Wait for the list and select **Add device** next to your printer.

On a work PC, you may need IT approval or admin rights to add a printer. The steps are the same in Windows 11 Home and Pro.

## Choose your connection type

| Printer type | Prepare | Then |
|---|---|---|
| USB | Plug it in and turn it on | Check the list, or select **Add device** |
| Network or Wi-Fi | Put it on the same network | **Add device** |
| Bluetooth | Put it in discoverable mode | **Add device** |
| Not found | Know its address or share name | **Add a new device manually** |

## USB printer

1. Connect the cable and turn the printer on.
2. Open **Printers & scanners**.
3. Look for the printer in the list. It may already be there.
4. If not, select **Add device** next to **Add a printer or scanner**, then add it.

## Network or wireless printer

1. Turn the printer on.
2. Connect it to your network. For Wi-Fi, use the printer's menu and the same network as the PC.
3. Open **Printers & scanners** and select **Add device**.
4. Wait, then select **Add device** next to the printer.

In general experience, a guest network keeps devices separate, so use the main network.

## Bluetooth printer

Turn on the printer and make it discoverable. Then use **Add device** on the **Printers & scanners** page. If Bluetooth is off, switch it on under **Settings** > **Bluetooth & devices**.

## If the printer is not listed

Select **Add a new device manually** next to the message that your printer is not listed. The **Add Printer** window opens. Follow the choices that match your setup, such as a network address or a shared printer. Have the printer's IP address ready. Most printers show it in their network menu.

## Add a printer by IP address with PowerShell

This is useful for admins. Open PowerShell as administrator. First create a port for the printer's address:

```powershell
Add-PrinterPort -Name "IP_192.168.1.50" -PrinterHostAddress "192.168.1.50"
```

Then add the printer and point it to that port:

```powershell
Add-Printer -Name "Office printer" -DriverName "Your driver name" -PortName "IP_192.168.1.50"
```

Replace the address and names. In general experience, the driver must already be installed on the PC, so install the maker's driver first. Run `Get-PrinterDriver -Name *` to see the exact names. Give the printer a fixed address in your router, so the port stays valid.

## Set the default printer

1. On **Printers & scanners**, find **Let Windows manage my default printer**.
2. Turn it off.
3. Select your printer and choose **Set as default**.

When the option is on, Windows uses the last printer you used as the default.

## Remove a printer

Select the printer in the list and choose **Remove**. Note special print settings first, because you may need to set them again.

## Print a test page

Print a short document before you rely on the printer. Check the paper size and whether it prints on both sides. If the output is wrong, open the printer's settings and the maker's app. Many features, such as trays or scanning, may need the maker's software.

In an office where the same PC also uses shared folders, you may want to set up [a mapped network drive](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/) at the same time.

## If the printer doesn't print

- Restart the printer and the PC.
- Press **Windows key + R**, run `services.msc`, and restart **Print Spooler**.
- Run the printer troubleshooter in the **Get Help** app.
- Install the current driver or app from the printer maker.
- Check USB cables and ports.

If the printer is added but shows as offline, follow [printer offline in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/printer-offline-windows-11-fix/).

## Common mistakes

- Adding the same printer several times, then printing to the wrong one.
- Downloading drivers from third-party sites.

## Sources

- [Add or install a printer in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/printer/add-or-install-a-printer-in-windows)
- [Set a default printer in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/printer/set-a-default-printer-in-windows)
- [Add-PrinterPort (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/printmanagement/add-printerport?view=windowsserver2025-ps)
- [Add-Printer (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/printmanagement/add-printer?view=windowsserver2025-ps)
- [Fix printer not found and printer not recognized errors in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/printer/fix-printer-not-found-and-printer-not-recognized-errors-in-windows)
