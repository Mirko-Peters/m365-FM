---
title: "Intune Stale Devices: How to Clean Them Up Automatically"
summary: "Clean up Intune stale devices with a device cleanup rule set to 30–270 days, then disable and delete the leftover Microsoft Entra ID records separately."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [intune, entra-id, device-compliance, azure-automation, microsoft-graph-powershell, windows-autopilot]
video: JR90watk0U0
video_title: "Mastering Intune at Scale: Stop Configuration Drift with Azure"
video_date: 2026-12-31
keypoints:
  - "An Intune device cleanup rule hides devices that haven't checked in for a period you set between 30 and 270 days."
  - "A cleanup rule doesn't wipe or retire anything, and it doesn't touch the device record in Microsoft Entra ID."
  - "Microsoft recommends disabling a stale Entra device for a grace period first, because a deleted device can't be recovered."
  - "Deleting an Entra device also deletes the BitLocker recovery keys stored on it, so back them up first."
  - "In application-only calls, Microsoft Graph can't disable non-Windows devices. It can update only their extension attributes."
faq:
  - q: "Can a device come back after a cleanup rule has hidden it?"
    a: "Yes. If the device checks in before its Intune device certificate expires, it reappears in the admin center. After the certificate has expired, the device must be enrolled again."
  - q: "How do I see which devices a cleanup rule removed?"
    a: "Open the Intune audit logs and filter by the activity name that starts with Device set to be hidden from admin by Device Cleanup Rule. The rule's name appears in brackets. Before you create a rule, Preview affected devices shows what it would hide."
  - q: "Which role do I need to clean up stale devices?"
    a: "The Intune Administrator role covers cleanup rules in Intune and device updates in Microsoft Entra ID. For Entra ID alone, Cloud Device Administrator is enough. A custom Intune role needs the update permissions for Managed Device Cleanup Rules and Settings, plus read access to managed devices."
  - q: "Can Security Copilot clean up stale devices for me?"
    a: "Not anymore. Microsoft retired the Device Offboarding Agent and removed it from the Intune admin center on June 1, 2026. Use cleanup rules in Intune and your own process for the Entra ID records."
---

To clean up Intune stale devices automatically, create a device cleanup rule under **Devices** > **Device cleanup rules** and choose a limit between 30 and 270 days without a check-in. The rule only hides the records in Intune. The matching device objects in Microsoft Entra ID stay, so you have to disable and later delete them separately.

## What counts as a stale device in Intune and Entra ID?

A stale device is one that hasn't contacted the service for longer than the period you define. Intune and Entra ID measure this differently:

| | Intune | Microsoft Entra ID |
|---|---|---|
| Date used | Last check-in | `ApproximateLastSignInDateTime` |
| Built-in cleanup | Device cleanup rules | None documented; Microsoft provides PowerShell examples |
| Result | Record is hidden | Device is disabled, then deleted |
| Reversible | Yes, until the device certificate expires | Disabling yes, deleting no |

The Entra date isn't exact. It's updated only when the stored value is more than about 14 days old, with a variance of five days. Microsoft therefore says you shouldn't treat anything younger than 21 days as stale. Some active devices even have no date at all.

### How do you find stale devices?

In Intune, start creating a cleanup rule and select **Preview affected devices**. It shows which devices the rule would hide. For Entra ID, use the script further down.

## How do you clean up stale devices in Intune automatically?

Use a device cleanup rule. It runs on a schedule, and you can create one per platform.

1. In the Microsoft Intune admin center, select **Devices**.
2. Under **Organize devices**, select **Device cleanup rules** > **Create**.
3. Enter a name and choose the platform.
4. Under **Remove devices that haven't checked in for this many days**, enter a number from 30 to 270.
5. Select **Preview affected devices** and check the list.
6. Review and create the rule.

If a platform rule and an **All platforms** rule both apply, the one with fewer days wins. An **All platforms** rule of 60 days would therefore override a longer limit you set for kiosks or shared devices on one platform. Jamf-managed devices aren't covered.

### How many days should you choose?

The video's runbook disables devices after 60 days. My rule of thumb is 90 days for laptops and phones, so a long vacation or a few weeks of sick leave doesn't hide an active colleague's device. Go longer for seasonal or spare devices, and use platform rules instead of one rule for everything.

### Is hiding a device the same as deleting it?

No. These actions are easy to confuse:

| Action | What it does |
|---|---|
| Cleanup rule | Hides the record, sends nothing to the device |
| Retire | Removes company data and settings, keeps personal data |
| Delete | Hides the device immediately and sends a retire or, for some Android types, a wipe |
| Wipe | Resets the device to factory settings |

For a lost or stolen device, don't wait for a cleanup rule. Use the matching device action at once.

## How do you remove stale devices from Entra ID?

Disable them, wait, and then delete them. Microsoft's guidance is to retire a managed device in Intune before you disable or delete it in Entra ID.

Check four groups before you touch anything:

- **Autopilot devices:** Don't delete these Entra objects by hand. For retired hardware, delete the device in Intune first and then remove it from the Windows Autopilot device list.
- **Hybrid joined devices:** Disable or delete Windows 10 and newer devices in your on-premises Active Directory and let Microsoft Entra Connect synchronize the change. Otherwise, the device returns as a new object in the **Pending** state.
- **BitLocker devices:** Back up the recovery keys. They're deleted together with the Entra object. On Entra joined devices, retiring or deleting in Intune also suspends BitLocker on the OS drive.
- **Devices without a date:** Review them by hand.

### How do you list stale Entra devices with PowerShell?

This script is based on Microsoft's example and lists enabled devices without activity for 90 days. It only reads data:

```powershell
Connect-MgGraph -Scopes "Device.Read.All"
$limit = (Get-Date).AddDays(-90)

Get-MgDevice -All |
  Where-Object {
    $_.AccountEnabled -and
    $_.ApproximateLastSignInDateTime -and
    $_.ApproximateLastSignInDateTime -le $limit
  } |
  Select-Object Id, DisplayName, OperatingSystem, TrustType, ApproximateLastSignInDateTime |
  Export-Csv stale-devices.csv -NoTypeInformation
```

The second condition matters. PowerShell treats an empty value as smaller than any date, so without that line, active devices with a blank date would land on your list. I haven't run this script in a tenant, so test it before you rely on it.

After the review, disable a device with this command:

```powershell
Update-MgDevice -DeviceId $id -BodyParameter @{ accountEnabled = $false }
```

`$id` is the `Id` value from the list, not the `DeviceId` property. The read-only sign-in above isn't enough here. Reconnect with `Connect-MgGraph -Scopes "Directory.AccessAsUser.All"` and an account that has the Cloud Device Administrator role.

After the grace period, delete the device. This can't be undone, and the command doesn't ask for confirmation:

```powershell
Remove-MgDevice -DeviceId $id
```

## Can Azure Automation disable stale devices for you?

Only in part. The video describes a nightly runbook that disables devices after 60 days without contact, except for tagged ones such as loaner and lab devices. Microsoft Graph sets a limit here: with application-only access, which a managed identity uses, an app can change only the extension attributes of non-Windows devices. A runbook can't disable stale iPhones or Android phones that way.

A scheduled report is the safer use:

1. Create a runbook in [Azure Automation](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-automation/) with a system-assigned managed identity.
2. Import the modules `Microsoft.Graph.Authentication` and then `Microsoft.Graph.Identity.DirectoryManagement`.
3. Give the identity the Microsoft Graph application permission `Device.Read.All`, nothing more. You grant it with PowerShell.
4. Replace the sign-in line with `Connect-MgGraph -Identity` and write the result to the job output instead of a CSV file.
5. Schedule it once a month and have a person approve the list.

My recommendation: let the cleanup rule do its work automatically, and keep a human decision in front of every Entra deletion. A hidden Intune record can come back. A deleted Entra device can't.

## Are stale devices a security risk?

They can be. An old device that still counts as compliant may pass a Conditional Access policy. Intune limits this with the **compliance status validity period**, which is 30 days by default and can be set from 1 to 120 days. A device that doesn't report in that time is treated as noncompliant.

This works only for devices that have a compliance policy. By default, Intune counts devices without one as compliant.

## What does a good cleanup schedule look like?

This is the timeline I'd start with:

| Days without contact | Action |
|---|---|
| 30 | Intune treats devices with a compliance policy as noncompliant (default) |
| Before 90 | Preview the affected devices and retire those you plan to remove |
| 90 | Cleanup rule hides the rest; review and disable the Entra objects |
| 120 or more | Back up BitLocker keys, then delete the Entra object |

Share these dates with your help desk so they can explain a blocked device.

## Sources

- [Configure device cleanup rules in Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/governance/configure-cleanup-rules)
- [Manage stale devices in Microsoft Entra ID (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/devices/manage-stale-devices)
- [Device actions in Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-management/actions/)
- [Delete devices in Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-management/actions/delete)
- [Update device, Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/device-update?view=graph-rest-1.0)
- [Microsoft Graph PowerShell authentication (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/microsoftgraph/authentication-commands?view=graph-powershell-1.0)
- [Windows Autopilot registration overview (Microsoft Learn)](https://learn.microsoft.com/en-us/autopilot/registration-overview)
- [Delete device, Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/device-delete?view=graph-rest-1.0)
- [Device compliance policies in Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview)
- [Device Offboarding Agent (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/agents/device-offboarding-agent)
