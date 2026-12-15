---
title: "Copilot Notebooks vs Pages vs OneNote: Which One to Use"
summary: "Copilot Notebooks vs Pages: a notebook grounds Copilot in one project's sources, a page keeps and shares one answer, OneNote holds everyday notes."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [copilot-notebooks, copilot-pages, onenote, microsoft-loop, copilot-chat]
video: T3GZMdTxcMs
video_title: "Microsoft Copilot Notebooks   Simply Explained   Kopie"
video_date: 2026-11-27
keypoints:
  - "A Copilot notebook gathers files, pages and other content for one project, and Copilot answers based only on the references you added."
  - "Copilot Pages are editable, shareable canvases created from Copilot responses. Each page stands on its own."
  - "OneNote notebooks are for ongoing note-taking with free-form layouts, inking, tagging, version history and a recycle bin."
  - "Copilot can use up to 300 files in a notebook. From a SharePoint folder or site it selects the 300 most relevant to your prompt."
  - "Deleting a Copilot page or notebook is currently permanent. A recycle bin for notebooks is in development."
  - "Microsoft sources conflict on sharing: Learn says sharing a notebook also opens its referenced files, while a Support comparison says full notebooks are private. External sharing is not supported."
faq:
  - q: "Can I add a Copilot page to a Copilot notebook?"
    a: "Yes. Microsoft Support says pages created in Copilot Chat can be added to notebooks, and .page and .loop files are supported reference formats. This is the normal path when a single answer grows into a project."
  - q: "Do I need a separate license for Copilot Notebooks?"
    a: "Copilot Notebooks requires a Microsoft Copilot or Copilot Chat license, and creating a notebook needs a SharePoint or OneDrive license (service plan). It is also available to Microsoft 365 Personal, Family, Premium and Pro subscribers. OneNote only needs a Microsoft 365 account or an Office license."
  - q: "Can guests outside my organization open a shared Copilot notebook?"
    a: "No. Microsoft Learn states that Copilot Notebooks don't support external sharing. Guests also can't open shared Copilot Pages directly via link. For work with external partners, OneNote or a regular SharePoint document is the safer choice."
  - q: "Does Copilot Notebooks use my files to train the AI model?"
    a: "Microsoft states that Copilot Notebooks doesn't use user data to train the large language model. Your notebook and pages are stored in a user-owned SharePoint Embedded container inside your Microsoft 365 tenant."
  - q: "Where do I find Copilot Notebooks if I mainly work in OneNote?"
    a: "Microsoft Support says Copilot Notebooks is now built into OneNote as well as the Microsoft Copilot app. You can work in the same notebook from either place. If the option is missing, ask IT to check your license and the admin policy that controls creation of Pages and Notebooks."
---

Copilot Notebooks vs Pages comes down to the shape of the work. Use a Copilot notebook for one project with many sources, where Copilot answers only from the files you add. Use a Copilot page to keep, edit and share a single Copilot answer. Use OneNote for everyday notes, handwriting and long-term collections that several people edit.

## What is the difference between Copilot Notebooks, Copilot Pages and OneNote?

A Copilot notebook is a project workspace that grounds Copilot in references you choose. A Copilot page is a single editable canvas built from a Copilot response. A OneNote notebook is a collection of notes that you structure yourself.

Microsoft Support describes Copilot Notebooks as AI-powered spaces that bring together files, chats and pages so Copilot can summarize and answer questions over that context. Copilot Pages are editable, shareable canvases generated from Copilot responses. OneNote notebooks are digital collections of notes where you type, handwrite, clip and organize information over time.

| | Copilot Notebooks | Copilot Pages | OneNote |
|---|---|---|---|
| Best for | One project with many sources | Keeping and refining one Copilot answer | Daily notes, meetings, journaling |
| How Copilot answers | Only from the references you added | From the chat that created the page | Not the core of the tool |
| Structure | Groups pages, files and chats by project | Flat, each page standalone | Sections and pages you build yourself |
| Collaboration | Learn: whole notebook shareable, chats stay private per user. A Support comparison: full notebooks private | Shared page by page, edit or read-only | Several people can edit the same notes |
| Recovery | Deletion is currently permanent | Deletion is currently permanent | Version history and recycle bin |
| Storage | User-owned SharePoint Embedded container | User-owned SharePoint Embedded container | Wherever the OneNote notebook is saved |
| License | Copilot or Copilot Chat license plus SharePoint or OneDrive plan | OneDrive license and active OneDrive site | Microsoft 365 account or Office license |

My rule of thumb: many sources and one project means a notebook. One good answer you want to keep and share means a page. Everything else stays in OneNote.

## When should you use Copilot Notebooks?

Use Copilot Notebooks when a defined project has a fixed set of material and you will ask many questions about it. Microsoft's own examples include summarizing a strategy deck with meeting notes and drafting a go-to-market plan from a product brief and customer feedback.

The value is scope. In a notebook, Copilot answers based only on the references you have added. Microsoft Support states that Copilot doesn't access your entire OneDrive, email, Teams chats or the web unless you add those items. A normal Copilot Chat question searches much wider, which is why answers about a specific project can feel unfocused.

Supported reference formats are .docx, .pptx, .xlsx, .pdf, .page, .loop, OneNote pages and notebooks, and web URLs. Microsoft Support says references update in real time as your project evolves. Each notebook can also carry its own instructions for tone and format, and you can generate an audio overview. Audio overviews are limited to English, Spanish, Japanese, French, German, Portuguese, Italian and Chinese.

For the setup steps, see [how to create a Copilot notebook and add references](https://www.m365.fm/community/u/mirko-p/blog/copilot-notebooks-for-every-project-how-to-use/).

### What are the limits of Copilot Notebooks compared with Pages and OneNote?

The biggest practical limits are the 300-file ceiling, no charts, permanent deletion and broad sharing.

- **300 files:** Copilot can use up to 300 files in a notebook. When you add a SharePoint folder or site, it selects up to 300 files that are most relevant to your prompt. To guarantee a file is included, add it directly.
- **No visuals:** You can't create charts, graphs or images inside a notebook. Build them in Excel or PowerPoint.
- **Deletion:** Deleting a page or notebook is currently permanent. A recycle bin for notebook recovery is in development. OneNote already has a recycle bin.
- **Sharing:** Microsoft's documentation contradicts itself here. Microsoft Learn and the Support FAQ describe sharing a whole notebook: anyone you invite gets editing access and gains access to all referenced files, read-only members aren't supported yet, and groups can't be added as members. The Support page comparing Loop, Pages and Notebooks instead says only individual pages can be shared and full notebooks are private. If the Share button appears in your notebook, assume the Learn behavior applies. External sharing of notebooks is not supported.

My recommendation: for sensitive projects, check every reference before you invite anyone, because sharing the notebook also opens its files.

## Copilot Notebooks vs Pages: when is a page the better choice?

Use a Copilot page when the output is one deliverable, such as a draft, a brainstorm or a summary you want to refine and share. A page starts from a single Copilot response and stays standalone.

Pages can be shared individually with edit or read-only access. Notebooks don't offer read-only access yet. That makes a page the better container for handing one result to a stakeholder who should read but not change it. If the page later turns into a project with many inputs, add it to a notebook as a reference. Details are in [how to use Copilot Pages](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-copilot-pages/).

## Is OneNote being replaced by Copilot Notebooks?

No. Microsoft positions OneNote for ongoing note-taking and Copilot Notebooks for project work with AI help. Copilot Notebooks is now built into OneNote, so both live side by side.

OneNote keeps capabilities that Copilot Notebooks does not offer: free-form layouts, inking, embedded media, tagging, version history and a recycle bin. Microsoft Support also recommends OneNote when several people contribute to the same notes. If you reference OneNote content in a Copilot notebook and share it, Microsoft Learn says you must share the entire OneNote notebook so others can see that content.

## Where does Microsoft Loop fit?

Loop is for live co-authoring with others. Microsoft Support rates Loop's collaboration as high, with real-time co-authoring and presence, Pages as moderate, and notebooks as low. That page explains the low rating by saying full notebooks are private, which conflicts with the sharing described on Microsoft Learn.

Pages can appear in Loop and be added to Loop workspaces. In the SharePoint admin center, the user-owned container that holds Pages and Notebooks shows the application name Loop, because it is shared with Loop My workspace. You don't need to use the Loop app to work with a Copilot notebook.

## Which tool should you pick?

Pick by asking two questions: how many sources feed the work, and how many people must edit it?

- One answer, one reader: Copilot page.
- Many sources, mostly you: Copilot notebook.
- Many editors, notes over time, handwriting: OneNote.
- Real-time team planning: Loop.

One more caution that applies to all of them: Copilot answers grounded in your files are relevant, but not automatically correct. Check numbers and decisions against the source file before you act. More background is on the [Copilot Notebooks entity page](https://www.m365.fm/entity/copilot-notebooks/) and the [OneNote entity page](https://www.m365.fm/entity/onenote/).

## Sources

- [Compare Microsoft Copilot Notebooks and Microsoft OneNote Notebooks (Microsoft Support)](https://support.microsoft.com/en-us/Microsoft-365-Copilot/compare-microsoft-365-copilot-notebooks-and-microsoft-onenote-notebooks)
- [Compare Microsoft Loop, Copilot Pages, and Copilot Notebooks (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/compare-microsoft-loop-copilot-pages-and-copilot-notebooks)
- [How Microsoft 365 Copilot Notebooks works (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/how-microsoft-365-copilot-notebooks-works)
- [Frequently asked questions about Microsoft 365 Copilot Notebooks (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/frequently-asked-questions-about-microsoft-365-copilot-notebooks)
- [How to share a Microsoft 365 Copilot notebook (Microsoft Support)](https://support.microsoft.com/en-us/topic/how-to-share-a-microsoft-365-copilot-notebook-e8faaac5-4976-402d-b0a3-ea61f01555ff)
- [Permissions for Copilot Pages and Copilot Notebooks (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/loop/cpcn-permission?view=o365-worldwide)
- [Requirements for Copilot Pages and Copilot Notebooks (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements?view=o365-worldwide)
