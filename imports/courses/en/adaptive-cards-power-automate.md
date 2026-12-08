# SEO metadata

| Field | Value |
|---|---|
| Meta title | Adaptive Cards in Power Automate: Teams Guide (2026) (51 characters) |
| Meta description | Build Teams Adaptive Cards in Power Automate that people act on, replace old connector webhooks, and use Copilot to draft and fix flows. As of Dec 2026. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/adaptive-cards-power-automate/` |
| Main keyword | Adaptive Cards Power Automate |
| Search intent | Practical: "How do I send Teams notifications from a flow that people actually act on, which card action do I need, what breaks after the connector retirement, and how far can Copilot help me build these flows?" Audience: makers and admins who already run flows in production |
| Secondary keywords | post adaptive card and wait for a response, adaptive card designer Teams, update message should update card, Workflows webhook Teams, Office 365 connectors retirement, adaptive card version Teams 1.6, Copilot in Power Automate, troubleshoot in Copilot, Copilot cloud flows limitations |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3844 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Power Automate adaptive card Teams wait for a response tutorial 2026" and "Power Automate Teams adaptive card error handling notification". Page one is led by Microsoft Learn ("Create your first adaptive card", "Overview of adaptive cards for Microsoft Teams"), older Power Platform blog posts, community tutorials (C# Corner, dev.to, PnP blog) and Tech Community threads.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Create your first adaptive card" (last updated August 19, 2026) | 1,000 | step-by-step poll card, JSON tips, Designer and VS Code viewer | a poll demo; no design advice, no timeouts, no connector retirement, no Copilot |
| learn.microsoft.com "Overview of adaptive cards for Microsoft Teams" (last updated August 19, 2026) | 900 | the four Teams actions and the known issues | no decision guide, no worked business example |
| c-sharpcorner.com "Sending Approvals Using Adaptive Cards in Microsoft Teams" (updated July 3, 2026) | 600 | full approval card JSON, list update | no explanation of update message, no submit-once rule, no timeouts, no retirement, no Copilot |

**Gaps this article fills:** Tutorials show how to post a card. None explain, in one place, which of the four Teams actions fits which job, what the card version and webhook limits are as of December 2026, how to handle the "nobody answered" case, what changed after the Office 365 connectors in Teams stopped in May 2026, and how far Copilot in Power Automate can help build and fix these flows today. This article covers that with Microsoft sources opened on December 4, 2026.

---

# Adaptive Cards in Power Automate: Teams Notifications People Act On

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use Adaptive Cards in Power Automate when a Teams message should ask for a decision, not just inform. Only the actions that end in **wait for a response** can collect input; on other cards, only URL buttons work [1]. Design the card in the Adaptive Cards Designer, set an **Update message** so nobody submits twice, and plan for people who never answer. Copilot in the new designer can draft, edit, explain and troubleshoot such flows, but it does not know your standards [6][7].

> **Key takeaways**
> - Four Teams actions post cards as the Flow bot: two only inform (URL buttons work), two wait for a response and return the input to the flow [1].
> - A wait-for-response card can be submitted once. Later submissions are ignored. Without an update message, the card resets and looks unanswered [1].
> - Teams supports Adaptive Card features up to version 1.6, also on mobile [3].
> - Office 365 connectors in Teams stopped working after a rollout from May 18 to May 22, 2026. The replacement is Workflows webhooks; posts come from the Flow bot and MessageCard buttons cannot post back [4].
> - Copilot in cloud flows works only in the new designer, is optimized for English, and cannot edit some flow types [6][7].

> **About this unit:** This is unit 10 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers interactive Teams notifications with Adaptive Cards and building flows with Copilot. The previous unit covers [error handling and logging in Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/). The next unit covers [AI Builder and document processing](https://www.m365.fm/learn/course/power-platform-advanced/ai-builder-document-processing/).

## What this unit covers and what the videos say

The first video, "Fix Useless Teams Notifications with Adaptive Cards", starts with a blunt diagnosis. Most Teams notifications are static text that asks nothing of the reader, so people mark them as read without looking. Its fix has three steps: design the card in the Adaptive Card Designer, wire it into a flow, and test it with a pilot group. The video ends with a simple task card to approve or postpone without leaving the chat. All of that still holds. The video's best practical tip is easy to miss: check which account the Teams connection uses before you test. The video opens with an event ad for January 2027, which you can skip.

The second video, "How to Use Microsoft Copilot in Power Automate: Beginner Guide", shows where Copilot appears and where it stops. Several statements are now dated:

- **"Copilot cannot debug runtime errors and has no access to run history."** As of December 2026, Microsoft documents **Troubleshoot in Copilot**, which helps identify and resolve errors "during testing of cloud flows or when reviewing flow run history" in the new designer [6][10]. The video itself said Microsoft was working on this.
- **Prices.** The video says $15 for Power Automate Premium and $20 for Power Apps Premium. Power Automate Premium is still $15.00 per user per month, paid yearly [11]. Power Apps Premium rises to $22 on January 1, 2027 [12].
- **AI Builder credits.** The video says AI Builder credits in premium licenses end on November 1, 2026. More precisely: add-ons and seeded credits reached end of life on that date, future premium licenses no longer bring seeded AI Builder credits, existing credits are honored to the end of the contract term, and Copilot Credits are used afterwards [13]. Unit 11 covers this in depth.
- **Copilot in the automation center** is described in the video as US-only with a ten-question memory. We could not confirm these limits in current documentation; check before you rely on them.

Error handling basics (scopes, Terminate, logs) are [unit 9](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/). Agent-based approvals in Copilot Studio are [unit 16](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-approvals/), and agent flows versus Power Automate is [unit 17](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/).

## What an Adaptive Card is, and what Teams supports

Adaptive Cards are JSON that describes a small piece of UI: text blocks, fact sets, images, input fields and buttons. Teams renders the JSON as native UI in a chat or channel, in the Teams look. Power Automate posts the card through the Microsoft Teams connector and, with the right action, waits for the answer [1].

These platform facts shape every design, as of December 2026:

| Fact | Value | Source |
|---|---|---|
| Card version | Teams supports Adaptive Card features of v1.6 or earlier; the mobile app supports up to 1.6, later versions may render incorrectly | [3] |
| Styling | positive or destructive action styling is not supported in Teams | [3] |
| `Action.Submit` | `isEnabled` is not supported in Teams | [3] |
| Incoming webhooks | all native elements except `Action.Submit`; supported actions are `Action.OpenUrl`, `Action.ShowCard`, `Action.ToggleVisibility` and `Action.Execute` | [3] |
| Images | must be valid URLs; image content cannot be embedded directly | [2] |
| Government clouds | Adaptive Cards in Power Automate are not available in DoD | [1] |

Set `"version": "1.5"` or `"1.6"` in your JSON only if you use features that need it. A lower version renders more reliably across clients. Microsoft's own sample uses version 1.0 [2].

## The four Teams actions and when to use each

All four actions post as the Flow bot [1]:

| Action | Interactive? | Flow waits? | Use for |
|---|---|---|---|
| Post your own adaptive card as the Flow bot to a user | URL buttons only | no | personal notices with a "View" link |
| Post an adaptive card as the Flow bot to a Teams user, and wait for a response | yes | yes, until that person responds | one person's decision |
| Post your own adaptive card as the flow bot to a channel | URL buttons only | no | team alerts, error notices |
| Post an adaptive card as the flow bot to a Teams channel, and wait for a response | yes | yes, until anyone in the channel responds | "first responder" decisions |

The rules that decide whether your card works [1]:

- **Only wait-for-response cards collect data.** Cards from the other actions "return an error for all button actions except OpenURL". An `Action.Submit` button on a non-waiting card shows an error to the user.
- **One submission per card.** "The flow run continues after the first response, and any further submissions are ignored."
- **Update message.** Only the text in **Update message** shows on the replacement card after submission. Without it, "the card resets and then appears exactly the same". Configure both **Update message** and **Should update card**.
- **Submitter details.** The responder's user ID comes back as dynamic content. For name, department or manager, add an Office 365 Users lookup.
- **Channel cards.** The flow continues when anyone in the channel responds. Use them only when any member may decide. For a named approver, post to that user.

A quick rule: if the card has a button that is not a link, you need a wait-for-response action.

## Designing a card people act on

The first video's point is about behavior, not JSON. A card gets action when it shows three things at a glance: what happened, why it matters to the reader, and the one thing they should do next. If one is missing, the card is noise with better formatting.

Practical design rules:

1. **Title says the decision.** "Approve travel request: Berlin, 3 days" beats "New item created".
2. **Facts, not prose.** Use a FactSet for requester, amount, due date and business key. Four to six facts are enough.
3. **One primary action, one alternative.** Approve and Postpone, or Accept and Reassign. More buttons slow people down.
4. **A required comment when the answer is negative.** Use an `Input.Text` with `isRequired` and an error message. A rejection without a reason creates a second email thread.
5. **A link to the record.** `Action.OpenUrl` to the SharePoint item, the Dataverse row or the document.
6. **Sample data in the Designer.** The Adaptive Cards Designer lets you load sample data and preview the card with real values, which the video demonstrates well. Microsoft recommends validating the JSON in the Designer's card payload editor [2].
7. **Teams host preview.** Select the Microsoft Teams host in the Designer, in both light and dark theme, before anyone else sees the card.

Our post on [the Adaptive Cards Designer in Teams with JSON examples](https://www.m365.fm/community/u/mirko-p/blog/adaptive-cards-in-teams-designer-and-examples/) goes further into layouts.

## Build an Adaptive Card task flow in Power Automate

This is the approve-or-postpone card from the first video, built for production.

1. **Prerequisite.** The Workflows app must be installed in Teams; without it, flow runs may error [2].
2. **Design.** In the Designer, build a card with a title, a FactSet, a ChoiceSet or text input for the comment, and two `Action.Submit` buttons with different `data` values, for example `{"decision": "approve"}` and `{"decision": "postpone"}`.
3. **Add the action.** In the flow, add **Post an adaptive card and wait for a response** (Microsoft Teams connector). Post as **Flow bot**, post in **Chat with Flow bot**, and set the recipient.
4. **Paste and bind.** Paste the JSON into **Message** and replace sample values with dynamic content. Keep all quotation marks straight; malformed JSON is the most common error [2]. Dynamic text from users or lists can contain double quotes, backslashes or line breaks, which break the JSON only at run time. Clean such values with `replace()` before you insert them, and test with a value that contains a quotation mark.
5. **Update message.** Set it to "Thanks, your answer was recorded" with the decision, and turn on **Should update card** [1].
6. **Branch.** After the action, use a **Switch** on the submitted `decision` value.
7. **Wrap in error handling.** Put the card action in a `Try` scope with an explicit timeout in its settings, as described in unit 9, and handle "has timed out" in `Catch`. Keep the timeout well below the 30-day run limit.
8. **Check the connection.** Confirm which account the Teams connection runs as. The video stresses this: a card sent with the wrong connection lands in the wrong place or fails. In a solution, use a connection reference owned by a service account.
9. **Pilot.** Run it with a small group for a week before rollout.

### When nobody answers

A wait-for-response card waits as long as the flow may run. Plan the timeout yourself. The run itself ends after 30 days at most, as covered in unit 9.

There is a known gap: when the wait action times out, it does not return a message ID, so the flow cannot update the old card to say "expired". Users in a Microsoft Tech Community thread have reported this since November 2024, and the only workaround posted, in June 2026, reads the chat messages to find the card's ID [14]. Treat it as a community workaround, not a supported pattern. A simpler approach: on timeout, post a new short message such as "This request expired, a new one was sent" and send a fresh card.

### Cards and the Approvals connector

For classic approvals, the **Start and wait for an approval** action creates its own Teams card. If the approver answers by email or in the approval action center, "the card in Microsoft Teams doesn't auto-update" [15]. Microsoft's mitigation is to turn off the default notification email so people answer in one place [15]. Use the Approvals connector when you need the approval center, history and multiple approvers. Use your own wait-for-response card when you need custom fields or a custom layout.

## Replace the old Teams connectors with Workflows webhooks

If your alerts came from an incoming webhook created as an Office 365 connector in a Teams channel, they have stopped. Microsoft disabled Office 365 connectors in Teams in a rollout from May 18 to May 22, 2026, after several extensions [4]. The recommended replacement is Workflows webhooks, built on Power Automate [4].

How to create one [5]:

1. Open **Workflows** in Teams.
2. Search for a webhook template. There are chat and channel templates, each with a different authentication type.
3. Choose the team and channel, or the chat.
4. Select **Save**. The webhook URL appears on the workflow's details page.
5. Send a POST request with your payload to test it.

What to know, as of December 2026:

- Both Adaptive Card and MessageCard payloads are supported [5]. The webhook templates and the Teams webhook trigger do not need a premium license [5].
- Posts come from the default Workflows (Flow) bot. Custom bot names and icons are not available [4].
- MessageCard payloads render, but HttpPost buttons do not work. For interaction, use Adaptive Cards and handle the response in the workflow [4].
- For Teams incoming webhooks, `Action.Submit` is not supported [3]. A webhook card can link, show and hide content, or use `Action.Execute`, but a "click to approve" flow belongs in a wait-for-response action, not in a webhook.
- The workflow behind the webhook belongs to the person who created it. Give it a co-owner and move business-critical ones into a solution, as unit 9 explains for any flow.

Our post on [the Teams connectors retirement and Workflows](https://www.m365.fm/community/u/mirko-p/blog/teams-connectors-retirement-and-workflows-replacement/) has migration steps for monitoring tools that used the old connectors.

## Worked example: failure alerts as cards

Unit 9 ends with a `Catch` scope that logs a failure. Here is the card it should post.

- **Action:** Post your own adaptive card as the flow bot to a channel (no wait; it only informs).
- **Channel:** the operations channel of the team that owns the process.
- **Title:** "Invoice sync failed: stage Write".
- **FactSet:** flow name, business key, failed action, first error message, time (UTC).
- **Buttons:** `Action.OpenUrl` "View run" (the run link from unit 9) and `Action.OpenUrl` "Open log entry".

No submit button, because this action cannot collect data [1]. If the team should acknowledge the alert, switch to the channel wait-for-response action, add an "I'm on it" button, and write the responder's name into the log. The flow continues as soon as anyone responds [1], which fits a first-responder model.

## Copilot in Power Automate

Copilot turns a description into a draft flow. As of December 2026, Copilot in cloud flows can [6]:

- create a flow from a description, with trigger, actions and connections
- edit a flow on request, for example "Instead of email, I want to post message on Teams channel"
- explain what a flow does and answer product questions
- suggest a flow description
- help troubleshoot errors from test runs or run history (**Troubleshoot in Copilot**, new designer)

Where it appears: **Create with Copilot** on the Home page, the **Copilot pane** in the designer, and **Edit** from My flows or the flow details page [6]. Beyond cloud flows, Microsoft lists Copilot experiences in Process Mining, in Power Automate for desktop (several labeled preview) and in the automation center, where you can ask about past flow runs and work queues [8][9]. Flows as plugins in Copilot for Microsoft 365 are still labeled preview [8].

### Limits that still apply

As of December 2026 [6][7]:

- Copilot works only in the **new designer**, not the classic one.
- It is "optimized for use with English and has limited support for other languages"; the FAQ says the models support English only.
- Personal Microsoft accounts are not supported.
- Copilot cannot edit flows that contain a comment, use the older APIConnection format, use the Power Apps V1 trigger, use certain hybrid triggers (for example Teams compose-message triggers), use Dataverse changeset requests, contain Power Pages components, or are solution flows with connections instead of connection references [7].
- Some designer features are unsupported with Copilot, including the HTML editor in **Send an email** and copy and paste of Scope, Condition and Do until blocks [7].

### Licensing and admin control

You need a standalone Power Automate license, a seeded Microsoft 365 license, or a Power Apps or Dynamics license [7]. There is no separate Copilot charge for this feature.

Admins control availability by region [7][8]:

- In regions with local GPU capacity (Microsoft names the UK, Australia, US and India), Copilot is on by default. Turning it off needs Microsoft Support and a PowerShell script, at tenant level only.
- In other regions, Copilot runs through cross-geo data movement. Turning off **Allow data movement for generative AI features** in the Power Platform admin center turns it off.

Decide this on purpose with your data protection team. Unit 8 covers the [governance side of environments and data policies](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/).

## How to use Copilot well for card flows

Microsoft recommends prompts in the form "When X happens, do Y", as specific as possible, with the connector named [6]. A good prompt for this unit:

> When a new item is created in the Travel Requests list on the HR site, post an adaptive card to the requester's manager in Teams and wait for a response with Approve and Postpone buttons, then update the item's Status column with the answer.

Then work through the draft:

1. **Check every connection.** Copilot sets them up automatically [6]. Make sure the Teams connection is the account you intend.
2. **Replace the card JSON.** Copilot creates a basic card. Paste your Designer JSON instead and bind the dynamic content yourself.
3. **Set Update message and Should update card.** Drafts often leave them empty.
4. **Ask for error handling, then review it.** "Add a Try scope around the main actions and a Catch scope that runs on failure or timeout." Check the run-after settings by hand.
5. **Rename actions.** Generic names make `result()` filters and logs hard to read.
6. **Explain inherited flows.** "What does my flow do?" is the fastest way into someone else's work [6].
7. **Troubleshoot, then verify.** Troubleshoot in Copilot gives "a human-readable summary of the error and, when possible, suggests a solution", and "might not work in all scenarios" [10].

Copilot does not know your naming rules, your data policies, or which account should own production connections. Those remain your job. If you want a step-by-step beginner start, our post on [how to use Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) builds a first flow from scratch.

## Common mistakes

- **Submit buttons on a non-waiting card.** Users get an error [1].
- **No update message.** The card resets, looks unanswered, and people click again [1].
- **Channel wait-for-response for a named approver.** Anyone in the channel can decide [1].
- **Card features above 1.6.** They may break on mobile [3].
- **Webhook cards with `Action.Submit`.** Not supported for incoming webhooks [3].
- **Approval answered in two places.** The Teams card does not update when someone answers by email [15].
- **Trusting the Copilot draft.** Connections, card JSON and error handling need review.
- **Personal ownership.** The workflow behind a Workflows webhook stops when its creator leaves.

## Checklist: Teams card flow ready for production

- [ ] Right action chosen: wait-for-response only when input is needed
- [ ] Card designed and previewed in the Designer with the Teams host, version 1.6 or lower
- [ ] Title states the decision; FactSet with business key; one link to the record
- [ ] Update message and Should update card set
- [ ] Timeout set and "has timed out" handled; expired requests announced
- [ ] Teams connection uses the intended account, through a connection reference
- [ ] Old Office 365 connector webhooks replaced by Workflows webhooks
- [ ] Copilot draft reviewed: connections, JSON, run-after, action names

## Limits and licensing (as of December 2026)

- Teams renders Adaptive Card features up to 1.6 [3].
- Adaptive Cards in Power Automate are not available in DoD [1].
- Workflows webhook templates and the Teams webhook trigger do not need a premium license [5].
- Power Automate Premium: $15.00 per user per month, paid yearly, on the US price page [11].
- Power Apps Premium: $20 today, $22 per user per month from January 1, 2027; the 2,000-seat minimum plan rises from $12 to $14 [12].
- Copilot in cloud flows is included with qualifying Power Automate, Microsoft 365, Power Apps or Dynamics licenses [7].
- AI Builder add-ons and seeded credits reached end of life on November 1, 2026; existing credits run to contract end, then Copilot Credits take over [13].

## FAQ

### How do I send an Adaptive Card to Teams from Power Automate?

Add a Microsoft Teams action that posts an adaptive card as the Flow bot, choose a user or a channel, and paste the card JSON into **Message** [1][2]. Use an action that ends in "wait for a response" if the card should collect input.

### Why does my Adaptive Card show an error when I click Submit?

Only cards posted with a "wait for a response" action can collect data. On other cards, every button except OpenUrl returns an error [1].

### How do I stop people from submitting an Adaptive Card twice?

Set **Update message** and **Should update card**. After the first response, Teams replaces the card with your message; later submissions are ignored anyway [1].

### Which Adaptive Card version does Teams support?

As of December 2026, v1.6 or earlier, including the Teams mobile app [3].

### What replaces Office 365 connectors in Teams?

Workflows webhooks in the Workflows app, which run on Power Automate. Office 365 connectors stopped after a rollout from May 18 to May 22, 2026 [4][5].

### Can Copilot in Power Automate fix failed flows?

It can help. Troubleshoot in Copilot, in the new designer, summarizes errors from test runs or run history and suggests a fix when it can [6][10]. Verify the fix yourself.

### Do I need an extra license for Copilot in Power Automate?

No separate Copilot license. A standalone Power Automate license, a seeded Microsoft 365 license, or a Power Apps or Dynamics license is enough [7].

## Conclusion and next steps

A Teams notification is only useful if someone acts on it. Adaptive Cards make that possible when you pick the right action, keep the card focused on one decision, set an update message and plan for silence. The old connector webhooks are gone; Workflows webhooks replace them with a few limits you should know. Copilot speeds up the first draft and the first diagnosis, but connections, card JSON and error handling still need a human review.

Next steps:

1. Replace one plain-text Teams notification with a card built from the checklist above.
2. Turn your unit 9 failure alert into a channel card with a "View run" button.
3. Find any monitoring tool that still posts through an old connector URL and move it to a Workflows webhook.
4. Continue with [unit 11 on AI Builder and document processing](https://www.m365.fm/learn/course/power-platform-advanced/ai-builder-document-processing/).

All units are listed on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the page.

1. Overview of adaptive cards for Microsoft Teams (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/overview-adaptive-cards (S)
2. Create your first adaptive card (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/create-adaptive-cards (S)
3. Types of cards / cards reference (last updated October 13, 2026). Microsoft Learn (Teams platform). https://learn.microsoft.com/microsoftteams/platform/concepts/cards/cards-reference (S)
4. Retirement of Office 365 connectors within Microsoft Teams (update of April 14, 2026). Microsoft 365 Developer Blog. https://devblogs.microsoft.com/microsoft365dev/retirement-of-office-365-connectors-within-microsoft-teams/ (S)
5. Create incoming webhooks with Workflows for Microsoft Teams (last updated November 19, 2026). Microsoft Support. https://support.microsoft.com/en-us/teams/apps-service/create-incoming-webhooks-with-workflows-for-microsoft-teams (S)
6. Get started with Copilot in cloud flows (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/get-started-with-copilot (S)
7. FAQ for Copilot in cloud flows (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/faq-copilot-cloud-flows (S)
8. Copilot in Power Automate overview (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/copilot-overview (S)
9. Automation center (last updated March 7, 2026, per footer). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/automation-center-overview (S)
10. Troubleshoot a cloud flow (last updated October 31, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/fix-flow-failures (S)
11. Power Automate pricing (US). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing/ (S)
12. Power Apps Premium price update, effective January 1, 2027 (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
13. End of AI Builder credits (last updated October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/endofaibcredits (S)
14. "What if Post adaptive card and wait for a response timeout?" (thread, November 2024 to June 2026). Microsoft Tech Community. https://techcommunity.microsoft.com/discussions/teamsdeveloper/what-if-post-adaptive-card-and-wait-for-a-response-timeout/4299407 (S, community report)
15. Known issues (approvals) (last updated April 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/approvals-known-issues (S)
16. Patel, U.: Sending Approvals Using Adaptive Cards in Microsoft Teams with Microsoft Power Automate (updated July 3, 2026). C# Corner. https://www.c-sharpcorner.com/article/sending-approvals-using-adaptive-cards-in-microsoft-teams-with-microsoft-power-a (S, competitive analysis only)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 10 "Adaptive Cards and Copilot in flows". Videos: htynOQQwWg8 "Fix Useless Teams Notifications with Adaptive Cards" (opens with an event ad; design advice and the connection check still valid), rgkFPpaaESU "How to Use Microsoft Copilot in Power Automate: Beginner Guide" (dated: no run history access, Power Apps price, AI Builder credit wording; automation center "US only, ten questions" not confirmed). German transcripts of both videos were used; `data/video_seo/en.json.gz` has no entries for these IDs.
- Boundaries: error handling and logging are unit 9; AI Builder and credits are unit 11; agent approvals unit 16; agent flows unit 17; Managed Environments unit 8.
- Deviations from `microsoft-power-platform-guide.md` (Unit 10): added Teams card version 1.6 and webhook action limits [3]; Workflows webhook steps and premium-license note [5]; timeout and message ID gap (community) [14]; Approvals card not updating [15]; full list of flows Copilot cannot edit and unsupported features [7]; region and admin control [7][8]; AI Builder credit change [13]; Copilot experiences beyond cloud flows [8][9].
- Our recommendations, not Microsoft statements: design rules, version advice "use the lowest version you need", the expiry-message workaround, the card for unit 9 alerts, the prompt and review list, checklist.
- Volatile, recheck: card version [3], webhook behavior [4][5], Copilot limits and regions [7][8], prices [11][12], AI Builder credits [13].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 10 section of `microsoft-power-platform-guide.md`, course data, German transcripts of htynOQQwWg8 and rgkFPpaaESU, 14 Microsoft sources opened today, one community thread and one competitor page.
- Re-verified from the guide: [1][4][6][7][12]. New: [2][3][5][8][9][10][11][13][14][15].
- Internal links: course page (3x), units 9 and 11 (previous, next), units 8, 16, 17; blog posts `adaptive-cards-in-teams-designer-and-examples`, `teams-connectors-retirement-and-workflows-replacement`, `how-to-use-power-automate` (keys present in `data/sidebar_related.json`); entity `mirko-peters`. Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 3803.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Rechecked today: [1] four action names, OpenURL-only rule, one submission, Update message plus Should update card, DoD; [3] Teams v1.6 (also mobile), no positive/destructive styling, `isEnabled` unsupported, webhook actions; [4] connector shutdown May 18 to 22, 2026, Flow bot identity, no custom name/icon, MessageCard HttpPost buttons unsupported; [5] webhook steps, both payload types, no premium license; [7] Copilot license, English only, non-editable flow types, unsupported features, region and opt-out rules; [11] $15.00; [12] Power Apps Premium $20 to $22 and $12 to $14 from January 1, 2027.
- Corrected: AI Builder credit wording. [13] says add-ons and seeded credits reach end of life on November 1, 2026 and existing seeded customers get no seeded credits with future premium licenses; text and limits list now say that, consistent with unit 11.
- Open: automation center Copilot "US only, ten questions" (video) still not confirmed, article keeps the caveat. Tech Community workaround [14] stays labeled as community.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 says when and how to use Adaptive Cards in Power Automate; kept.
- SEO: meta title 51, description 153 characters; keyword added to the build H2; FAQ 7 questions; course page linked 2x; previous (unit 9) and next (unit 11) links match the slug list.
- Removed the Power Apps price rise from the key takeaways (off the search intent; still in the video notes and limits list). Fixed "three platform facts" above a six-row table.
- Expert additions: dynamic text with quotes, backslashes or line breaks breaks card JSON at run time (clean with `replace()`, our advice); keep the wait timeout well below the 30-day run limit.
- Word count 3,844.
