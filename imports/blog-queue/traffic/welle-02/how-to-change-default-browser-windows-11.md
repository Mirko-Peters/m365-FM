---
title: "How to Change the Default Browser in Windows 11"
summary: "Change the default browser in Windows 11 under Settings, Apps, Default apps. Learn how to set link and file types and what to do if the setting reverts."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Open Settings, then Apps, then Default apps, select your browser and set it as the default."
  - "Windows stores a default for each link type and file type, such as HTTP, HTTPS, .htm and .html."
  - "If only some links open in the wrong browser, check each of those types one by one."
  - "A company policy with a default associations file can reset your choice at every sign-in."
  - "Install the browser first, or it won't appear in the list of apps."
faq:
  - q: "Where is the default browser setting in Windows 11?"
    a: "Open Settings, select Apps, then Default apps. Select your browser in the list to set it as the default, or to choose individual link types and file types."
  - q: "Why does my default browser keep changing back?"
    a: "A policy from your organization may apply an associations file at each sign-in. Another browser may also ask to become the default, or a Windows update or profile reset may change app defaults."
  - q: "Do PDF files follow the default browser?"
    a: "Not necessarily. PDF is its own file type. Type .pdf in the search box on the Default apps page and pick the app you want for it."
---
To change the default browser in Windows 11, open **Settings** > **Apps** > **Default apps**, select the browser you want and choose **Set default**. If some links or files still open in another app, select **HTTP**, **HTTPS**, **.htm** and **.html** on the same page and assign your browser to each one.

## Set the default browser step by step

1. Install the browser you want, if it isn't on the PC yet.
2. Open **Settings**.
3. Select **Apps**, then **Default apps**.
4. Under **Set defaults for applications**, select your browser.
5. Select **Set default** next to the line that offers to make it your default browser.

Microsoft's support page uses Microsoft Edge as the example. There, the line reads **Make Microsoft Edge your default browser**. In general experience, other browsers show a similar button. If you don't see it, use the type-by-type method below.

## Set link and file types one by one

Windows keeps a separate default for every protocol and file type. Changing `http` doesn't change `.html`. That explains why a link can open in one browser while a saved web page opens in another.

1. Go to **Settings** > **Apps** > **Default apps**.
2. Type a file extension or link type in the search box, for example `.htm` or `https`.
3. Select the matching result and choose your browser.

You can also start from the browser: select it in the app list, then change each type it can open.

| Type | What it covers |
|---|---|
| HTTP and HTTPS | Web links that you select in other apps |
| .htm and .html | Web page files on your PC |
| .pdf | PDF documents, only if you want the browser to open them |

## Switch back to Microsoft Edge

1. Open **Settings** > **Apps** > **Default apps** > **Microsoft Edge**.
2. Select **Set default** if it appears.
3. Check **HTTP**, **HTTPS**, **.htm** and **.html**, and change any that are still assigned to another app.

Admins who plan browser policy can also read what [Microsoft Edge for Business](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-edge-for-business/) is.

## If the choice keeps reverting

First sign out, sign back in and check the types again. If they changed back, look for these causes:

- **A company policy.** Group Policy or device management can deploy a default associations file. Windows applies it at each sign-in, so it overwrites your manual choice.
- **Another browser.** Some apps ask to become the default. Check their settings and decline the prompt.
- **A Windows update or profile reset.** Windows may show a message that an app default was reset.

To check for a policy, run the command below in Command Prompt as administrator. In general experience, a window without administrator rights can leave out the computer policies. Then open the report and search for **Set a default associations configuration file**.

```
gpresult /h "%TEMP%\gpresult.html"
```

If your PC belongs to a company or school, ask the IT team. Don't try to work around a managed setting.

## Set the default for many PCs (admins)

The Group Policy setting is under **Computer Configuration** > **Administrative Templates** > **Windows Components** > **File Explorer** > **Set a default associations configuration file**. It points to an XML file that lists the types and the app for each. The file is processed at the next sign-in. Microsoft Entra joined devices can use the `DefaultAssociationsConfiguration` setting through device management.

To export the current associations from a reference PC, run this in an elevated Command Prompt:

```
Dism /Online /Export-DefaultAppAssociations:"%TEMP%\DefaultAssoc.xml"
```

Microsoft documents these steps with Edge as the example. The browser named in the file must be installed when Windows processes it, or the associations are not applied.

## If your browser is not listed

- Check that it is installed for your user account.
- Restart the PC and open **Default apps** again.
- Repair the browser under **Settings** > **Apps** > **Installed apps** if it offers that option. If not, reinstall it from the vendor's official website.

If you want to remove a browser you no longer use, see [how to uninstall apps in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-uninstall-apps-windows-11/).

## Common mistakes

- Accepting a default prompt from another browser without reading it.
- Setting a browser for `.pdf` by accident when you wanted to keep a PDF reader.
- Downloading a browser from a third-party site. Use the official website or the Microsoft Store.

## Sources

- [Change your default browser in Windows (Microsoft Support)](https://support.microsoft.com/en-au/windows/change-your-default-browser-in-windows-020c58c6-7d77-797a-b74e-8f07946c5db6)
- [Change default apps in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/apps/change-default-apps-in-windows)
- [Microsoft Edge default browser associations don't persist (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/microsoft-edge/manageability/edge-default-browser-reverts)
- [Set Microsoft Edge as the default browser (Microsoft Learn)](https://learn.microsoft.com/en-us/deployedge/edge-default-browser)
