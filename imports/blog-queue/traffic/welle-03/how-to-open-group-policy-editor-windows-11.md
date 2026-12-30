---
title: "How to Open Group Policy Editor in Windows 11 (gpedit.msc)"
summary: "Open the Group Policy Editor in Windows 11 with gpedit.msc, add it to MMC, apply changes with gpupdate and learn why it is missing on Home."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [group-policy, windows-11]
keypoints:
  - "Select Start, type gpedit.msc and press Enter to open the Local Group Policy Editor."
  - "You can also add the Local Group Policy Editor as a snap-in in MMC and target specific users."
  - "Run gpupdate /force to apply changes, and gpresult to see which policies are in effect."
  - "Domain policies can overwrite local settings on domain-joined PCs."
  - "The Local Group Policy Editor is not available on Windows 11 Home."
faq:
  - q: "What is the command to open Group Policy Editor?"
    a: "Type gpedit.msc in the Start search, the Run box or a command prompt and press Enter."
  - q: "Why can't Windows find gpedit.msc?"
    a: "The usual reason is the edition: Microsoft says the Local Group Policy Editor is not available on Windows Home. Check your edition under Settings, System, About."
  - q: "What is the difference between gpedit.msc and secpol.msc?"
    a: "gpedit.msc opens the Local Group Policy Editor. secpol.msc opens Local Security Policy, which shows only security areas such as account policies and local policies."
---
Select **Start**, type `gpedit.msc` and press **Enter** to open the Group Policy Editor in Windows 11. This opens the Local Group Policy Editor, which changes settings on this PC. You can also run the same command from a command prompt. If Windows can't find it, check your edition: the editor is not available on Windows 11 Home.

## Ways to open it

| Method | What to do |
| --- | --- |
| Start search | Type `gpedit.msc` and press **Enter** |
| Run box | Press **Windows+R**, type `gpedit.msc`, press **Enter** |
| Command prompt | Type `gpedit.msc` and press **Enter** |
| MMC snap-in | Add it to a console, see below |

The first two ways are on Microsoft's current support page for Windows 11 and Windows 10.

**Before you change anything:** Policy changes can strongly affect the PC. Microsoft recommends the editor for experienced administrators and advises testing changes first. Write down the old value of each setting.

## Add it as an MMC snap-in

Use this if you want the editor in a saved console, or want to edit policy for particular users. Microsoft's steps were written for Windows Server 2012 R2. In general experience, they work the same way on Windows 11.

1. Search for `mmc` and press **Enter**.
2. On the **File** menu, select **Add/Remove Snap-in**.
3. Select **Local Group Policy Editor**, then **Add**.
4. To edit this PC, keep the local computer as the target. To pick something else, select **Browse**.
5. In the browse window, choose **This computer**, or open the **Users** tab to target administrators, non-administrators or a single user.
6. Select **Finish**, then **OK**.

## The two parts of the editor

Settings are divided by what they apply to:

- **Computer Configuration** applies to the PC, at startup and during periodic background refresh.
- **User Configuration** applies to users, at sign-in and during background refresh.

Many settings sit under **Administrative Templates**. Read the description of a policy before you change it. In general experience, **Not Configured** means the policy sets nothing, so it is the state to return to when you undo a change.

For the basics, read [what Group Policy is](https://www.m365.fm/community/u/mirko-p/blog/what-is-group-policy-gpo-explained/).

## Apply and check your changes

To apply policy right away, open a command prompt as administrator and run:

```
gpupdate /force
```

To see which policies are in effect, create a report:

```
gpresult /h "%TEMP%\gpresult.html"
```

Open the file in a browser. Add `/f` to overwrite an older report. For a short summary in the console, use `gpresult /r`.

## Open Local Security Policy instead

If you only need password, account or other security settings, run `secpol.msc`. It is a smaller console that shows only security areas, including **Account Policies**, **Local Policies** and **Windows Firewall with Advanced Security**.

## If gpedit.msc or a policy does not work

- **"Windows cannot find gpedit.msc".** Check **Settings** > **System** > **About** for the edition. On Home, the practical route is to upgrade to Pro. See [Windows 11 Home vs Pro](https://www.m365.fm/community/u/mirko-p/blog/windows-11-home-vs-pro-differences/).
- **Scripts that claim to add gpedit to Home.** They are not an official Microsoft method. Avoid running unknown scripts as administrator.
- **Your change is reversed.** On a domain-joined PC, a domain policy can overwrite the local one. Use `gpresult` to find out, then talk to your administrator.
- **The setting has no effect yet.** Run `gpupdate /force`. Some settings, such as folder redirection, only apply at the next sign-in or restart.

## Managing many PCs

The local editor changes one PC at a time. In a domain, administrators use the Group Policy Management Console instead. Our article on [Group Policy vs Intune](https://www.m365.fm/community/u/mirko-p/blog/group-policy-vs-intune-when-to-move-what-to-check/) explains when to move to Intune.

## Common mistakes

- Changing several policies at once, so you can't tell which one caused a problem. Change one, test, then continue.
- Editing local policy on a company PC where domain or cloud policy decides the outcome.

## Sources

- [System configuration tools in Windows (Microsoft Support)](https://support.microsoft.com/en-au/windows/system-configuration-tools-in-windows-f8a49657-b038-43b8-82d3-28bea0c5666b)
- [Open the Local Group Policy Editor (Microsoft Learn, Windows Server 2012 R2)](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/dn789185(v=ws.11))
- [Administer security policy settings (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/administer-security-policy-settings)
- [gpresult (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult)
- [gpupdate (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpupdate)
