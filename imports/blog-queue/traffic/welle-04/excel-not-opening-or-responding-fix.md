---
title: "Excel Not Opening or Not Responding: How to Fix It"
summary: "Excel not opening, freezing or showing Not Responding? Start it with excel /safe, turn off add-ins, check startup folders and repair Office."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, microsoft-365-apps]
keypoints:
  - "Start Excel in safe mode with Excel /safe in the Run box to see whether an add-in or startup file is the cause."
  - "If safe mode works, turn off COM add-ins and turn them back on one at a time."
  - "Check the XLStart folder for a workbook that loads at startup."
  - "Update Office, then repair it with Quick Repair or Online Repair."
  - "If only one file fails, use Open and Repair on that workbook."
faq:
  - q: "How do I get Excel out of safe mode?"
    a: "Close Excel and start it normally. If it still opens in safe mode or offers it, the cause is not fixed yet, so continue with add-ins and startup files."
  - q: "Why does Excel open a blank screen when I double-click a file?"
    a: "Possible causes include a hidden workbook window, a wrong file association or an add-in. Start with View, Unhide, then check which app opens the file type."
  - q: "What should I do if only one Excel file will not open?"
    a: "Use File, Open, select the file, choose the arrow next to Open and then Open and Repair. Work on a copy of the file."
---
Start Excel in safe mode if it does not open or shows **Not Responding**: press **Windows key + R**, type **excel /safe** and select **OK**. If it works there, turn off add-ins and check startup files. If it fails there too, update and repair Office. These steps are for Excel on Windows.

Before you close a frozen window, wait a moment and look at the status bar at the bottom. Excel may still be busy with a long task. If you end Excel by force, you can lose changes that are not saved.

| Symptom | Start with |
|---|---|
| Excel freezes or crashes at startup | Safe mode and add-ins |
| Only one file causes problems | Open and Repair |
| Excel opens, but the window is blank | View, Unhide |
| Every file and safe mode fail | Update and repair Office |

## Start Excel in safe mode

1. Press **Windows key + R**.
2. Type `excel /safe` and select **OK**.

There must be a space before `/safe`. You can also hold **Ctrl** while you double-click the Excel shortcut and select **Yes** when you are asked about safe mode.

If Excel runs well in safe mode, go to the add-in steps. If it does not, skip to updates and repair.

## Turn off add-ins

If Excel only opens in safe mode, do these steps there.

1. Select **File** > **Options** > **Add-Ins**.
2. In the **Manage** list, choose **COM Add-ins** and select **Go**.
3. Clear all check boxes and select **OK**.
4. Close Excel and start it normally.

If the problem is gone, turn the add-ins back on one at a time and restart Excel after each one. The add-in that brings the problem back is the cause. Repeat with **Excel Add-ins** in the Manage list if needed.

## Check the startup folders

Excel opens every file in its startup folders when it starts. A damaged file there can stop Excel from starting.

1. Go to **File** > **Options** > **Trust Center** > **Trust Center Settings** > **Trusted Locations**.
2. Note the path of the **XLStart** folder.
3. Close Excel and move the files from that folder to another place.

Also check **File** > **Options** > **Advanced**. Under **General**, look at the box **At startup, open all files in**. If it points to a folder, move those files out too. Put the files back one at a time to find the damaged one. Do not delete any file before you know which one causes the problem.

## Fix a blank Excel window

If double-clicking a file starts Excel but shows an empty screen:

1. On the **View** tab, select **Unhide**. Pick your workbook if it is listed, then select **OK**.
2. Minimize and restore the Excel window.
3. Check the file type: right-click the file, select **Properties**, and on the **General** tab use **Change** to make sure Excel opens it.

## Open and repair one damaged file

Make a copy of the file first.

1. In Excel, select **File** > **Open** and go to the folder.
2. Select the workbook.
3. Select the arrow next to the **Open** button, then **Open and Repair**.
4. Choose **Repair**. If that fails, choose **Extract Data** to save values and formulas.

If the file is stored on a network share or in a synced folder, copy it to a local drive and open the copy. This shows whether the location is the problem. If you lost changes, see [how to recover an unsaved Excel file](https://www.m365.fm/community/u/mirko-p/blog/recover-unsaved-excel-file/).

## Update and repair Office

Save your work and close all Office apps first. The repair covers the whole Office suite, not only Excel, and you may need to restart the computer.

1. Install the latest Office and Windows updates.
2. Open Windows **Settings** > **Apps** and go to the list of installed apps.
3. Find your Office or Microsoft 365 entry and select **Modify**. In Windows 11, this is usually behind the three dots next to the entry (in general experience).
4. Choose **Quick Repair** first, because it is faster. If the problem stays, run **Online Repair**, which is more thorough.

## Look at heavy workbooks

A slow file can make Excel look broken. Common causes are formulas that refer to entire columns, very many shapes or hidden objects, and too many styles or defined names. To test whether calculation is the problem, set **Formulas** > **Calculation Options** to **Manual**. Set it back to **Automatic** afterwards, as described in [formulas not calculating](https://www.m365.fm/community/u/mirko-p/blog/excel-formulas-not-calculating-fix/).

## If it doesn't work

- Do a clean boot of Windows to find a conflicting background program.
- Test another default printer, such as Microsoft XPS Document Writer. Printer drivers can cause problems.
- Check for antivirus integration with Excel and update the antivirus software. Do not switch protection off: changed antivirus settings can leave the PC open to attack.
- Contact Microsoft Support.

## Common mistakes

- Reinstalling Office before testing safe mode.
- Editing the registry without a backup. The steps above do not need it.

## Sources

- [Excel not responding, hangs, freezes or stops working (Microsoft Support)](https://support.microsoft.com/en-us/excel/excel-not-responding-hangs-freezes-or-stops-working)
- [Open Office apps in safe mode on a Windows PC (Microsoft Support)](https://support.microsoft.com/Office/lifecycle/open-office-apps-in-safe-mode-on-a-windows-pc)
- [Excel opens a blank screen when you double-click a file (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/microsoft-365-apps/excel/excel-opens-blank)
- [Repair a corrupted workbook (Microsoft Support)](https://support.microsoft.com/en-us/excel/repair-a-corrupted-workbook)
- [Repair an Office application (Microsoft Support)](https://support.microsoft.com/en-us/office/lifecycle/repair-an-office-application)
