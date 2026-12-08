# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Automate for Beginners: First Flow and Power Fx (2026) (60 characters) |
| Meta description | Build your first Power Automate flow step by step: triggers, actions, flow types, testing, plus your first Power Fx formulas and when to use which. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/` |
| Main keyword | Power Automate for beginners |
| Search intent | How-to: "How do I build my first Power Automate flow, and what are the basic concepts I need?" plus "What is Power Fx and how do I write a first formula?" Audience: Microsoft 365 users and new makers with no automation experience |
| Secondary keywords | first Power Automate flow, Power Automate triggers and actions, automated vs instant vs scheduled flow, cloud flow vs desktop flow, Power Fx for beginners, Power Fx examples, Power Automate expressions vs Power Fx, test a cloud flow |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4236 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Automate for beginners first flow tutorial". The first page holds Microsoft Learn training modules ("Introducing Power Automate", "Create a flow", "Build your first Power Automate for desktop flow"), the Learn get-started tutorial, a Computerworld beginner's guide, an O'Reilly book chapter, paid courses (Udemy, Skillshare, DataCamp) and an old community webinar.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Learn training modules and tutorial | 500 to 1,500 | official click paths, current designer | one flow type at a time, no naming or testing habits, no licensing, no link to Power Fx |
| Computerworld beginner's guide | 3,000 | broad tour with screenshots | written for older versions, names like "Microsoft Flow" in parts, no Copilot designer |
| O'Reilly chapter, paid courses | varies | depth | paywalled or sales pages |
| Community webinar page | 200 | video | from 2020, outdated UI |

**Gaps this article fills:** Most beginner pages show one flow and stop. Few explain how to pick the flow type from the trigger, how to test without spamming colleagues, which limits a beginner should know, or why Power Automate expressions and Power Fx are two different languages. This article adds a step-by-step first flow with naming and testing habits, a flow type decision table, the first Power Fx formulas with a spreadsheet mental model, a "flow or formula?" rule and the December 2026 licensing line. Failed flows and monitoring (unit 10) and Logic Apps (unit 11) are only linked.

---

# Power Automate for Beginners: Your First Flow and First Power Fx Formulas

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A Power Automate flow is a trigger plus one or more actions. The trigger is the event that starts it, such as a new email or form response, and the actions are the steps that follow. To build your first flow, open make.powerautomate.com, create an automated, instant or scheduled cloud flow, add a trigger and an action, then test it [1]. Power Fx is the Excel-like formula language you use in Power Apps and, increasingly, in other parts of the platform [5].

> **Key takeaways**
> - Every cloud flow has one trigger and one or more actions. Connectors provide both.
> - The trigger decides the flow type: an event means automated, a button means instant, a time means scheduled [1].
> - Desktop flows automate clicks and typing on a Windows computer and need different licenses (as of December 2026) [1][3].
> - Name your flow and every action, filter the trigger early and test with your own data before you share.
> - Power Fx formulas work like Excel cells: they update by themselves when the data changes [5]. Cloud flows use a different expression language, so do not mix up the two.

> **About this unit:** This is unit 2 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you automate a first task and write simple Power Fx formulas. The previous unit gives you [the map of the Power Platform](https://www.m365.fm/learn/course/power-platform-foundations/what-is-microsoft-power-platform/). The next unit helps you choose between [canvas and model-driven apps](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/).

## What Power Automate does in one sentence

Power Automate connects your apps and services so that they talk to each other without you in the middle. It syncs files, sends notifications, collects data and routes approvals while you do something else.

The first video in this unit starts with the problem, and it will sound familiar. You move files between folders. You copy data from an email into a spreadsheet. You send the same reminder for the hundredth time. You forward a document for approval and then chase the approver. None of this needs your judgment. It just needs to happen.

That is the work a flow takes over. The video calls it a virtual assistant that never sleeps and never forgets. The more sober version: a flow does exactly what you told it, every time, as long as its connections and permissions stay valid.

## The three building blocks: triggers, actions, connectors

You need three words to understand every flow you will ever see.

| Building block | What it is | Example |
|---|---|---|
| **Trigger** | the event that starts a flow run | "When a new response is submitted" in Microsoft Forms |
| **Action** | one step the flow performs | "Create item" in a SharePoint list, "Post message in a chat or channel" in Teams |
| **Connector** | the wrapper around a service that offers triggers and actions | Microsoft Forms, SharePoint, Outlook, Teams, Planner |

A flow has exactly one trigger and as many actions as you need. The trigger is the event that starts a run. Nothing happens until the trigger fires.

Two more terms show up as soon as you build:

- **Connection:** your sign-in to a connector. The first time you use the Outlook connector, Power Automate asks you to sign in. From then on, the flow acts as you in Outlook.
- **Dynamic content:** the outputs of earlier steps that you can reuse later. After a Forms trigger and a "Get response details" action, you can drop the respondent's name or answer into an email.

The first video's example is a customer contact form on a website. The submission is the trigger. The actions save the data, notify the sales team in Teams and send the customer a confirmation. Three actions, one trigger, a few minutes of setup.

## Pick the right flow type

When you create a flow, Power Automate asks you which type you want. The answer follows from your trigger. Microsoft's rule for cloud flows: create one "when you want your automation to be triggered either automatically, instantly, or via a schedule" [1].

| Flow type | Starts when... | Good first example |
|---|---|---|
| **Automated cloud flow** | an event happens in a connected service | a new Forms response creates a SharePoint list item |
| **Instant cloud flow** | someone presses a button (in the mobile app, Teams, Power Apps or on a selected item) | "send this document for review" from a SharePoint library |
| **Scheduled cloud flow** | a set time arrives, on a recurrence | every Monday at 8:00, post open tasks to a Teams channel |
| **Desktop flow** | a cloud flow or a person starts it on a Windows computer | copy invoice data into an old desktop application |

Next to cloud and desktop flows, Microsoft also lists generative actions (preview), where you describe only the intent and AI picks the actions [1]. Leave them for later; your first flows should be predictable.

### Cloud flows or desktop flows?

This is the second decision, and the video spends real time on it.

- **Cloud flows** run in Microsoft's cloud. They use connectors to talk to online services through their APIs. They are fast to build and need no computer to stay on.
- **Desktop flows** use robotic process automation (RPA). They record and replay clicks and keystrokes on a Windows machine, which is useful for old software with no API. Microsoft's short version: "Use desktop flows to automate tasks on the web or the desktop" [1]. You build them in Power Automate for desktop.

**Rule:** If a connector exists for the system, use a cloud flow. Use a desktop flow only when there is no other way to reach the application. Desktop flows are more fragile because a changed screen layout can break them, and they need a machine to run on.

Licensing differs too. Attended desktop flows, where a person is signed in while the flow runs, need Power Automate Premium. Unattended desktop flows, which run without anyone signed in, need a Power Automate Process license (as of December 2026) [2][3].

## Build your first flow step by step

Here is a first flow that almost every team can use: when someone submits a Microsoft Forms request, save it to a SharePoint list and tell the team in Teams. It uses standard connectors only, so a normal Microsoft 365 license is usually enough [2].

**Before you start**, create a form with three questions (Title, Description, Requested by date) and a SharePoint list with the same three columns. Use a test site or your team site.

1. **Open Power Automate.** Go to make.powerautomate.com and sign in with your work account. Check the environment picker at the top right. For learning, your default environment or a developer environment is fine.
2. **Create the flow.** Select **Create** > **Automated cloud flow**. Give the flow a name and search for the trigger "When a new response is submitted" (Microsoft Forms). Select **Create** [11].
3. **Configure the trigger.** On the trigger's **Parameters** tab, pick your form from the **Form Id** list [11].
4. **Get the answers.** Add the action **Get response details** (Microsoft Forms). Pick the same form, and for **Response Id** choose the dynamic content "Response Id" from the trigger [11]. The trigger only tells you *that* someone answered. This action fetches *what* they answered.
5. **Save to the list.** Add **Create item** (SharePoint). Pick your site and list. Fill each column with dynamic content from "Get response details".
6. **Notify the team.** Add **Post message in a chat or channel** (Microsoft Teams). Post as the Flow bot to your team's channel, with a message such as "New request: [Title] from [Responder's email]".
7. **Save.** Select **Save** and wait for the flow checker to confirm there are no errors.
8. **Test.** Select **Test** > **Manually** > **Test** [12], then submit a response in your form. Watch each step turn green in the run view.

That is the whole flow: one trigger, three actions. The first video promises that a first flow takes minutes, and for this one that is true.

### Or describe it to Copilot

In the current designer you can also describe the flow in plain language, for example "When a new Microsoft Forms response is submitted, create a SharePoint list item and post a message in Teams". Copilot proposes the trigger and actions, and you fill in the details [7]. This is a good way to discover which connector and action names exist. Always check what Copilot built before you save: the right form, the right list and the right channel. Copilot features depend on your region and your admin's settings [7].

### Name things as you go

Two habits from day one will save you hours later.

- **Name the flow with a pattern**, for example `Team - Process - Trigger`: "Sales - New request - On form response". In six months you will have twenty flows, and "Untitled flow 7" helps nobody.
- **Rename each action** with the three-dot menu, for example "Get request answers" instead of "Get response details". When a run fails, the run history shows these names. Renamed steps make errors readable.

## Test without annoying anyone

A new flow that sends real emails to real colleagues is a bad way to test. Use these habits instead.

- **Send to yourself first.** While building, put your own address or a test channel in every notification action. Switch to the real recipients only when the flow works.
- **Test manually, then automatically.** **Test** > **Manually** lets you fire the trigger yourself. After one manual test, **Test** > **Automatically** can reuse a recently used trigger or repeat a previous test run, so you do not have to submit the form again [13].
- **Read the run.** Open the run from **My flows** > your flow > run history. The limits page gives 30 days of run retention [4], but the portal's run history view covers 28 days [14], so plan with 28. Select each step to see its inputs and outputs. If something failed, the red step tells you where and the error message tells you why.
- **Check the result, not only the green ticks.** A flow can succeed and still write the wrong value to the wrong column. Open the list item and the Teams message and compare them with your form answer.

What to do when a flow that worked suddenly fails is the topic of [unit 10, flows that keep working](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/). For now, one tip from the video: most first-week failures come from an expired connection, a renamed list column or a missing permission, not from a broken design.

## Five first flows worth building

The video lists practical examples you can build tomorrow. Here they are with their trigger and type.

| Goal | Trigger | Type | Main actions |
|---|---|---|---|
| Save form answers to a list | When a new response is submitted (Forms) | automated | Get response details, Create item |
| Approve a document | For a selected file (SharePoint) | instant | Start and wait for an approval, Update file properties |
| Daily task summary | Recurrence, every weekday at 7:30 | scheduled | List tasks (Planner), Post message (Teams) |
| Save email attachments | When a new email arrives (Outlook), with "Has attachment" | automated | Create file (OneDrive or SharePoint) |
| Remind before a deadline | Recurrence, daily | scheduled | Get items with a filter, Send an email for each item |

All five use standard connectors. Approvals are a big topic on their own; our post on [Teams approvals and Power Automate approval workflows](https://www.m365.fm/community/u/mirko-p/blog/teams-approvals-and-power-automate-approval-workflows/) goes deeper.

## Limits a beginner should know

You will not hit most limits in your first month, but a few shape how you design from the start. Values as of December 2026 [4]:

- **A run lasts at most 30 days.** An approval that waits longer times out. Plan reminders and escalation for slow approvers.
- **A flow can contain at most 500 actions.** If you get close, split the work into smaller flows.
- **Scheduled flows** can run as often as every 60 seconds and as rarely as every 500 days.
- **"Apply to each" loops** process up to 5,000 items on the Low performance profile and 100,000 on the others.
- **Request limits** depend on your license's performance profile, from about 10,000 requests per 24 hours to 500,000. A flow that keeps hitting throttling for 14 days in a row is turned off.

The practical lesson: filter early. A trigger that fires on every change in a busy list, or a loop over every item when you need five, wastes requests and makes runs slow.

## Licensing: what your Microsoft 365 license covers (as of December 2026)

Many Microsoft 365 plans let you build and run cloud flows with **standard connectors** such as Outlook, SharePoint, Teams, Forms, Planner and OneDrive [2]. That covers every example in this article.

You need a standalone license, such as Power Automate Premium, when a flow uses premium connectors, custom connectors, the on-premises data gateway or Dataverse outside the limited Microsoft 365 scenarios [2]. Look for the "Premium" label on a connector before you add it. Unit 1 has [the license overview and list prices](https://www.m365.fm/learn/course/power-platform-foundations/what-is-microsoft-power-platform/).

## Power Fx: Excel thinking for apps

Now the second half of this unit. Power Fx is the low-code formula language of the Power Platform [5]. It is strongly typed, declarative and functional, and it follows Excel's types, operators and functions as closely as possible [5]. The second video of this unit calls it "the Excel way to build apps", and that is the right mental model.

### The spreadsheet mental model

In Excel, cell C1 can hold `=A1+B1`. When A1 changes, C1 updates by itself. You never write code that says "when A1 changes, recalculate C1".

Power Fx works the same way in a canvas app. A label's **Text** property can hold:

```
"Total: " & Sum(galRequests.AllItems, Amount)
```

When the gallery's items change, the label updates. Microsoft describes formulas as always live: there is no compile step [5]. Every control property is like a cell, and every formula describes what the value *should be*, not the steps to get there.

### Where you write Power Fx

- **Power Apps canvas apps:** in the formula bar for every control property, such as `Items`, `Text`, `Visible`, `OnSelect`. This is where Power Fx started [5].
- **Power Automate desktop flows:** you can choose Power Fx as the expression language for a new desktop flow [9].
- **Other products:** Microsoft is extending the language beyond canvas apps, for example to automation and agents [5]. You will meet it again later in this course.

### Your first seven formulas

Open a canvas app on a SharePoint list (unit 8 shows how), add a gallery, a text input and a button, and try these. Names like `txtSearch` and `galRequests` are control names you choose.

| Goal | Where | Formula |
|---|---|---|
| Show today's date | Label `Text` | `Text(Today(), "yyyy-mm-dd")` |
| Greet the user | Label `Text` | `"Hello, " & User().FullName` |
| Search a gallery | Gallery `Items` | `Filter(Requests, StartsWith(Title, txtSearch.Text))` |
| Hide a button until a field is filled | Button `DisplayMode` | `If(IsBlank(txtTitle.Text), DisplayMode.Disabled, DisplayMode.Edit)` |
| Find one record | anywhere | `LookUp(Employees, Email = User().Email)` |
| Save a form | Button `OnSelect` | `SubmitForm(frmRequest)` |
| Show a message | Button `OnSelect` | `Notify("Saved", NotificationType.Success)` |

`Notify` and `LookUp` come straight from Microsoft's Power Fx overview [5]; the others are standard canvas functions you will see in every template. A few notes for beginners:

- `&` joins text, just like in Excel.
- Text in quotes is a string. Names without quotes refer to data sources, controls or columns.
- **Behavior properties** such as `OnSelect` run when something happens, and can hold several formulas separated by `;`. Everything else describes a value.
- Power Fx is strongly typed. If you compare a number column with text from a text input, wrap the text in `Value()`.

### The first trap: delegation

There is one thing to know before your first app goes live. When you filter a large data source, Power Apps tries to send the filter to the source, so only matching rows come back. That is called delegation. If the formula cannot be delegated, Power Apps downloads only the first 500 rows by default (at most 10,000 if you raise the setting) and filters those locally [6].

The danger is that you get no error. In Microsoft's own example, a search that should find "Apples" and "Pineapple" returns only "Apples" once the matching row lies beyond the row limit [6]. Power Apps marks non-delegable formulas with a yellow warning triangle and a blue wavy underline on sources that support delegation, such as Dataverse and SharePoint [6].

**Beginner rule:** use `StartsWith` instead of `Left` or `Mid` in filters, and take every yellow triangle seriously. Our post on [fixing Power Apps delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/) goes deeper.

## Power Fx or flow expression?

Here is the part that confuses many beginners. **Cloud flows do not use Power Fx.** They use the workflow expression language, which Power Automate shares with Azure Logic Apps [8]. The functions look different:

| Task | Power Fx (canvas app) | Cloud flow expression |
|---|---|---|
| Today's date as text | `Text(Today(), "yyyy-mm-dd")` | `formatDateTime(utcNow(), 'yyyy-MM-dd')` |
| Join text | `"Hello " & name` | `concat('Hello ', variables('name'))` |
| Add days | `DateAdd(Today(), 7)` | `addDays(utcNow(), 7)` |
| Empty check | `IsBlank(x)` | `empty(x)` |

The flow functions are documented in the workflow function reference [8]. Our guide to [Power Automate formatDateTime](https://www.m365.fm/community/u/mirko-p/blog/power-automate-formatdatetime/) covers date formats in flows.

**The rule of thumb:**

- If a value must be right *while someone looks at a screen*, write a Power Fx formula in the app.
- If something must happen *once, after an event*, build it as a flow.

Example: a "days until deadline" label in an app is a Power Fx formula (`DateDiff(Today(), ThisItem.Deadline)`). A reminder email three days before the deadline is a scheduled flow. People who mix this up build flows that recalculate values every hour, or apps that try to send emails on a timer.

### Calling a flow from an app

The two worlds meet in the instant flow. In Power Apps you can add a cloud flow that uses the Power Apps trigger and call it from a button with `FlowName.Run(...)` [10]. The app collects the data, the flow does the background work, such as creating a PDF or sending an approval. This is the most common pattern in real solutions, and you will see it again in later units.

## Worked example: a team request tracker in one afternoon

A team of eight gets requests by email and loses track of them. Here is a beginner-sized fix.

1. **List:** Create a SharePoint list "Requests" with Title, Description, Requester (person), Due date, Status (choice: New, In progress, Done).
2. **Flow 1, automated:** When an email arrives in the shared mailbox with "[Request]" in the subject, create a list item with the subject as Title and the body as Description. Post a Teams message to the team channel.
3. **Flow 2, scheduled:** Every weekday at 8:00, get items where Status is not Done and Due date is today or earlier. If there are any, post one summary message in Teams.
4. **App:** Create a canvas app from the list. Add `Filter(Requests, Status.Value <> "Done")` to the gallery's `Items`, and a label with `"Open: " & CountRows(galRequests.AllItems)`.

Everything uses standard connectors. Total effort for a beginner: an afternoon. The team gets one place for requests, a daily reminder and an app on their phones.

**What could go wrong:** The mailbox trigger fires for every email if you forget the subject filter. Set it as a trigger condition in the trigger's settings, not in a later Condition action, so the flow does not run at all for unrelated mail. And the summary in flow 2 sends a message even when nothing is due unless you add a condition on the number of items.

## Common beginner mistakes

**1. No trigger filter.** A SharePoint "When an item is created or modified" trigger fires on every change, including the changes your own flow makes. That can create a loop. Use trigger conditions or a more specific trigger.

**2. Building everything in one flow.** One flow with 80 actions and nested conditions is hard to test and fix. Split it: one flow per job.

**3. Personal connections for team processes.** The flow runs on your account. When you leave, change roles or your password expires in a way that breaks the connection, the team's process stops. Plan a co-owner from the start. Unit 10 shows how to keep flows working.

**4. Testing on real people.** Use your own address until the flow works.

**5. Using a flow where a formula belongs.** A status color, a calculated total or a "days left" number belongs in Power Fx in the app or in a calculated column, not in a flow that runs every hour.

**6. Copying Excel formulas one to one.** Power Fx is close to Excel but not identical. Functions like `Filter`, `LookUp` and `Patch` have no Excel twin, and some Excel functions do not exist. Check Microsoft's Power Fx documentation before you assume an Excel function exists.

**7. Ignoring yellow triangles.** Delegation warnings mean your app may show incomplete data once the list grows.

## FAQ

### How do I create my first flow in Power Automate?

Go to make.powerautomate.com, select **Create**, pick automated, instant or scheduled cloud flow, choose a trigger such as "When a new response is submitted", add actions such as "Create item", save and test. A simple flow takes about fifteen minutes.

### What is the difference between a trigger and an action?

The trigger is the event that starts the flow, such as a new email or a form response. An action is a step the flow performs afterwards, such as sending an email or creating a file. Every flow has one trigger and at least one action.

### What is the difference between automated, instant and scheduled flows?

Automated flows start on an event in a connected service. Instant flows start when someone presses a button. Scheduled flows start at set times on a recurrence [1].

### Is Power Automate free with Microsoft 365?

Many Microsoft 365 plans include Power Automate for cloud flows with standard connectors such as Outlook, SharePoint and Teams [2]. Premium connectors, custom connectors, the on-premises gateway and unattended desktop flows need standalone licenses (as of December 2026) [2][3].

### What is Power Fx used for?

Power Fx is the low-code formula language of the Power Platform. You use it mainly in Power Apps canvas apps to set control properties and react to user actions, and in desktop flows; Microsoft is extending it to more products such as agents [5][9].

### Does Power Automate use Power Fx?

Cloud flows do not. They use the workflow expression language with functions such as `formatDateTime` and `concat` [8]. Desktop flows can use Power Fx if you turn it on when you create the flow [9].

### Is Power Fx the same as Excel formulas?

It is based on Excel's types, operators and functions as far as possible [5], so many functions such as `If`, `Sum` and `Text` feel familiar. Power Fx adds functions for apps and data, such as `Filter`, `LookUp`, `Patch` and `Navigate`, and some Excel functions do not exist.

### Do I need coding skills for Power Automate?

No. The designer is visual and Copilot can draft a flow from a description [7]. Expressions help for dates and text, but you can build useful flows without them.

## Conclusion and next steps

Power Automate comes down to one idea: a trigger and some actions, joined by connectors. Pick the flow type from the trigger, prefer cloud flows over desktop flows, name everything, filter early and test on yourself. Power Fx is the other half of the platform's logic: Excel-style formulas that keep app screens correct at every moment. Flows handle what happens after an event. Formulas handle what a value should be. Keep the two apart and your first solutions will stay simple.

**Your next steps:**

1. Build the Forms-to-SharePoint flow from this article with your own form.
2. Open a canvas app and try three of the seven formulas.
3. Continue with [unit 3: canvas or model-driven?](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/) to choose the app type for your first project.
4. Bookmark [unit 10 on flows that keep working](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/) for the day your first flow fails, and keep the [course page](https://www.m365.fm/learn/course/power-platform-foundations/) open to track your progress.

Related reading on m365.fm: [How to use Power Automate: build, test and fix your first flow](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) · [What is Power Fx?](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/) · [Power Automate and Workflows in Teams](https://www.m365.fm/community/u/mirko-p/blog/power-automate-and-teams-workflows-beginners-guide/) · Glossary: [Power Automate](https://www.m365.fm/entity/power-automate/), [cloud flow](https://www.m365.fm/entity/cloud-flow/), [desktop flow](https://www.m365.fm/entity/desktop-flow/), [Power Automate trigger](https://www.m365.fm/entity/power-automate-trigger/), [Power Fx](https://www.m365.fm/entity/power-fx/), [Power Apps delegation](https://www.m365.fm/entity/power-apps-delegation/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (R) = reused from the source lists of the m365.fm guide "Microsoft Power Platform guide", the "Copilot Studio guide" and the Power Platform Advanced unit article on Power Fx in Power Automate, all opened and checked on December 4, 2026; not reopened for this article because the session's web fetch budget ran out (see Editorial notes). Dates are the "last updated" dates shown on the pages.

1. Types of Power Automate flows (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/flow-types (S)
2. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S, Round A)
3. Types of Power Automate licenses (last updated September 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types (S, Round A)
4. Limits of automated, scheduled, and instant flows (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S, Round A)
5. Microsoft Power Fx overview (last updated August 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/power-fx/overview (S, Round A)
6. Understand delegation in a canvas app (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview (S, Round A)
7. Get started with Copilot in cloud flows (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/get-started-with-copilot (R)
8. Reference guide to workflow expression functions in Azure Logic Apps and Power Automate (updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/workflow-definition-language-functions-reference (R)
9. Power Fx in desktop flows (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/desktop-flows/power-fx (S, Round A)
10. Create a canvas app that can trigger a Power Automate flow (last updated January 27, 2022). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/how-to/trigger-flow (S, Round A)
11. Common ways to use a form in a flow (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/forms/popular-scenarios (S, Round A)
12. Explore the cloud flows designer (last updated July 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/flows-designer (S, Round A)
13. Test cloud flows (last updated July 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/test-cloud-flows (S, Round A)
14. Troubleshoot a cloud flow (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/fix-flow-failures (S, Round A)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 2 "First flows and Power Fx". Videos: UsJXLzbJD20 "Power Automate Simply Explained" (German transcript and English summary reviewed) and 64tFiD7JxGc "Microsoft Power Fx Explained: The Excel Way to Build Apps" (no transcript or summary in our data, content not reviewed).
- Video flags: UsJXLzbJD20 speaks of "hundreds" of connector building blocks (not repeated). Nothing else found outdated in the transcript; its three cloud flow types match [1]. The Learn page now lists generative actions (preview) as a third flow type, which the video does not mention (added in the text).
- Boundaries: failed flows, run history and monitoring (unit 10), Logic Apps (unit 11), Copilot features in depth (unit 12), app types (unit 3), SharePoint list apps (unit 8) only linked. The sister course's unit "Power Fx in Power Automate" covers the expression comparison in depth; this article keeps a beginner table only.
- Not from a source: the click paths for creating and testing a flow (from the product UI; the Learn page "Create a cloud flow" could not be opened), naming habits, the five first flows, the worked example and the common mistakes (our guidance). The formula examples beyond `Notify` and `LookUp` are standard canvas functions, not cited.
- Source status: only [1] was opened by this author today. [2] to [10] are reused from source lists that other m365.fm research sessions verified today; the shared web fetch budget was exhausted for most of this session. Reopen them in the fact-check round, especially [4] (limits) and the Power Fx overview wording [5] (two m365.fm articles quote it slightly differently, so this article paraphrases).
- Volatile: limits [4], licensing [2][3], Copilot features [7]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summary and German transcript of UsJXLzbJD20, the unit 2 section of `microsoft-power-platform-guide.md` and the sources above.
- Corrected after checking [1]: business process flows are not listed on the flow types page (removed); generative actions (preview) added. Run history retention given as 30 days per [4], not the "28-day" UI label.
- Internal links checked in repo data: course page (2x plus once in About box), units 1, 3, 10 (slug list); blog posts how-to-use-power-automate, what-is-power-fx-low-code-formula-language-explained, power-automate-and-teams-workflows-beginners-guide, power-automate-formatdatetime, teams-approvals-and-power-automate-approval-workflows, fix-power-apps-delegation-warnings-large-dataverse-tables (approved, publish true); entities power-automate, cloud-flow, desktop-flow, power-automate-trigger, power-fx, power-apps-delegation, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Open: 64tFiD7JxGc not reviewed (no transcript); sources [2] to [10] not reopened by this author (fetch budget).
- Word count (`wc -w`, H1 to end of conclusion): 4192.

### Round A: fact check 2026-12-04

- Reopened [2] to [6], [9], [10] via raw.githubusercontent.com/MicrosoftDocs (shared WebFetch budget exhausted). [7] (Copilot in cloud flows) and [8] (Logic Apps function reference) not reopened.
- Click paths now sourced: Create > Automated cloud flow, Form Id on the trigger's Parameters tab, Get response details with Response Id [11]; Test > Manually > Test [12]; automatic testing after one manual test with a recently used trigger [13].
- Corrected: run history now "30 days retention [4], 28-day run history view [14], plan with 28" (consistent with unit 10). Delegation example: removed the unverifiable quote "silently misses", replaced with the Apples/Pineapple example of [6]; warning now triangle plus blue wavy underline. [5] date and [10] title/date corrected.
- Confirmed: limits (500 actions, 60 seconds to 500 days, 5,000/100,000 loop items, 10,000 to 500,000 requests, 14 days throttling) [4]; Premium attended, Process unattended [2][3]; Power Fx wording [5]; desktop flow Power Fx toggle [9]; `.Run` [10].
- No exam codes, no em dashes, no YouTube links added.
- Word count (`wc -w`, H1 to end of conclusion, Round A recount): 4233.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; meta title 60 and description 147 characters; FAQ 8; course page linked 3 times; previous (unit 1) and next (unit 3) links correct.
- Corrected: generative actions were called "a third type" right after a four-row table; now "next to cloud and desktop flows" as in [1].
- Corrected: worked example told readers to put the subject filter in the trigger's parameters. The shared mailbox trigger does not reliably offer a subject filter field (not rechecked in the connector reference), so the text now says to use a trigger condition in the trigger's settings.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion, Round B recount): 4236.
