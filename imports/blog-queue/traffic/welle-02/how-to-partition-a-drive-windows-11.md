---
title: "How to Partition a Drive in Windows 11 (Disk Management)"
summary: "How to partition a drive in Windows 11: shrink a volume in Disk Management, create a new simple volume, and avoid losing data while you do it."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "Right-click Start, select Disk Management, shrink an existing volume, then right-click the unallocated space and choose New Simple Volume."
  - "Back up your files and your BitLocker recovery key before you change any partition."
  - "Shrinking an NTFS volume moves ordinary files for you, but the paging file and shadow copies can limit how far you can shrink."
  - "Formatting or deleting a partition destroys the data on it."
  - "Don't change the drive letter of a drive that holds Windows or apps."
faq:
  - q: "Can I partition a drive without formatting it?"
    a: "Yes, if you split an existing volume. Shrink Volume frees space at the end of an NTFS volume without reformatting it. You format only the new partition that you create in that free space. Back up your files anyway."
  - q: "Why can't I shrink the C drive as much as I want?"
    a: "Some files can't be moved during a shrink, such as the paging file and the shadow copy storage area. The volume can only shrink up to the point where these files are stored, even if there is more free space."
  - q: "How many partitions can I have?"
    a: "The limit depends on the partition style. A basic MBR disk holds up to four primary partitions, or three plus one extended partition. A GPT disk can have up to 128 primary partitions."
---
To partition a drive in Windows 11, right-click **Start**, select **Disk Management**, right-click the volume you want to split and choose **Shrink Volume**. Then right-click the new **Unallocated** space, select **New Simple Volume** and follow the wizard. You need an administrator account. Back up your files and your BitLocker recovery key first.

## Before you start

- **Back up important files** to an external drive or cloud storage.
- **Save your BitLocker recovery key** if the drive is encrypted. Microsoft lists partition table changes among the events that can [trigger BitLocker recovery](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview). See [where to find the BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).
- **Keep the PC plugged in.** This is general advice for any disk change.
- **Check the free space.** You can only shrink into space that is free. If the drive is nearly full, [free up disk space](https://www.m365.fm/community/u/mirko-p/blog/how-to-free-up-disk-space-windows-11/) first.

## Step 1: Shrink an existing volume

1. Right-click **Start** and select **Disk Management**. You can also press **Windows + R**, type `diskmgmt.msc` and select **OK**.
2. Right-click the volume you want to make smaller, for example C:.
3. Select **Shrink Volume**.
4. Follow the on-screen instructions and enter how much space to free, in megabytes. For 100 GB, enter about 102400.

The freed space appears as unallocated. Windows moves ordinary files automatically, so you don't need to reformat.

## Step 2: Create the new partition

1. Right-click the **Unallocated** area and select **New Simple Volume**.
2. In the wizard, select **Next**.
3. Enter the size in MB, or keep the maximum.
4. Keep the suggested drive letter or pick another one.
5. In the format step, keep the default settings to format the new volume. You can also choose **Do not format this volume** and format it later.
6. Review your choices and select **Finish**.

This applies to older MBR disks only: the first three partitions are primary, and from the fourth one Windows creates logical drives inside an extended partition.

## Shrink with the command line

You can also shrink a volume with DiskPart. Open Command Prompt as administrator and enter these commands one at a time:

```
diskpart
list volume
select volume 2
shrink desired=102400
```

Replace `2` with the number of your volume from the list. Check the number twice before you continue. If you leave out the size, DiskPart reclaims the most space it can. Type `exit` when you are done, then create the new partition as described in step 2.

## Other partition tasks

| Task | How | Data risk |
|---|---|---|
| Format a volume | Right-click the volume, **Format** | Erases the volume |
| Delete a partition | Right-click it, **Delete Partition** or **Delete Volume** | Erases the partition and its data |
| Extend a volume | Right-click it, **Extend Volume** | Low, but back up first |
| Change a drive letter | Right-click it, **Change Drive Letter and Paths** | Apps may stop finding files |

**Extend Volume** works with unallocated space that sits directly after the volume. A recovery partition between C: and the free space is a common reason why the option is grayed out. Don't delete a recovery partition to make room unless you understand what you lose.

Windows won't let you delete the system partition, the boot partition or a partition with an active paging file. Also avoid changing the letter of a drive that holds Windows or apps.

## If shrinking or formatting fails

- **The volume shrinks less than expected.** The paging file or shadow copies are probably blocking the shrink. Microsoft suggests these steps: move them to another disk temporarily, delete stored shadow copies, shrink the volume, and then move the paging file back. Deleting shadow copies removes restore data, so back up first. Event ID 259 in the Application log names the file that blocks the shrink.
- **Shrink is not possible at all.** Shrinking works for NTFS volumes and for raw volumes, which have no file system. Don't shrink a raw volume that holds data, because that can destroy the data. Many bad clusters on a disk can also block the shrink. In that case, back up the data and replace the disk.
- **New Simple Volume is missing.** The space may not be unallocated, or you are not an administrator.
- **Change Drive Letter is grayed out.** EFI and recovery partitions can't be changed this way. An empty new disk must be initialized first.

## Common mistakes

- Formatting the wrong volume. Read the size and letter before you confirm.
- Shrinking C: until almost no free space is left. Windows needs room for updates.
- Treating a second partition as a backup. It is on the same physical disk, so a disk failure affects both.
- Deleting partitions to prepare a clean install without a [bootable USB drive](https://www.m365.fm/community/u/mirko-p/blog/windows-11-bootable-usb/) and a backup.

## Sources

- [Disk Management in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/disk-management-in-windows)
- [Shrink a basic volume (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/storage/disk-management/shrink-a-basic-volume)
- [Change a drive letter (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/storage/disk-management/change-a-drive-letter)
- [Use the Disk Management snap-in (Microsoft Learn, written for older Windows versions)](https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/disk-management-snap-in-basic-dynamic-disks)
- [Recovery partition blocks volume extension (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-machines/windows/cannot-extend-volume-recovery-partition)
