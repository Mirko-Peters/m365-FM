---
title: "Teams Status Stuck on Away: How to Fix It"
summary: "Teams status stuck on Away? Reset the status, check lock and sleep settings and the mobile app, then run Microsoft's presence tests."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [teams]
keypoints:
  - "Select your profile picture, then your status, and choose Reset status or set Available."
  - "On a computer, Teams shows Away after inactivity or when the computer is locked."
  - "Using the Teams mobile app instead of the desktop can also lead to Away."
  - "A status you set by hand lasts for a set time, for Away seven days if you choose no duration."
  - "Microsoft offers a presence connectivity test and an admin diagnostic."
faq:
  - q: "Why does Teams show me as Away when I am working?"
    a: "Teams sets Away after about five minutes of desktop inactivity, when the computer is locked or idle, or when you use the mobile app instead of the desktop app."
  - q: "How do I reset my Teams status?"
    a: "Select your profile picture, select your current status and choose Reset status."
  - q: "Can I set how long a status lasts?"
    a: "Yes. Select your profile picture, your status, then Duration. Pick a status and a time under Reset status after. You can't set a duration for Available."
  - q: "Why is Teams Away when I only use my phone?"
    a: "On a phone, Teams shows Away whenever the app is in the background. Open the app to become active again."
---
To fix a Teams status stuck on **Away**, select your profile picture, select your current status and choose **Reset status**, or pick **Available**. If it returns to Away while you work, check whether your computer locks or sleeps early and whether only the mobile app is in use, then restart Teams.

## Why Teams shows Away

Teams calculates your status from what you do. According to Microsoft:

- On a computer, it shows **Away** after a period of inactivity, about five minutes, or when you lock the computer.
- Idle or sleep mode also counts as inactive. When the computer sleeps, the status can change to **Offline**.
- On a phone, it shows **Away** whenever the Teams app is in the background.
- Using the Teams mobile app instead of the desktop app can also leave you Away on the desktop.

In general experience, working in another program on the same computer still counts as activity. If you read a long document or watch a video without touching the mouse or keyboard, Teams may see you as inactive.

## Fix it step by step

1. **Reset the status.** Select your profile picture > your status > **Reset status**.
2. **Set Available.** Choose **Available** from the list, or type **/available** in the search box.
3. **Check for a duration.** If you set Away with a time limit earlier, reset it.
4. **Quit and reopen Teams.** Close it fully, not only the window, and start it again.
5. **Check lock and sleep settings.** If Windows locks or sleeps after a short time, Teams shows you as inactive. Change the timeout only if your company rules allow it.
6. **Check other devices.** Look at your phone and any second computer signed in to the same account.
7. **Clear the Teams cache.** Follow [how to clear the Teams cache](https://www.m365.fm/community/u/mirko-p/blog/clear-teams-cache/).

## How long a manual status lasts

If you set a status and choose no duration, it expires by itself.

| Status you set | Default duration |
|---|---|
| Busy or Do not disturb | 1 day |
| Away and other statuses | 7 days |
| Appear offline | No end |

So an **Away** that you clicked by mistake can stay for up to a week. This is why **Reset status** is the first step.

To set a time yourself, select your profile picture > your status > **Duration**, pick the status, choose a time under **Reset status after** and select **Done**. You can't set a duration for **Available**. A more available status you set, such as Busy, does not override a less available one, such as Away.

## Run Microsoft's tests

Use these tools if the steps above do not help.

**For any user:** run the **Teams Presence Based on Calendar Events** test in the Microsoft Remote Connectivity Analyzer at testconnectivity.microsoft.com. Sign in with the affected account, enter the verification code, select **Verify**, accept the terms and select **Perform Test**. It is not available for GCC and GCC High.

**For administrators:** open aka.ms/TeamsPresenceDiag, enter the user's address in **Username or Email** and select **Run Tests**. It is not available in some government and national clouds.

## If the status is still wrong

**Status is wrong only for others.** Ask them to restart Teams. If they are outside your organization, external access or privacy mode settings decide whether presence is shared.

**Status stays Away after you return.** Microsoft lists this exact symptom. Run the tests above and send the result to your IT department.

**Teams has sign-in or connection trouble.** See [Teams not working](https://www.m365.fm/community/u/mirko-p/blog/teams-not-working-fix-sign-in-and-connection-problems/).

**Only calendar status is wrong.** Check that the meeting is in your calendar with the right time and time zone.

## What not to do

- **Do not use mouse jiggler tools.** In general experience, they can break company security rules.
- **Do not leave the computer unlocked** to keep the **Available** status. Lock it when you walk away.
- **Do not set Appear offline to hide Away.** You still get notifications, but colleagues think you are not signed in.
- **Do not assume Away means a fault.** After a break, it is the expected behavior. It should change back when you use the computer again.

## Sources

- [The correct presence status isn't reflected in Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/microsoftteams/teams-im-presence/presence-not-show-actual-status)
- [User presence in Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/presence-admins)
- [Change your status in Microsoft Teams (Microsoft Support)](https://support.microsoft.com/en-us/teams/notifications-settings/change-your-status-in-microsoft-teams)
