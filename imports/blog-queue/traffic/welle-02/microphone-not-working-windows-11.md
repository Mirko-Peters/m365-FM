---
title: "Microphone Not Working in Windows 11: Quick Fixes"
summary: "Microphone not working in Windows 11? Allow app access, pick the right input, run a mic test and reinstall the audio driver if needed."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, teams]
keypoints:
  - "Turn on Microphone access and app access under Settings, Privacy & security, Microphone."
  - "Desktop programs need the separate switch that lets desktop apps access your microphone."
  - "Choose the right device under Settings, System, Sound, Input and run the microphone test."
  - "Check mute buttons on the headset and raise the input volume."
  - "If Windows does not detect the microphone, uninstall the audio device in Device Manager and restart."
faq:
  - q: "Why is my microphone not working in Windows 11?"
    a: "Privacy settings may block the app, another input device may be selected, the headset may be muted or the input volume too low. A driver problem is also possible. Test the microphone in Windows Sound settings to separate app problems from system problems."
  - q: "How do I test my microphone in Windows 11?"
    a: "Go to Settings, System, Sound. Under Input, select the microphone. Start the microphone test, speak, stop the test and play the recording. If you hear yourself, Windows receives the sound."
  - q: "Why does the mic work in Windows but not in one app?"
    a: "Check app access under Privacy & security, Microphone. Then check the device chosen inside the app itself. Meeting apps often keep their own microphone setting."
---
If your microphone is not working in Windows 11, go to **Settings** > **Privacy & security** > **Microphone** and turn on **Microphone access** and **Let apps access your microphone**. Then open **Settings** > **System** > **Sound**, pick the correct device under **Input** and run the microphone test.

On managed work PCs, only IT may be able to change some of these switches. Otherwise, the steps are the same in Windows 11 Home and Pro.

## 1. Allow access to the microphone

1. Select **Start** > **Settings** > **Privacy & security** > **Microphone**.
2. Turn on **Microphone access**.
3. Turn on **Let apps access your microphone**.
4. Turn on access for the app you use.
5. For desktop programs, turn on **Let desktop apps access your microphone**.

If your microphone is part of a webcam, also check **Settings** > **Privacy & security** > **Camera**.

## 2. Check the hardware

- Press the mute button on the headset or check its inline switch.
- Make sure the plug or USB cable is fully inserted.
- For Bluetooth headsets, pair and connect them first.
- Place the microphone close to your mouth.

## 3. Choose the input and test it

1. Go to **Settings** > **System** > **Sound**.
2. Under **Input**, select your microphone.
3. Open its details with the arrow and select **Start test**.
4. Speak, then select **Stop test**.
5. Play the recording.

If it is too quiet, raise **Input volume**.

## What the test tells you

| Result | Meaning | Next step |
|---|---|---|
| You hear yourself | The microphone works in Windows | Check the app |
| Silence | Wrong device, mute or driver | Steps 2, 4 and 5 |
| Very faint sound | Low level or bad position | Raise input volume |
| Device not listed | Not detected | Step 5 |

## 4. Run the sound troubleshooter

Under **Settings** > **System** > **Sound**, scroll to **Advanced** and use the input devices entry under **Troubleshoot common sound problems**. **All sound devices** in the same area shows every device, so you can check that yours is there.

## 5. Reinstall or update the driver

Download the audio driver from your PC maker before you start.

1. Right-click **Start** and open **Device Manager**.
2. Expand **Sound, video and game controllers**.
3. Right-click the audio device and select **Uninstall device**.
4. Select **Attempt to remove the driver for this device**, then **Uninstall**.
5. Restart the PC.

Windows normally installs the device again. If it does not, right-click **Sound, video and game controllers** and select **Scan for hardware changes**. You can also right-click the device and select **Update driver**.

This also turns off your speakers until the driver is installed again. If you have no sound afterwards, see [no sound in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/no-sound-windows-11-fix/).

## Microphone in meetings

Meeting apps keep their own device choice. In Teams, open the device settings and select the same microphone you tested in Windows. More help is in our [Teams audio problems guide](https://www.m365.fm/community/u/mirko-p/blog/fix-teams-audio-problems-and-best-audio-settings/). If your voice is cut off or background noise is a problem, check [noise suppression in Teams](https://www.m365.fm/community/u/mirko-p/blog/teams-noise-suppression-turn-on-or-off/).

In a browser, the website also needs permission to use the microphone. In general experience, there is a permission icon near the address bar, but this differs by browser.

## If it still does not work

Restart the PC and install pending updates under **Settings** > **Windows Update**. Then test the microphone on another device, or try a different microphone on this PC. This cross-check is general experience, not a step from Microsoft's page.

| Test | If it works | If it fails |
|---|---|---|
| Microphone on another device | Check Windows settings and driver | The microphone may be faulty |
| Another microphone on this PC | Replace or check the first one | Check privacy settings and driver |

On a work PC, ask IT whether a policy blocks the microphone before you change drivers. Write down what you have tried, so that support doesn't repeat the same steps.

## Common mistakes

- Testing with the laptop microphone while speaking into the headset.
- Changing drivers before running the Windows test.

## Sources

- [Fix microphone problems (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems)
- [Fix sound or audio problems in Windows (Microsoft Support)](https://support.microsoft.com/en-us/help/4520288)
