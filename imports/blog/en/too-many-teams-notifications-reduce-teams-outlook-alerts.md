---
title: "Too many Teams notifications? How to cut Teams and Outlook noise"
summary: "Too many Teams notifications? Keep banners for direct messages and mentions, move channels to the feed, turn off Outlook mail alerts and set quiet time."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [teams, outlook, viva-insights, focus-time, quiet-hours, teams-channels]
video: plRaLLXZu6o
video_title: "The Notification Trap Why Your M365 Setup Is Killing Focus"
video_date: 2026-12-05
keypoints:
  - "Setting a Teams notification type to Activity only keeps it in the feed but removes the banner from your screen."
  - "Muting a Teams chat stops its notifications and removes it from the badge count, but @mentions still reach you."
  - "In new Outlook for Windows, mail alerts have their own toggle, so you can turn them off and keep calendar alerts."
  - "In Do not disturb, Teams still delivers chat messages but shows no banners, except from people on your priority access list."
  - "Quiet time silences Teams and Outlook push notifications on mobile and can sync between both apps."
  - "Team owners control whether members can use @team and @channel mentions, which notify everyone in the team or channel."
  - "On Windows, the General section of Teams notification settings has one switch that mutes everything except calls and meetings."
faq:
  - q: "How do I turn off all Teams notifications at once?"
    a: "On Windows, go to Settings > Notifications and activity > General and turn on the switch that mutes all notifications except calls and meetings. It hides direct messages too, so use it for short periods. For a single session, Do not disturb is the better choice because priority contacts still get through."
  - q: "Will people know that I muted notifications or set quiet time?"
    a: "No, according to Microsoft. Your Teams status is different: colleagues can see Do not disturb or Focusing. If you are often unreachable at fixed hours, tell your team, so that nobody reads silence as a problem."
  - q: "Can my boss still reach me when I am in Do not disturb?"
    a: "Yes, if you add them to your priority access list under Settings > Privacy in Teams. Their messages then show banners as usual and their calls come through. Calls from other people go to voicemail while you are in Do not disturb."
  - q: "Why does the Teams badge still show a number after I turned off banners?"
    a: "The badge counts unread items, not banners. Unmuted chats with unread messages, channels with unread personal or tag mentions, unread followed threads and new activity items all add to it. Mute chats you don't need, or select More options > Mark all as read at the top of the list."
  - q: "Do I need a Viva Insights license for a focus plan or quiet time?"
    a: "Quiet time only needs an active Exchange Online account. The focus plan needs a plan with Insights by MyAnalytics, which Microsoft lists for plans such as Microsoft 365 E3 and Office 365 E1 and E3, or a plan with the full MyAnalytics or a Viva Insights subscription."
---

If you get too many Teams notifications, open **Settings** > **Notifications and activity**. Keep banners only for direct messages and personal mentions, and set everything else to **Activity** only or **Off**. Then mute busy group chats, turn off mail alerts in Outlook and set quiet time on your phone. Your messages still arrive; they just stop interrupting you.

## Which Teams and Outlook notifications should you keep?

Keep a notification only if you would act on it within the hour. Everything else belongs in a feed or folder that you check at set times. That is my rule of thumb, and this is the baseline I recommend:

| Signal | My recommendation | Where to change it |
|---|---|---|
| Direct messages and personal @mentions | Banner | Teams: Settings > Notifications and activity > Chats and channels |
| Reactions and other low-value types | Off | Same page |
| Busy group chats | Mute | More options on the chat |
| New channel posts | Activity only, or off | Channel notifications, per channel |
| Missed activity emails | Off if you open Teams daily | Notifications and activity > Missed activity emails |
| New mail | Off | New Outlook: View settings > General > Notifications |
| Calendar alerts | On | Same page |
| Teams on your phone while you work at your PC | Blocked | Teams mobile: Notifications > Block notifications |

For a tour of every option, see [Teams settings explained](https://www.m365.fm/community/u/mirko-p/blog/teams-settings-explained-notifications-and-devices/). The steps below cover only what reduces noise.

## How do you reduce Teams notifications on your PC?

Start with the notification types, then the chats and channels that cause the most traffic. A banner interrupts you; an entry in the activity feed waits.

1. Open **Settings and more** (the three dots) > **Settings** > **Notifications and activity**.
2. Under **Chats and channels**, set low-value types to **Activity** only or **Off**. Leave banners on for chats and personal mentions.
3. Under **Missed activity emails**, turn the emails off so you don't get the same message twice.
4. Mute noisy group chats with **More options** > **Mute**. You still get @mentions, and muted chats no longer count toward the badge.
5. For each loud channel, open the menu next to its name and change its notifications. Turn off new posts, or show them in the feed only.
6. Leave or hide the chats and channels you no longer need.

Step 5 has a catch: in channels with the threads layout, **Include thread replies** notifies you about replies, and **Follow all new threads** adds to your badge count, although it doesn't notify you in Activity. Switch them on only for channels you are responsible for.

**To turn off almost all Teams notifications at once** on Windows, use the switch under **General** that mutes everything except calls and meetings. It helps on a bad day, but it also hides direct messages, so don't leave it on.

## How do you turn off Outlook email notifications?

Turn off the mail alert and leave the calendar alert on. Most email can wait for your next inbox check; a meeting can't.

**New Outlook for Windows:**

1. On the **View** tab, select **View settings**.
2. Select **General** > **Notifications**.
3. Under **Notify me about**, turn off **Mail** and keep **Calendar** on.
4. Select **Save**.

**Classic Outlook:** go to **File** > **Options** > **Mail**, find **Message arrival**, clear the desktop alert checkbox and select **OK**.

Without alerts, you need fixed times to read mail. My recommendation is two or three checks a day, plus one agreed channel for anything urgent.

## How do you stop Teams notifications during focus time?

Use Do not disturb for a single session and a focus plan for a daily routine.

**Do not disturb** is a Teams status that suppresses banners while messages still arrive. Calls go to voicemail. Type `/dnd`, or select your profile picture, then your current status, then **Duration** to set an end time. Without a duration, Do not disturb lasts one day. Add the few people who may interrupt you to priority access under **Settings** > **Privacy**.

**A focus plan** in [Viva Insights](https://www.m365.fm/entity/viva-insights/) books up to four hours of [focus time](https://www.m365.fm/entity/focus-time/) on your calendar every day. During a session, your status changes to **Focusing**, and Teams can mute notifications except from priority contacts. Set it up on the **Wellbeing** tab with the **Start a daily focus plan** card.

| Your situation | Use |
|---|---|
| One hour to finish a document | Do not disturb with a duration |
| Deep work every day | Focus plan |
| Evenings and weekends | Quiet time on your phone |

## How do you stop Teams and Outlook alerts on your phone after work?

Set quiet time in the Teams mobile app and sync it to Outlook. Quiet time blocks sound and push notifications during the hours and days you choose; the messages are still there when you open the app.

1. In Teams mobile, tap your profile picture > **Notifications**.
2. Under **Block notifications**, select **Block during quiet hours**.
3. Turn on **Certain hours** for evenings and **All day** for weekends.
4. Turn on **Set on Teams and Outlook** to use one schedule in both apps.

Before you turn on sync, note that a new synced schedule replaces one you set earlier on another device and is also sent to Viva Insights. Microsoft's help pages differ on undoing it: the Teams page says sync can't be reversed, while the Outlook page describes turning the toggle off for the current app only.

**To stop getting Teams notifications on both your phone and PC**, turn on **When active on other devices** on the same screen. It stops your phone from repeating what your PC already shows. Calls still ring on the phone, and mobile notifications resume after you have been inactive on the computer for a few minutes.

## What can team owners and admins do about notification overload?

Personal settings fix only the receiving end. If a team uses @channel for lunch plans, every member has to defend against it separately.

- **Limit wide mentions.** @team notifies everyone in the team and @channel everyone in the channel. Only team owners can allow or block them. Select **More options** next to the team name > **Manage team** > **Settings** and look for **@mentions**. For org-wide teams, Microsoft documents the @team switch elsewhere: **Manage team** > **Channels** > the first channel (home icon) > **Manage channel** > **Settings** > **@mentions**.
- **Reserve urgent messages.** A message marked urgent notifies the recipient every 2 minutes for up to 20 minutes, or until it is read. Admins can allow or remove this in the Teams messaging policy.
- **Don't recreate old alert noise.** Under Microsoft's retirement plan, existing SharePoint Alerts no longer work from July 2026. If you replace them with Power Automate or SharePoint Rules, rebuild only those that lead to an action.
- **Write down what urgent means.** Agree on one path for real emergencies, such as a phone call, and an expected reply time for everything else.

The last point matters most. If people are judged by how fast they reply, they will turn their banners back on. My recommendation: test the baseline with one team for 30 days, then ask what they missed. If the answer is "nothing important", roll it out further.

## Sources

- [Manage notifications in Microsoft Teams (Microsoft Support)](https://support.microsoft.com/en-us/office/settings-and-options-d2089e76-ef91-4bbd-89e9-7b49a8635dc7)
- [Best practices for notifications in Microsoft Teams (Microsoft Support)](https://support.office.com/en-us/article/ed04b2f7-984b-4ffa-bf78-49ca73675ecb)
- [Customize channel notifications in Teams (Microsoft Support)](https://support.microsoft.com/office/customize-channel-notifications-in-teams-c72b8c07-37e1-4a0b-82c9-fdfda04f15b2)
- [Hide, mute, pin or mark a chat as unread (Microsoft Support)](https://support.microsoft.com/en-us/office/9aee02ef-713d-495b-8a73-9762d8e4b066)
- [Manage badge count activity in Teams (Microsoft Support)](https://support.microsoft.com/en-gb/teams/notifications-settings/catch-up-with-and-manage-badge-count-activity-in-microsoft-teams)
- [Turn new message alert pop-up on or off in Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/getstarted/turn-new-message-alert-pop-up-on-or-off-in-outlook)
- [Remove email notifications, classic Outlook steps (Microsoft Q&A, community answer)](https://learn.microsoft.com/en-us/answers/questions/5977627/remove-email-notifications-alerts)
- [Change your status in Microsoft Teams (Microsoft Support)](https://support.microsoft.com/en-us/teams/notifications-settings/change-your-status-in-microsoft-teams)
- [User presence in Teams (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/presence-admins)
- [Focus plan for Viva Insights (Microsoft Support)](https://support.microsoft.com/en-us/viva/insights/focus-plan-for-viva-insights)
- [Focus with Viva Insights (Microsoft Support)](https://support.microsoft.com/en-us/viva/insights/focus-with-viva-insights)
- [Viva Insights plans and environments (Microsoft Learn)](https://learn.microsoft.com/viva/insights/personal/overview/plans-environments)
- [Quiet time in Teams for mobile devices (Microsoft Support)](https://support.microsoft.com/en-us/teams/platform/quiet-time-in-microsoft-teams-for-mobile-devices)
- [Quiet time across devices with Outlook mobile (Microsoft Support)](https://support.microsoft.com/en-gb/office/how-can-i-learn-more-about-using-quiet-time-across-devices-with-outlook-mobile-dfff1bb9-38b1-4550-96a3-85e501829d7c)
- [Troubleshoot notifications for Teams mobile apps (Microsoft Support)](https://support.microsoft.com/office/troubleshoot-notifications-for-teams-mobile-apps-6d125ac2-e440-4fab-8e4c-2227a52d460c)
- [Team owner, member and guest capabilities (Microsoft Support)](https://support.microsoft.com/en-us/teams/teams-channels/team-owner-member-and-guest-capabilities-in-microsoft-teams)
- [Manage team settings and permissions (Microsoft Support)](https://support.microsoft.com/en-us/teams/teams-channels/manage-team-settings-and-permissions-in-microsoft-teams)
- [Organization-wide teams, @mentions settings (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/create-an-org-wide-team)
- [Use @mentions in Microsoft Teams (Microsoft Support)](https://support.microsoft.com/en-gb/teams/notifications-settings/use-mentions-to-get-someone-s-attention-in-microsoft-teams)
- [Messaging policies in Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/messaging-policies-in-teams)
- [SharePoint Alerts retirement (Microsoft Support)](https://support.microsoft.com/sharepoint/admin/sharepoint-alerts-retirement)
