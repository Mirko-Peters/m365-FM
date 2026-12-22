---
title: "Copilot Studio Knowledge Source Error: Causes and Fixes"
summary: "A Copilot Studio knowledge source error means the source failed to prepare. The five causes of Error, plus how to fix Unknown and In progress."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [copilot-studio, knowledge-source, dataverse, sharepoint, onedrive]
video: mlsokrKREwg
video_title: "Copilot Studio Knowledge: Why Your Agent Is Confident but Wrong"
video_date: 2026-12-13
keypoints:
  - "Only a knowledge source with the status Ready can be used in the Test your agent panel in Copilot Studio."
  - "In progress applies only to file upload and Dataverse knowledge sources and means the source is still being prepared."
  - "Unknown means the source is blocked: Dataverse search is off, authentication is wrong for Dataverse tables, or a data policy blocks the source."
  - "Error means preparation failed, for example because of an unsupported file type or size, a reached source limit, a deleted original file or encryption."
  - "Uploaded files can be up to 512 MB each, and an agent can include up to 500 files and 500 knowledge sources across all types."
  - "SharePoint and OneDrive content copied into Dataverse synchronizes every four to six hours, and a refresh can't be triggered manually."
faq:
  - q: "How long does a new knowledge source stay In progress?"
    a: "Microsoft Learn gives no fixed time for a single file. When you first enable unstructured data support, Dataverse might take between 5 and 30 minutes to configure and index before it processes added files, depending on the size of the environment. My advice: if a source stays In progress far longer, delete it and add it again."
  - q: "Can I force a refresh of a SharePoint or OneDrive knowledge source?"
    a: "No. Microsoft Learn states that you currently can't manually trigger a refresh. A scheduled job refreshes copied OneDrive and SharePoint content every four to six hours and removes deleted content from answers. If you need changes to show up faster, connect SharePoint directly instead of uploading a copy."
  - q: "Does a Ready status mean every user gets answers from the source?"
    a: "No. Ready only means the source is prepared. At query time the system checks live with the source whether the current user may see the content. A user without permission gets a no results message, so test with an account that has the same access as your real users."
  - q: "Why does a file with a sensitivity label show Error?"
    a: "Copilot Studio doesn't support uploaded files with encryption, such as sensitivity labels or password protection. Microsoft Learn lists an encrypted or labeled file as one of the causes of the Error status. Remove the protection from a copy that is meant for the agent, or keep the file in SharePoint and connect it there."
---

A Copilot Studio knowledge source error means the source failed while it was being prepared, so the agent can't use it. Microsoft Learn names five causes: an unsupported file type or size, a reached knowledge source limit, a deleted original in OneDrive or SharePoint, encryption or a sensitivity label, and a product or system error. Fix the cause, then delete the source and add it again.

Error is one of four statuses on the **Knowledge** page. Only **Ready** means usable. **In progress** means the source is still being prepared, and **Unknown** means a setting blocks it. An agent with a source that isn't Ready answers from its other sources, or not at all, and often sounds confident anyway.

The video behind this article explains why a Copilot Studio agent can be confident but wrong. One quiet cause is a source that never finished preparing. This guide covers only that part: what the Error status and the other statuses mean, and how to fix them. For the broader grounding settings, read [Copilot Studio agent hallucinating? Grounding fixes that work](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-hallucinating-grounding-fixes/).

## What do the Copilot Studio knowledge source statuses mean?

Each source on the agent's **Knowledge** page has one of four statuses, and only Ready sources can be used in the **Test your agent** panel. The table follows the status list on Microsoft Learn.

| Status | What it means | Typical causes | First fix |
|---|---|---|---|
| Ready | The source can be used in Test your agent | None | Test it in isolation |
| In progress | The source isn't ready yet; applies only to file upload and Dataverse sources | Indexing still running | Wait, then recheck |
| Unknown | The source is blocked | Dataverse search off, wrong authentication, data policy | Check authentication, then ask an admin to check the environment |
| Error | Problems while preparing the source | File type or size, source limit, deleted original, encryption, system error | Fix the file, then delete and reupload |

A source that isn't Ready is not a warning you can ignore. The agent works without it, and nothing in the chat tells the user.

## Why does my Copilot Studio knowledge source show Error?

Error means the source ran into problems while it was being prepared. The cause is usually the file or a limit, not the agent.

Microsoft Learn lists five reasons. Match your source to one of them:

| Cause of Error | How to fix it |
|---|---|
| Unsupported file type or size | Use a supported file type of 512 MB or less, then upload it again |
| Knowledge source limit reached | Remove sources you don't need; the limits are below |
| Original deleted in OneDrive or SharePoint | Restore the original or remove the source |
| Encrypted file or sensitivity label | Remove the protection from a copy meant for the agent, or connect the file in SharePoint |
| Product or system error | Delete the file and upload it again |

Check the file against these limits from Microsoft Learn:

- Supported types include Word, Excel, PowerPoint, PDF, text, HTML, CSV, XML, OpenDocument, EPUB, RTF, Apple iWork, JSON, YAML and LaTeX.
- Image, video, executable and audio files can't be uploaded. Images are only supported when embedded in PDF files.
- Files larger than 512 MB aren't supported.
- Files with encryption, such as sensitivity labels or password protection, aren't supported.
- An agent can include up to 500 files, and up to 500 knowledge sources across all types.

For SharePoint and OneDrive content uploaded as a copy, each source includes up to 1,000 files, 50 folders and 10 levels of subfolders. An agent can also use only five different sources at a time, such as SharePoint, Dataverse and OneDrive.

## Why is my Copilot Studio knowledge source stuck In progress?

In progress means indexing hasn't finished. It only applies to uploaded files and Dataverse sources, because both are processed in Dataverse first.

Uploaded files are stored in Dataverse, split into chunks and turned into indexes and vector embeddings before the agent can search them. When you first enable unstructured data support, Microsoft Learn says Dataverse might take between 5 and 30 minutes to configure and index before it processes added files. The time depends on the size of the environment.

My rule of thumb: give a new source an hour. If it is still In progress after that, delete it and add it again before you open a support case.

## How do I fix a knowledge source with status Unknown?

Unknown means the source is blocked by a setting outside the file itself. Microsoft Learn names three causes. You can fix the authentication yourself. The other two usually need an administrator:

1. **Dataverse search is off.** Uploaded files and Dataverse sources require Dataverse search in the environment. Microsoft Learn says to ask your administrator to turn it on for the environment.
2. **Authentication is wrong.** Dataverse tables as knowledge sources require the agent's authentication to be set to **Authenticate with Microsoft**.
3. **A data policy blocks the source.** A data loss prevention policy in the environment can block the source, and then it isn't available in Test your agent.

My rule of thumb: start with authentication, because you can check and change it yourself in the agent's settings. Then ask an admin about Dataverse search and data policies. More on the platform side is on the [Dataverse entity page](https://www.m365.fm/entity/dataverse/).

## Why does a Ready knowledge source return old or no answers?

Ready means prepared, not current. Content copied from SharePoint or OneDrive synchronizes every four to six hours, and you can't trigger a refresh manually.

Microsoft Learn describes two SharePoint options. The upload option copies files into Dataverse, consumes Dataverse storage and syncs every four to six hours. The direct SharePoint connector is real time and reflects the latest available content. The scheduled job also removes content deleted from the source, so answers don't keep quoting removed files forever.

Permissions are the other reason. The system checks live with the source whether the current user may see the content. A user without access gets a message that no results could be found, even though the source shows Ready for you. If that is your symptom, use the [SharePoint knowledge checklist for maker-only answers](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-sharepoint-knowledge-works-for-maker-not-users/).

## How do I test one knowledge source in Copilot Studio?

Turn off every other source in the generative answers node and ask questions that only this source can answer. Microsoft Learn recommends this approach and says to turn the other sources back on afterward.

Microsoft also notes limits to expect while testing. Agents can struggle with questions that need calculations or comparisons, and with words like best, latest or cheapest. If the agent can't answer, it asks the user to rephrase, and after two prompts it starts the Escalate system topic.

My recommendation: after you fix a status, ask the same three questions you used before the fix. If the answers now carry citations to the repaired source, the fix worked. If not, the problem is retrieval or descriptions, not the status.

## Sources

- [Test generative answers and knowledge status (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-test)
- [Upload files as a knowledge source (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-file-upload)
- [Unstructured data as a knowledge source (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-unstructured-data)
- [Quotas and limits (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas)
- [Knowledge sources summary (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio)
