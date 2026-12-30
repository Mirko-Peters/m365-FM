---
title: "Printer Offline in Windows 11: How to Get It Back Online"
summary: "Printer offline in Windows 11? Restart the printer, check the network, clear the queue, restart the Print Spooler and add the printer again."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Turn the printer off, unplug it for 30 seconds, then turn it on and check it is on the same network as the PC."
  - "Set the right printer as default, so jobs don't go to an old entry."
  - "Cancel all jobs in the print queue, then restart the Print Spooler service."
  - "If the queue stays stuck, stop the spooler, delete the files in its folder and start it again."
  - "Removing and adding the printer again often fixes a broken entry."
faq:
  - q: "Why does my printer say offline when it is on?"
    a: "The PC cannot reach the printer as it is set up. The printer may be on another Wi-Fi network, a stuck job may block the queue, or the spooler service may have a problem. You may also be printing to an old copy of the printer."
  - q: "How do I clear a stuck print queue in Windows 11?"
    a: "Open Settings, Bluetooth & devices, Printers & scanners, select the printer, open the print queue and cancel all jobs. If jobs remain, stop the Print Spooler service, delete the files in the spool PRINTERS folder and start the service again."
  - q: "Is it safe to restart the Print Spooler?"
    a: "Yes. It is the Windows service that handles printing. Jobs that are waiting may be interrupted, so you may need to send them again."
---
To fix a printer that is offline in Windows 11, turn the printer off, unplug it for 30 seconds and turn it on again. Check that it is on the same network as your PC. Then open **Settings** > **Bluetooth & devices** > **Printers & scanners**, cancel all jobs in the print queue and restart the **Print Spooler** service.

## 1. Check the printer

- Turn it off, unplug it for 30 seconds and turn it on again.
- Look at its display for errors, paper jams or empty trays.
- For Wi-Fi printers, check the network name in the printer menu. It must match the network of your PC.
- For USB printers, try another cable or port.

## 2. Use the right printer

Windows can keep several entries for the same device.

1. Open **Start** > **Settings** > **Bluetooth & devices** > **Printers & scanners**.
2. Turn off **Let Windows manage my default printer** if you want to choose.
3. Choose your printer and select **Set as default**.

With the automatic option on, Windows uses the printer you used last as the default.

## 3. Clear the queue

1. In **Printers & scanners**, select the printer.
2. Select **Open print queue**.
3. Open the **...** menu and select **Cancel all**. If you don't see it, right-click each job and select **Cancel**.

## 4. Restart the Print Spooler

1. Search the taskbar for **services** and open **Services**.
2. Right-click **Print Spooler** and select **Restart**.

### Jobs still stuck?

This deletes all waiting print jobs. You need administrator rights.

1. In **Services**, double-click **Print Spooler**, select **Stop** and **OK**.
2. In the taskbar search, enter `%WINDIR%\system32\spool\printers` and open the folder.
3. Delete the files inside. Do not delete the folder.
4. In **Services**, start **Print Spooler** again and set the startup type to **Automatic**.

## 5. Run the troubleshooter

Open the **Get Help** app and run the printer troubleshooter. You can do this safely at any point.

## 6. Remove and add the printer again

1. In **Printers & scanners**, select the printer, then **Remove** and **Yes**.
2. Make sure the printer is on and connected.
3. Next to **Add a printer or scanner**, select **Add device**.

Your default choice and print preferences may be lost, so note special settings first. The full process is in [how to add a printer in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-add-a-printer-windows-11/).

## 7. Update the driver

Get the current driver from the printer maker. In **Device Manager**, you can also expand **Printers**, right-click the printer and select **Update driver**.

## Where to look

| What you see | Likely place to start |
|---|---|
| Offline after router change | Printer's Wi-Fi setup |
| One job blocks all others | Queue and spooler |
| Offline on one PC only | Remove and add again |
| Offline on all devices | Printer or network |

## If it keeps going offline

A printer that gets a new IP address from the router can lose contact with a fixed port entry. This is general network experience. Reserving an address for the printer in the router can help. The printer menu usually shows its current address, so you can compare it with the port that Windows uses.

In an office, a shared or managed printer may depend on a print server. If colleagues have the same problem, contact IT before you change your PC.

## Test the result

Print a small test page from a simple app such as Notepad. If that works but one program does not, the problem is in that program, not in the printer connection. Check which printer the program has selected in its print dialog.

If your office PC also lost access to shared folders, the network connection is the likely cause. See [how to map a network drive](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/) once the connection is back.

## Common mistakes

- Sending the same job again and again, which only fills the queue.
- Deleting spool files while the service is still running.
- Reinstalling Windows components when the printer is only connected to the guest Wi-Fi.

## Sources

- [Troubleshooting offline printer problems in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows)
- [Fix printer connection and printing problems in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/printer/fix-printer-connection-and-printing-problems-in-windows)
- [Set a default printer in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/printer/set-a-default-printer-in-windows)
- [Fix printer not found and printer not recognized errors in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/printer/fix-printer-not-found-and-printer-not-recognized-errors-in-windows)
