---
title: "How to Turn On Dark Mode in Windows 11"
summary: "How to turn on dark mode in Windows 11 under Personalization, use Custom mode, schedule it with PowerToys and fix apps that stay light."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Open Settings, Personalization, Colors and set Choose your mode to Dark."
  - "Custom mode lets you pick light or dark separately, for example a dark taskbar with light apps."
  - "Some apps have their own theme setting and do not follow the Windows color mode."
  - "PowerToys Light Switch can change between light and dark on a schedule."
faq:
  - q: "How do I turn on dark mode in Windows 11?"
    a: "Open Settings, select Personalization, then Colors. Under Choose your mode, select Dark."
  - q: "Can Windows 11 switch to dark mode automatically at night?"
    a: "The Light Switch utility in Microsoft PowerToys can do this. You can follow sunset and sunrise, set fixed hours or follow the Night light schedule."
  - q: "Why is an app still white after I turned on dark mode?"
    a: "Some apps have their own light or dark setting, and not every app supports dark mode. Check the theme or appearance settings inside the app."
  - q: "Can I use a dark taskbar but light apps?"
    a: "Yes. Select Custom under Choose your mode. Then you can choose light or dark separately."
---
To turn on dark mode in Windows 11, open **Settings** > **Personalization** > **Colors**, and under **Choose your mode** select **Dark**. The change covers Windows elements such as the Start menu, taskbar and action center, and apps that follow the Windows setting.

## Turn on dark mode step by step

1. Press **Start** and open **Settings**.
2. Select **Personalization**.
3. Select **Colors**.
4. Open the list next to **Choose your mode**.
5. Select **Dark**.

To go back, repeat the steps and select **Light**.

## Light, Dark or Custom

The **Choose your mode** list has three options.

| Option | What it does | Good for |
|---|---|---|
| **Light** | Light colors in Windows and apps | Bright rooms |
| **Dark** | Dark colors in Windows and supported apps | Low light and personal taste |
| **Custom** | You choose light or dark for different parts separately | A dark taskbar with light documents, or the reverse |

With **Custom**, you decide how Windows itself looks and how apps look. This helps if you like a dark desktop but prefer to read and write on a white page.

## Add an accent color

The same **Colors** page controls the accent color.

- Choose **Automatic** to let Windows pick a color from your background.
- Choose **Manual** to pick one yourself from the recent colors or the Windows colors.

In **Dark** or **Custom** mode, you can also turn on **Show accent color on Start and taskbar**. This option is not available in **Light** mode. A separate option shows the accent color on title bars and window borders. You can also turn **Transparency effects** on or off on this page.

## Switch between light and dark on a schedule

On the **Colors** page, you change the mode by hand. For a schedule, Microsoft offers **Light Switch**, a utility in Microsoft PowerToys.

1. Install PowerToys and open its settings.
2. Turn on **Enable Light Switch**.
3. Under **Schedule Mode**, pick **Sunset to Sunrise**, **Fixed hours** or **Follow Night Light**.
4. Under **Apply dark mode to**, choose **System**, **Apps** or both.

**Sunset to Sunrise** uses your location, so location services must be on. **Off** disables the schedule but keeps the keyboard shortcut for switching.

## Dark mode in Office and other apps

Some apps have their own theme setting. Microsoft 365 apps use **Office Theme**, and you can set it to **Use system setting** so they follow Windows. The steps for documents and worksheets are in [dark mode in Word, Excel and PowerPoint](https://www.m365.fm/community/u/mirko-p/blog/dark-mode-in-word-excel-and-powerpoint/). For email, see [Outlook dark mode](https://www.m365.fm/community/u/mirko-p/blog/outlook-dark-mode/).

Word documents and Excel worksheets still print with a light page, even when the screen is dark. Browsers and websites may have their own appearance setting.

## Dark mode and contrast themes

If your goal is readability, dark mode may not be enough. Windows also has contrast themes, which use distinct color combinations to make text and controls easier to see. Color filters are another option that changes the screen palette to help you tell colors apart. Both are accessibility features, separate from the light and dark mode described here.

## Fix dark mode problems

**An app is still light.** Open the app's own settings and look for theme or appearance. Set it to dark or to follow the system. Not every app supports dark mode.

**The taskbar stays light.** Check that **Choose your mode** is set to **Dark**, or that the Windows part of **Custom** is set to dark.

**The accent color option is grayed out.** Your mode is probably set to **Light**. Select **Dark** or **Custom** to show the accent color on Start and the taskbar.

**The mode changes back by itself.** In general experience, a scheduling tool, a theme or a work policy can cause this. Check PowerToys Light Switch first, then other theme software. On a work PC, ask your IT department.

**Windows looks wrong after an update.** In general experience, it helps to restart the PC and then look at the Colors page again. If something else broke too, see [Windows 11 Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/).

## Sources

- [Personalize your colors in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/personalization/personalize-your-colors-in-windows)
- [Manage your Windows theme with Light Switch (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/powertoys/light-switch)
- [Change the look and feel of Microsoft 365 (Microsoft Support)](https://support.microsoft.com/en-us/office/foundations-experiences/change-the-look-and-feel-of-microsoft-365)
- [Dark Mode in Word (Microsoft Support)](https://support.microsoft.com/en-us/office/dark-mode-in-word-e17b79a3-762f-4280-a81c-a15a859a693a)
