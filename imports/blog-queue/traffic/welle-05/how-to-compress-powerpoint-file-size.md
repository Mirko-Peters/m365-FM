---
title: "How to Compress a PowerPoint File and Reduce Its Size"
summary: "Shrink a large PowerPoint file: compress media under File, Info, compress all pictures, lower the default resolution and trim embedded fonts."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [powerpoint]
keypoints:
  - "For video and audio, use File, Info, Compress Media and pick Full HD, HD or Standard. This is only in PowerPoint for Windows."
  - "For pictures, select one, choose Compress Pictures, and clear Apply only to this picture to change all of them."
  - "Deleting cropped areas and discarding editing data cannot be undone later, so keep a copy of the original."
  - "Under File, Options, Save you can embed only the characters used, which makes embedded fonts smaller."
  - "Zipping the file helps with sending it and keeps the quality."
faq:
  - q: "Why is my PowerPoint file so large?"
    a: "The usual causes are embedded video and audio, high resolution pictures, cropped picture areas that are still stored, and embedded fonts. Check media first, then pictures, then fonts."
  - q: "Does compressing a PowerPoint file reduce quality?"
    a: "Compressing pictures or media can reduce quality, and lower settings show it more. Deleted cropped areas and discarded editing data can't be restored. Zipping the file keeps the original quality. Always work on a copy."
  - q: "Can I compress media in PowerPoint for Mac or the web?"
    a: "Microsoft's Compress Media feature is available only in PowerPoint for Windows. On other platforms, open the file in the Windows app or reduce the video before you insert it."
---
You can make a PowerPoint file smaller by compressing its media and pictures. For media, select **File** > **Info** > **Compress Media**. For pictures, select one, choose **Picture Format** > **Compress Pictures** and clear **Apply only to this picture**. Save a copy before you start, because some of these changes can't be undone later.

## Save a copy first

Use **File** > **Save As** and give the copy a new name. Do all steps below on the copy. Compare the file sizes and the quality afterwards. If a picture or video looks too poor, you still have the original.

## Which fix helps most

| Cause | Fix | Trade-off |
|---|---|---|
| Video and audio | Compress Media | Lower resolution. Subtitles and extra audio tracks are lost |
| Large pictures | Compress Pictures | Less sharp at large sizes |
| Cropped picture parts | Delete cropped areas | Cropped parts are gone |
| Embedded fonts | Embed only used characters | Others may not be able to type new characters |
| Sending the file | Zip it | The recipient has to open the zip |

## Compress video and audio

This feature is in PowerPoint for Windows. It is not in PowerPoint for Mac or the web.

**Before you start:** a lower setting can reduce video and sound quality. In general experience, you can't get the original quality back after you save and close the file. Work on the copy.

1. Open the presentation.
2. Select **File** > **Info**.
3. In the **Multimedia** section, select **Compress Media**.
4. Pick a quality:
   - **Full HD (1080p)** saves space and keeps the overall quality.
   - **HD (720p)** is similar to media streamed over the internet.
   - **Standard (480p)** is for tight limits, such as email.
5. Wait for the progress window to finish, then save.

Embedded subtitles and alternate audio tracks are lost during compression. Keep the original if your video needs them.

## Compress pictures

A lower resolution makes pictures less sharp, and deleted cropped areas can't be restored. Use the copy for this step too.

1. Select any picture in the presentation.
2. On the **Picture Format** tab, in the **Adjust** group, select **Compress Pictures**.
3. Clear **Apply only to this picture** so the setting covers all pictures.
4. Select **Delete cropped areas of pictures** if you won't need to restore them.
5. Under **Resolution**, choose an option such as **Use default resolution**, then confirm. The next section shows how to set that default.

## Lower the default resolution

1. Go to **File** > **Options** > **Advanced**.
2. Find **Image Size and Quality**.
3. Select **Discard editing data**. You can't restore pictures to their original state after this.
4. Make sure **Do not compress images in file** is cleared.
5. Set **Default resolution** to **150 ppi** or lower.

Check detailed charts and screenshots afterwards.

## Reduce embedded fonts

1. Go to **File** > **Options** > **Save**.
2. Under **Preserve fidelity when sharing this presentation**, look at **Embed fonts in the file**.
3. If you need embedded fonts, select that box and choose **Embed only the characters used in the presentation**.

If other people will edit a file with custom fonts, choose **Embed all characters** instead.

## Zip the file for sending

In File Explorer, right-click the presentation and choose **Show more options** > **Send to** > **Compressed (zipped) folder**. If you don't see **Show more options**, go straight to **Send to**. Zipping keeps the quality.

## Link video instead of embedding it

A linked video stays outside the file, so the presentation is much smaller. The risk is a broken link when you move files. Keep the video in the same folder as the presentation. See [how to embed a video in PowerPoint](https://www.m365.fm/community/u/mirko-p/blog/how-to-embed-video-in-powerpoint/) for both methods.

## If the file is still too large

The first two tips come from general experience.

- In the copy, delete slides you no longer need, including hidden ones.
- Check the slide master for unused layouts with large background images.
- Share a link from OneDrive instead of attaching the file. [OneDrive basics](https://www.m365.fm/community/u/mirko-p/blog/onedrive-basics-sign-in-sync-share-restore-files/) explains sharing.
- If cloud space is the problem, read [how to check OneDrive storage and free up space](https://www.m365.fm/community/u/mirko-p/blog/onedrive-storage-limits-check-usage-free-up-space/).
- If the recipient only needs to read it, send a PDF.

## Before you replace the original

- Check the pictures and videos in the compressed copy. Do not overwrite your only original before this check.
- Do not choose the lowest quality for a presentation that will fill a large screen.

## Sources

- [Reduce the file size of your PowerPoint presentations (Microsoft Support)](https://support.microsoft.com/en-us/powerpoint/reduce-the-file-size-of-your-powerpoint-presentations)
- [Compress your media files (Microsoft Support)](https://support.microsoft.com/en-us/powerpoint/compress-your-media-files)
- [Zip a presentation file (Microsoft Support)](https://support.microsoft.com/en-us/powerpoint/zip-a-presentation-file)
- [Insert and play a video file from your computer (Microsoft Support)](https://support.microsoft.com/en-us/powerpoint/insert-and-play-a-video-file-from-your-computer)
