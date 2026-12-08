---
title: "Copilot in Teams Chat and Channels: How to Catch Up Fast"
summary: "Copilot in Teams chat and channels summarizes threads, finds decisions with cited sources and rewrites messages. Steps, prompts, time ranges and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot, teams, copilot-chat, teams-channels, sensitivity-labels]
video: Ryj0s7f8CNI
video_title: "How Microsoft Copilot in Teams Saves You Hours Every Week"
video_date: 2026-10-26
keypoints:
  - "In a Teams chat, select Open Copilot in the upper-right corner to ask about the conversation in a side pane."
  - "Copilot in Teams chats looks at the last 30 days of history by default unless you name another period in the prompt."
  - "Every answer lists Sources; selecting one scrolls the chat to the original message so you can check it."
  - "Copilot in chats can't summarize images, Loop components or files shared in the thread."
  - "Summarize thread works on channel threads with at least 1,000 characters of text."
  - "Rewrite with Copilot offers Rewrite for a cleaner version and Adjust for length and tone before you send."
faq:
  - q: "Can I reuse a Copilot chat summary in a document or message?"
    a: "Yes. Select the Copy icon on a Copilot response to paste it into a chat, a channel or elsewhere, for example a project plan. Check the Sources before you copy, because the pasted text no longer links back to the original messages."
  - q: "Why does Copilot miss a decision that is clearly in the chat?"
    a: "The most common reason is the time window. Copilot reviews the last 30 days by default, so older decisions need a named period such as last month or December. Decisions made inside an image, a Loop component or an attached file are also invisible to the chat summary."
  - q: "Does Copilot work in channels without opening each thread?"
    a: "Copilot in channels works per thread. Expand the replies of a post to open the immersive view and select Open Copilot there, or use Summarize thread from the More actions menu. For questions across many channels, chats, emails and files, use Copilot Chat from the top of your chat list."
  - q: "Can Copilot summarize a PDF someone shared in a Teams chat?"
    a: "Not with the Summarize for me button. Microsoft currently supports only Word files there, and only chat members who can open the file get a summary. Files with Confidential or Highly confidential labels that enforce protection aren't supported."
---

Copilot in Teams chat and channels is Copilot built into Teams conversations: it reads a chat or channel thread and answers questions about it. To catch up, open a chat, select **Open Copilot** in the upper-right corner and ask what you missed. By default Copilot reads the last 30 days of the chat, and each answer ends with Sources that jump to the original messages, so you can verify it before you act.

This guide covers the chat and channel side of Copilot in Teams. Meetings, transcripts and intelligent recap work differently and are covered in [Copilot in Teams Meetings: Notes, Summaries and Recap Setup](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-teams-meetings-notes-summaries-recap-setup/).

## How do you open Copilot in a Teams chat?

Select **Chat** on the left, choose a one-on-one or group chat, then select **Open Copilot** in the upper-right corner. A side pane opens with suggested prompts under the compose box.

Pick a suggestion, select **Show more** for further ideas, or type your own prompt and select **Send**. In a meeting chat the steps are the same, but the suggestions sit under **View prompts**. If the meeting wasn't transcribed, Copilot answers from the meeting chat messages only.

Useful prompts that Microsoft lists for chats:

- "Summarize what I've missed."
- "What were the key takeaways from last month?"
- "What did [name] say?"
- "What links were shared?"

My rule of thumb: ask for decisions and open questions, not a general summary. "What was decided and who owns it?" produces a list you can act on. "Summarize this chat" produces a list you still have to interpret.

## How far back does Copilot read a Teams chat?

Copilot in Teams chats considers the last 30 days by default. To look at another period, name it in your prompt, such as "last month" or "December 2023", and Copilot narrows the results to that period.

If the period holds more than Copilot can handle in one answer, select **Generate next response** to get the rest. This matters for long project chats. A question about a decision from three months ago returns nothing useful unless you name the month.

## How do you summarize a Teams channel thread with Copilot?

Use **Summarize thread**: select **More actions** (the three dots) on the post, then **Summarize thread**. You can also open the thread and select **Summarize thread** at the bottom. The thread needs at least 1,000 characters of text.

For follow-up questions, select the link below a channel post to expand the replies, then select **Open Copilot** in the upper-right corner of the immersive view. More suggestions sit under **More prompts**. Copilot in channels works thread by thread. A question across a whole channel or several teams belongs in Copilot Chat, described below.

| Task | Where | What to select | Limit to know |
|---|---|---|---|
| Catch up on a chat | One-on-one or group chat | Open Copilot | 30 days by default |
| Catch up on a meeting chat | Meeting chat | Open Copilot, View prompts | Chat only if no transcript |
| Summarize one channel thread | Channel post | More actions, Summarize thread | At least 1,000 characters |
| Ask about a channel thread | Expanded replies | Open Copilot, More prompts | One thread at a time |
| Summarize a shared Word file | File preview in chat | Summarize for me | Word files only |
| Improve a message before sending | Compose box | Rewrite with Copilot | Rewrite or Adjust |
| Ask across chats, mail and files | Top of chat list | Copilot | Depends on license |

## How do you check that a Copilot summary is correct?

Look at **Sources** at the end of each answer. Selecting a source scrolls the chat to the message Copilot used, so every claim can be traced back to who wrote what and when.

Microsoft notes that AI-generated content may be incorrect. My recommendation: before you forward a Copilot summary to a manager or paste it into a project plan, open at least the source behind each decision and each date. It takes seconds and catches cases where Copilot merged two messages into one statement.

## What can't Copilot see in a Teams chat?

Copilot in chats can't summarize images, Loop components or files shared in the chat thread. A screenshot of an approval or a decision typed into a Loop table will not appear in the chat summary.

Shared Word files are the exception. In the file preview, select **Summarize for me** and Copilot opens a side pane with a summary prompt. Microsoft currently supports only Word files for this, on desktop and web. Only chat members with access to the file get a summary, and the summary carries the same sensitivity label as the original. Files labeled Confidential or Highly confidential that enforce protection aren't supported. For how labels affect Copilot elsewhere, see [how Copilot treats sensitivity-labeled files](https://www.m365.fm/community/u/mirko-p/blog/how-copilot-treats-sensitivity-labels-sharepoint-files/).

Practical habit: if a decision matters, write it as a plain chat message. It helps people and Copilot equally.

## How do you rewrite a Teams message with Copilot?

Write your message, select **Rewrite with Copilot** below the compose box, then choose **Rewrite** or **Adjust**. Rewrite produces another version with better grammar and style. Adjust changes length (concise or longer) or style (casual, professional, confident or enthusiastic).

Move between versions with the arrows, select **Replace** to accept one, or the **X** to keep your original. You can also rewrite part of a message by selecting it first. For a message already sent, select **Edit**, use **Rewrite with Copilot**, and select **Done**.

## When should you use Copilot Chat instead of Copilot in a single chat?

Use [Copilot Chat](https://www.m365.fm/entity/copilot-chat/) when the answer is spread across several chats, emails, meetings and files. Open it by selecting **Chat**, then **Copilot** at the top of your chat list. Microsoft's example prompt is "Summarize my recent unread messages from [a person]."

What Copilot Chat can reach depends on the license. According to Microsoft Learn, Copilot Chat (Basic) is available in Teams and can use content you have open, but it can't use organizational data through Microsoft Graph. Microsoft 365 Copilot (Premium) uses web and work data through Microsoft Graph and Work IQ and pulls it in automatically. In both cases, access is scoped by user permissions. The license details are in [Copilot Chat vs Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/is-copilot-free-in-outlook-and-word-copilot-chat-vs-microsoft-365-copilot/).

If a channel needs a helper that answers the whole team, Microsoft offers **Channel Agent** in public preview. It works from channel messages and meeting transcripts, drafts status reports and creates tasks. It requires admin setup and a Microsoft Copilot subscription for each person who interacts with it.

## How do you make Teams chats easier for Copilot to summarize?

Clear chats give clear summaries. Keep one topic per chat or thread, state decisions in a sentence ("Decision: budget approved, owner Sam, due Friday"), and post approvals as text rather than images. Reply in the thread instead of starting new posts. For more habits, see [best practices for Teams chat management](https://www.m365.fm/community/u/mirko-p/blog/best-practices-for-teams-chat-management/).

## Sources

- [Catch up with Copilot in Teams chat and channels (Microsoft Support)](https://support.microsoft.com/en-us/teams/copilot/how-to-use-microsoft-365-copilot-in-teams-chats-and-channels)
- [Rewrite and adjust your messages with Copilot in Microsoft Teams (Microsoft Support)](https://support.microsoft.com/en-us/teams/copilot/rewrite-and-adjust-your-messages-with-copilot-in-microsoft-teams)
- [Summarize shared files in Teams chats with Copilot (Microsoft Support)](https://support.microsoft.com/topic/29e56340-4467-413f-af64-4233204b4a61)
- [Get started with Microsoft Copilot Chat in Teams (Microsoft Support)](https://support.microsoft.com/en-us/teams/copilot/start-a-conversation-with-microsoft-365-copilot-chat-in-teams)
- [Get started with Channel Agent (Microsoft Support)](https://support.microsoft.com/topic/b85945cf-deef-4f1e-9db1-66e1a23b6a65)
- [What is Microsoft Copilot? (Microsoft Learn)](https://learn.microsoft.com/copilot/plan/copilot-overview)
