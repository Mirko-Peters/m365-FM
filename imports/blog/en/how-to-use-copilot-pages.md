---
title: "How to Use Copilot Pages: Create, Edit, Share and Export"
summary: "How to use Copilot Pages: select Edit in Pages under a Copilot response, refine the page with chat or by hand, then share it or turn it into Word or PDF."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [copilot-pages, copilot-chat, microsoft-loop, copilot-notebooks, sensitivity-labels]
video: BHHYKJTFEZk
video_title: "Microsoft Copilot Pages: What It Is and How to Use It"
video_date: 2026-12-03
keypoints:
  - "Copilot Pages is a persistent, editable and shareable canvas in Copilot Chat that opens side by side with the chat."
  - "You create a page by selecting the pencil button Edit in Pages below a Copilot response, or by asking Copilot to create or generate a page."
  - "Work or school accounts can use Copilot Pages with SharePoint or OneDrive storage, even without a Microsoft 365 Copilot license."
  - "Create > Document turns a page into a Word document, and Create > PDF produces a PDF. Microsoft says converting a page to PowerPoint is currently unavailable."
  - "Guests can't open a shared Copilot Page directly from the link, so Copilot Pages is mainly a tool for people inside your organization."
  - "If content on a page is deleted or overwritten, you can browse earlier versions with the arrow buttons in the upper right corner and select Restore version."
faq:
  - q: "Where do I find my Copilot Pages again?"
    a: "Sign in at copilot.cloud.microsoft and open the Microsoft Copilot Library, where your earlier pages are listed. Pages stay there until you delete them. Microsoft notes that the new Home experience is still rolling out, so the navigation can look slightly different in your tenant."
  - q: "Can I add an older chat answer to an existing page?"
    a: "Yes. Below Copilot's response, open the drop-down arrow next to the pencil button, select Add to recent page and choose the page under Recent Pages. The response is added to the bottom of that page."
  - q: "Do colleagues see my Copilot chat when I share a page?"
    a: "No. Microsoft Support says people you share the page with get access to the page and its content and can contribute without accessing your Copilot Chat session. Your prompts stay private; only the page is shared."
  - q: "Can I use Copilot Pages with a personal Microsoft account?"
    a: "Yes, if you have a Microsoft 365 Personal, Family, Premium or Pro subscription. Work or school accounts need SharePoint or OneDrive storage instead, and no Microsoft 365 Copilot license is required for pages."
  - q: "Why does my page get a sensitivity label I didn't choose?"
    a: "Copilot Pages support sensitivity labels, and your organization's label policies decide which labels apply. Microsoft Purview documents label inheritance for Loop pages: when Copilot in the Loop app references labeled files, the page inherits the highest-priority label. Microsoft doesn't spell out the same rule for Copilot Pages, so ask your admin. If your policy requires a justification, you must give one to remove or lower a label."
---

To use Copilot Pages, ask Copilot Chat a question, then select the pencil button **Edit in Pages** below the response. The answer opens as an editable page next to the chat. You refine it with prompts or by typing, share it with colleagues, and turn it into a Word document or PDF when it's ready.

**Copilot Pages** is a persistent, editable and shareable canvas in Copilot Chat. It keeps an AI answer as a file you can work on, instead of a chat message that scrolls away. This guide covers the user side: creating, editing, sharing and exporting a page. Admin settings are a separate topic.

## How do you create a Copilot Page?

You create a page from a chat response or from a new prompt. Both routes open the page side by side with Copilot Chat.

Microsoft Support documents three ways in:

1. **From a response:** type in the **Message Copilot** box, send it, then select the pencil button **Edit in Pages** under Copilot's answer. In some layouts it sits behind the ellipses (**...**) below the response.
2. **From a new chat:** on the Copilot Chat home screen, select the plus button left of the prompt box, hover over **More** and choose **Draft page or code**.
3. **By asking:** start the prompt with "Create a page..." or "Generate a page...". Copilot may then create the page itself when you are drafting lasting content such as a project brief.

To rename the page, select its title. To add another answer to an existing page, open the drop-down arrow next to the pencil button under the response, select **Add to recent page** and pick the page under **Recent Pages**. The answer is added to the bottom of that page.

| Starting point | Best for | How |
|---|---|---|
| Good chat answer | Keeping a vendor comparison or summary | **Edit in Pages** under the response |
| Empty page | Briefs, plans, drafts you build from scratch | Plus button > **More** > **Draft page or code** |
| Prompt only | Letting Copilot decide on a page | "Create a page..." in the prompt |
| Another answer | Collecting answers on one page | Arrow next to the pencil > **Add to recent page** |

My rule of thumb: start in chat, and move an answer to a page only once it's worth keeping. That keeps your library clean.

## How do you edit a page with Copilot?

You can edit a page in two ways and mix them freely: with prompts in the chat, or by typing directly on the page. Copilot can add content, update existing sections, or answer questions about what is already on the page.

To work on one passage, highlight text on the page. A floating toolbar appears; select **Ask Copilot** to chat with Copilot about that content.

If an edit deletes or overwrites something you need, roll the page back. Select the left arrow button in the upper right corner to browse earlier versions, then select **Restore version**. My recommendation: check the page after each broad Copilot edit, and for important paragraphs work on the selection rather than with a "rewrite the page" prompt.

## What can you use Copilot Pages for?

Copilot Pages works best for one clean artifact that you refine and hand over. Microsoft's own examples include a project brief, a comparison of vendor options and a draft customer email.

Pages can draw on content you have permission to view, including OneDrive and SharePoint files, Outlook emails, Teams chats, Loop content, meeting notes and recordings, Planner and To Do tasks and calendar events. The quality of the page depends on how rich that underlying content is, according to Microsoft. Point Copilot at the right files, and the first draft needs far less work.

If the work grows into a project with many sources, move to [Copilot Notebooks](https://www.m365.fm/community/u/mirko-p/blog/copilot-notebooks-for-every-project-how-to-use/). A notebook gathers files and pages so Copilot answers from all of them together. A page stays one deliverable.

## How do you share a Copilot Page with your team?

Select the **Share** icon in the upper right corner of the page. Choose **Copy link** to paste the page into Teams, Outlook or another Microsoft 365 app, where it opens in Loop, or **Copy component** to embed it as a live component that syncs back to the page.

Sharing a Copilot Page works like sharing any OneDrive or SharePoint file. You grant edit or read-only access with a company link or a people-specific link, depending on what your organization allows.

Shared pages support real-time co-authoring. The people you share with get access to the page and its content, not to your Copilot Chat session. Two limits matter in practice:

- **Guests:** external users can't open a shared Copilot Page directly from the link, according to Microsoft Learn. The only documented workaround: a guest adds the link to their own Loop workspace, and cross-tenant guest access must be configured.
- **Simultaneous edits:** Copilot's answers may not reflect everyone's edits until the page is refreshed or Copilot is re-engaged.

Copilot Pages support sensitivity labels and are stored as `.page` files in the same container as Loop My workspace. For Loop pages, Microsoft Purview documents that unlabeled Loop components on the page take over the page's label, and that a page can inherit the highest-priority label from labeled files that Copilot in the Loop app referenced. Microsoft doesn't state the same rule for Copilot Pages.

## How do you turn a Copilot Page into Word or PDF?

Select **Create** in the upper right corner of the page. Choose **Document** for Word, then **Open Word** to continue in Word for the web. Choose **PDF** to generate a PDF version.

Microsoft states that converting a page to a PowerPoint presentation is currently unavailable, so plan to build slides from the Word document instead. For editing in Word, see [how to use Copilot in Word and Outlook](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-copilot-in-word-and-outlook/).

## Who can use Copilot Pages, and what are its limits?

Work or school accounts can use Copilot Pages with SharePoint or OneDrive storage, even without a Microsoft 365 Copilot license. Personal accounts need a Microsoft 365 Personal, Family, Premium or Pro subscription.

Microsoft lists these limits:

- Pages mainly work with Microsoft 365 content; outside data and third-party integrations may not be fully supported.
- Deep customization, such as layout changes or advanced formatting, may be limited.
- Pages with a lot of embedded content or a complex structure can respond slowly or render poorly.
- Copilot Pages is available in the same languages as Microsoft Copilot.

Pages are stored in a user-owned SharePoint Embedded container, the same one used by Loop My workspace. That container follows the OneDrive deletion lifecycle when someone leaves the company. My recommendation: if a page holds something the business needs, convert it to Word and save it in a team site.

Generative AI can be wrong. Treat every page as a first draft and verify numbers before you share them. For the product background, see the [Copilot Pages](https://www.m365.fm/entity/copilot-pages/) and [Microsoft Loop](https://www.m365.fm/entity/microsoft-loop/) entity pages.

## Sources

- [Get started with Microsoft Copilot Pages (Microsoft Support)](https://support.microsoft.com/microsoft-365-copilot/get-started-with-microsoft-365-copilot-pages)
- [Using Copilot Pages with Microsoft Copilot (Microsoft Support)](https://support.microsoft.com/en-us/topic/using-copilot-pages-with-microsoft-copilot-cbceeea1-d3be-4028-9ec5-ba1b55dac1a3)
- [Add Copilot Chat responses to multiple Copilot Pages (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/add-microsoft-365-copilot-chat-responses-to-multiple-copilot-pages)
- [Collaborate with your team on a Copilot Page (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/collaborate-with-your-team-on-a-microsoft-365-copilot-page)
- [View or restore an earlier version of your Copilot Page (Microsoft Support)](https://support.microsoft.com/en-gb/microsoft-365-copilot/view-or-restore-an-earlier-version-of-your-microsoft-365-copilot-page)
- [Share Copilot Pages (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/share-a-microsoft-365-copilot-page)
- [How Microsoft Copilot Pages works (Microsoft Support)](https://support.microsoft.com/microsoft-365-copilot/how-microsoft-365-copilot-pages-works)
- [Draft content with Microsoft Copilot Chat and Copilot Pages (Microsoft Support)](https://support.microsoft.com/en-au/microsoft-365-copilot/draft-content-with-microsoft-365-copilot-chat-and-copilot-pages)
- [Convert your Copilot Page to a Word document (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/convert-your-microsoft-365-copilot-page-to-a-word-document)
- [Convert your Copilot Page to a PDF file (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/convert-your-microsoft-365-copilot-page-to-a-pdf-file)
- [Requirements for Copilot Pages and Copilot Notebooks (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements?view=o365-worldwide)
- [Permissions for Copilot Pages and Copilot Notebooks (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/loop/cpcn-permission?view=o365-worldwide)
- [Compliance summary for Copilot Pages and Copilot Notebooks (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary?view=o365-worldwide)
- [Sensitivity labels for Loop components and pages (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/sensitivity-labels-loop)
