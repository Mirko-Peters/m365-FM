---
title: "Microsoft Forms Power Automate: Automate Form Responses"
summary: "Connect Microsoft Forms to Power Automate: use the new-response trigger, read the answers with Get response details, then route them to approvals or Excel."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [microsoft-forms, power-automate, power-automate-trigger, excel, teams-approvals, sharepoint]
video: uiooCAvu_zo
video_title: "Microsoft Forms   Simply Explained"
video_date: 2026-11-29
keypoints:
  - "A Forms flow starts with the trigger When a new response is submitted and reads the answers with the action Get response details."
  - "The Microsoft Forms connector is a standard connector and only works with organizational accounts, not personal Microsoft accounts."
  - "Group forms don't appear in the trigger's form list. Paste the part of the address after FormId= into the Form Id field."
  - "Open results in Excel creates a live workbook that updates itself. Adding your own table or formulas to it can stop the sync."
  - "Write flow rows to a separate Excel table. The Excel Online (Business) connector supports files up to 25 MB."
  - "Approval flows need Dataverse and any license that includes Power Automate with standard connectors, such as Office 365."
faq:
  - q: "Can I use Power Automate with Microsoft Forms on a personal account?"
    a: "No. Microsoft's connector reference states that the Microsoft Forms connector only works with organizational accounts, so a form on a personal account can't trigger a flow."
  - q: "Why does my flow not see my group form?"
    a: "Group forms don't show up in the trigger's drop-down list. Open the form in edit mode, copy the part of the address after FormId= and paste it into the Form Id field of the trigger."
  - q: "Does a flow run for responses that arrived before I built it?"
    a: "Don't count on it. Microsoft describes the trigger as firing when a new response is submitted and doesn't document a backfill for earlier responses. To process those, work from the Excel workbook from Open results in Excel or the CSV export and handle those rows separately."
  - q: "Can I change the form after the flow is built?"
    a: "Yes, but test the flow again. The outputs of Get response details are dynamic and follow the form's questions. Microsoft also warns that deleting a question permanently deletes it along with its response data."
---

Microsoft Forms and Power Automate work together through one trigger: **When a new response is submitted**. Point it at your form, add **Get response details** to read the answers, then send them where they belong: an approval, an Excel table, a SharePoint list or an email. Every submission runs the flow, so nobody retypes anything.

A form on its own is a survey. With a flow behind it, it becomes the front door of a process. This guide covers the build, where the answers should land, and the limits that cause most broken Forms flows.

## How do you connect Microsoft Forms to Power Automate?

You connect them in three steps:

1. Create an automated cloud flow and choose the Microsoft Forms trigger **When a new response is submitted**.
2. Pick your form in the Form Id field.
3. Add the action **Get response details** with the same Form Id and the Response Id from the trigger.

The step order matters because the trigger only tells the flow that a response exists. Microsoft's connector reference describes the trigger output as a payload with a Response Id, the unique identifier you pass to **Get response details** to fetch the content. Only after that action do the answers appear as dynamic content you can use in later steps.

Three facts from the [Microsoft Forms connector reference](https://learn.microsoft.com/en-us/connectors/microsoftforms/) decide whether your flow works at all:

- **Organizational accounts only.** The connector doesn't work with personal Microsoft accounts.
- **Group forms need the Form Id by hand.** They aren't listed in the drop-down. Copy the value after `FormId=` from the address bar while editing the form.
- **Use the current trigger.** An older version of the trigger is marked deprecated. Build new flows on the current one.

The Forms connector is a standard connector. If you are new to triggers and actions, start with [How to use Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/).

## What can a Forms flow do with each response?

Anything a standard connector can reach. The common patterns are a notification, a confirmation, an approval and a log entry.

| Goal | Steps after Get response details | Watch out for |
|---|---|---|
| Notify the team | Send an email or post in Teams | Link to the record instead of pasting every answer |
| Confirm to the respondent | Send an email to the address the form recorded | Anonymous forms don't show a name or email |
| Manager sign-off | Start and wait for an approval, then check the outcome | Needs Dataverse in the environment |
| Running log | Add a row into a table (Excel) or create a SharePoint list item | Use a separate workbook, not the live Forms one |
| Request tracking | Create a SharePoint item, then update it after approval | Plan the columns before you build |

A vacation request is the classic example: the employee submits name and dates, the flow sends an approval to the manager, and only an approved request is written to the log.

## How do you add an approval to a Microsoft Forms flow?

Add **Start and wait for an approval** after **Get response details**, put the form answers into the title and details, and branch on the outcome. Microsoft recommends this action for a quick start: the flow waits for the approvers before it continues.

Power Automate offers five approval types: Everyone must approve, First to respond, two custom response types and Sequential approval, per [Get started with approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals). Approvals need a Dataverse database. In a non-default environment, the user who runs the first approval flow must have an administrator role there. Because the approvals connector is also standard, a license with Power Automate and standard connectors is enough, and Microsoft names Office 365 among them. For the Teams side of approvals, see [Teams Approvals and Power Automate approval workflows](https://www.m365.fm/community/u/mirko-p/blog/teams-approvals-and-power-automate-approval-workflows/).

## Do you need Power Automate to send Microsoft Forms responses to Excel?

Often you don't. **Open results in Excel** creates a workbook with a live data connection, so new responses appear by themselves. A flow is only worth it when you want filtered, approved or reshaped rows.

According to [Check and share your form results](https://support.microsoft.com/en-us/forms/check-and-share-your-form-results), personal forms save the workbook in OneDrive for work or school and group forms save it in SharePoint. The first five columns hold respondent ID, start time, completion time, name and email. Only the form owner and people in your organization with edit rights on the workbook can trigger the data update. **Download a copy** gives you an offline file with no connection to the form.

Microsoft's [sync troubleshooting article](https://support.microsoft.com/en-us/forms/how-to-ensure-your-form-and-workbook-are-in-sync) says that adding your own table or formula to the live workbook can stop the sync, and it advises against adding extra content.

My rule of thumb: the live workbook belongs to Forms, the flow writes to its own workbook. The Excel Online (Business) connector supports files up to 25 MB, can lock a file for up to six minutes after use, and doesn't support simultaneous edits from several clients. Changes can take up to 30 seconds to show up. Keep the flow's table in a separate file and don't let people type into it while the flow runs.

## What limits break Microsoft Forms automations?

Most failures come from form size, response volume or a form that changed after the flow was built. Check these before you go live.

- **Questions:** up to 200 per form, and each Likert statement counts as one question.
- **Responses:** up to 5,000,000 per form for work and school accounts (50,000 in GCC High and DoD). Above 50,000 responses, summary charts, the individual response view, printing and the summary link aren't supported, but you can still export all responses as a CSV file ([limits article](https://support.microsoft.com/en-us/forms/form-question-response-and-character-limits-in-microsoft-forms)).
- **Connector throttling:** 300 API calls per connection every 60 seconds.
- **Deleted questions:** deleting a question permanently removes it and its response data, and the flow loses that field.
- **Branching:** branches only move forward. A branch to an earlier question sends people straight to Submit, so later questions arrive empty in your flow ([branching article](https://support.microsoft.com/en-us/forms/use-branching-logic-in-microsoft-forms)).

My recommendation: make questions the flow depends on required, test with a colleague through every branch, and only then switch the form link on. For the basics of the form itself, see [What is Microsoft Forms?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-forms-features-limits-and-tips/) and the [Microsoft Forms entity page](https://www.m365.fm/entity/microsoft-forms/).

## Sources

- [Microsoft Forms connector reference (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/microsoftforms/)
- [Excel Online (Business) connector reference (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/)
- [Get started with approvals in Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/get-started-approvals)
- [Check and share your form results (Microsoft Support)](https://support.microsoft.com/en-us/forms/check-and-share-your-form-results)
- [How to ensure your form and workbook are in sync (Microsoft Support)](https://support.microsoft.com/en-us/forms/how-to-ensure-your-form-and-workbook-are-in-sync)
- [Form, question, response, and character limits in Microsoft Forms (Microsoft Support)](https://support.microsoft.com/en-us/forms/form-question-response-and-character-limits-in-microsoft-forms)
- [Use branching logic in Microsoft Forms (Microsoft Support)](https://support.microsoft.com/en-us/forms/use-branching-logic-in-microsoft-forms)
- [Create a form with Microsoft Forms (Microsoft Support)](https://support.microsoft.com/en-us/forms/create-a-form-with-microsoft-forms)
