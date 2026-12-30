---
title: "How to Change Your Background in Teams"
summary: "Change your Teams background before or during a meeting, blur it, upload your own picture and fix a missing background option."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [teams]
keypoints:
  - "Before joining, select Effects and avatars on the pre-join screen and pick a background."
  - "During a meeting, open More actions, then Video effects and settings."
  - "Your own images must be JPG, PNG or BMP files and are added with Add new."
  - "Your choice stays for later meetings and calls until you change it."
  - "Admins can limit background effects with a meeting policy."
faq:
  - q: "How do I change my background during a Teams meeting?"
    a: "Select More actions in the meeting controls, then Video effects and settings, then Video effects. Pick a blur or image, select Preview and then Apply."
  - q: "How do I upload my own Teams background?"
    a: "In the video effects panel, select More video effects, then Add new, and choose a JPG, PNG or BMP file."
  - q: "Why can't I see background options in Teams?"
    a: "The feature may not be available on your device, it is not available on Linux or optimized VDI, or your administrator may have limited video effects."
  - q: "How do I turn the background off?"
    a: "Open the video effects and select None."
---
To change your background in Teams before a meeting, select **Join**, then on the pre-join screen select **Effects and avatars** and pick a blur or an image. During a meeting, select **More actions** > **Video effects and settings**. To use your own picture, select **Add new** and choose a JPG, PNG or BMP file.

These steps are for the Teams desktop app. Menus on phones look different.

## Before the meeting

1. Open your Teams calendar, select the meeting and select **Join**.
2. On the pre-join screen, select **Effects and avatars**.
3. Choose what you want:
   - **Blur:** open the list next to **Blur** and pick **Standard blur** or **Portrait blur**.
   - **Teams background:** select one of the images.
   - **Your own image:** select **More video effects**, then **Add new**, and pick the file.
4. Join the meeting.

Set the background here if you don't want others to see your room when you join. Your choice stays for later meetings and calls until you change it, so check it before an important call.

## During the meeting

1. In the meeting controls, select **More actions**.
2. Select **Video effects and settings**.
3. Select **Video effects**.
4. Pick a blur or a background, or use **Add new**.
5. Select **Preview** to check, then **Apply**.

## Which option to use

| Option | Result | Use it when |
|---|---|---|
| **None** | Your real room | The room is tidy |
| **Standard blur** or **Portrait blur** | The room is blurred | You want something natural |
| Teams background | A supplied image | You want to hide the room fully |
| Your own image | Your picture | You want a company or personal look |
| **Decorate** | An AI-made version of your scene | You want something different |

**Decorate** is in the video effects menu. It offers themes such as Clean up, Fancy, Greenhouse, Celebration and Surprise me. Select **Start**, then **Generate**. Your camera turns off during this step. Then use **Apply and turn on video**. This option may not be available to everyone.

With Teams Premium, an organization can also offer its own branded images. Only users with a Teams Premium license can select them, but everyone in the meeting can see them.

## Privacy and picture rights

Use only pictures that you have the right to use, and follow your company's rules for logos.

A background does not protect confidential information. Microsoft notes that blur or a replaced background may not hide all sensitive information. Remove private documents and whiteboards from the view.

## For administrators

The meeting policy setting **Participants can use video effects** controls what people can choose. In the Teams admin center the values are **Off**, **Only background blur**, **Only background blur and default backgrounds** and **All video effects**. In PowerShell the parameter is **VideoFiltersMode** in **Set-CsTeamsMeetingPolicy**.

Teams does not check uploaded pictures, so set a rule for what people may use. For more on meeting policies, see [Teams admin center policies explained](https://www.m365.fm/community/u/mirko-p/blog/teams-admin-center-policies-explained/).

## Fix background problems

**No background options.** The feature may not be available on your device. Linux users can't use it, and background effects are not available through optimized virtual desktop (VDI) setups.

**Only blur is offered, or uploading is missing.** Your administrator may have limited video effects. Ask your IT department.

**The picture does not upload.** Check that the file is JPG, PNG or BMP. Convert other formats first.

**The outline flickers or cuts off parts of you.** In general experience, better light in front of you and a plain wall behind you help. If you have an evenly lit, solid-colored background, you can also use the green screen feature. Open **Settings and more** > **Settings** > **Devices** and turn on **Green Screen** under **Video**.

**Video is slow.** In general experience, effects need processing power. Select **None**, close other apps and check again. You can also [clear the Teams cache](https://www.m365.fm/community/u/mirko-p/blog/clear-teams-cache/) if the menu behaves oddly.

## Sources

- [Change your background in Microsoft Teams meetings (Microsoft Support)](https://support.microsoft.com/en-us/teams/meetings/change-your-background-in-microsoft-teams-meetings)
- [Use a green screen in Microsoft Teams (Microsoft Support)](https://support.microsoft.com/en-US/teams/meetings/use-a-green-screen-in-microsoft-teams)
- [Custom meeting backgrounds for Teams meetings (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/custom-meeting-backgrounds)
- [Manage meeting policies for audio and video (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/meeting-policies-audio-and-video)
