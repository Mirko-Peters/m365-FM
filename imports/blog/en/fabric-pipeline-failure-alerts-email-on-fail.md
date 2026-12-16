---
title: "Fabric Pipeline Failure Alert: Send an Email on Fail"
summary: "Set up a Fabric pipeline failure alert: connect an Office 365 Outlook activity to the On fail path, add run details, or use free Monitor hub emails."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [fabric-data-pipelines, fabric-data-factory, outlook, fabric-data-activator, fabric]
video: VCfNFz0aGro
video_title: "Microsoft Fabric OneLake: The 'OneDrive for Data' Explained"
video_date: 2026-12-06
keypoints:
  - "A Fabric pipeline activity has four conditional paths: UponSuccess, UponFailure, UponCompletion and UponSkip."
  - "The Office 365 Outlook activity sends email from a pipeline and supports dynamic expressions in all fields."
  - "If several activities feed one Outlook activity on the failure path, all of them must fail before the email is sent."
  - "In Fabric pipelines, @pipeline().DataFactory returns the workspace ID and @pipeline().RunId returns the ID of the pipeline run."
  - "Monitor hub schedule failure emails are free, in preview, and cover only scheduled runs, not manual runs."
  - "The Fabric job event Microsoft.Fabric.ItemJobFailed is raised when a job fails, gets stuck or is canceled."
faq:
  - q: "Why did my failure email never arrive even though the pipeline failed?"
    a: "The most common cause is one Outlook activity connected to several activities on the failure path. Microsoft Learn says all of them must fail before it triggers. Also check the connection: with user authentication, the activity is inactive in a workspace you deployed to until someone creates a new connection there."
  - q: "Can a Fabric pipeline send the alert from a shared or service mailbox?"
    a: "Yes, with a workspace identity or service principal connection. Both use application-level Microsoft Graph permissions, which a tenant administrator must grant with admin consent. Microsoft notes these permissions can allow sending email on behalf of users, so scope them with Exchange Online mailbox restrictions."
  - q: "Can I post the failure alert to a Teams channel instead of email?"
    a: "Yes. The Teams activity posts a message in a channel or group chat and supports dynamic expressions. It only supports user authentication, not service principals or workspace identities, and it is inactive when you use CI/CD."
  - q: "Does a handled failure still show the pipeline run as failed?"
    a: "Not always. The Fabric documentation doesn't spell this out. Azure Data Factory documentation, which uses the same conditional paths, says a pipeline with only an Upon Failure path succeeds when that path runs, while a pipeline with both Upon Success and Upon Failure paths is reported as failed. Test it with a forced failure. If the run must show as failed after the email, add a Fail activity after the Outlook activity."
  - q: "Do Monitor hub failure emails work for manual pipeline runs?"
    a: "No. Schedule failure emails only cover failed scheduled runs. For manual runs, use the Outlook activity inside the pipeline or an Activator alert on Fabric job events."
---

A Fabric pipeline failure alert is an email the pipeline sends when a step fails. You build it by connecting an Office 365 Outlook activity to the On fail path of the activity you want to watch. For scheduled pipelines, the Monitor hub can also send free failure emails without changing the pipeline. For manual runs, use the Outlook activity or an Activator alert on Fabric job events.

## How do you set up a Fabric pipeline failure alert with Outlook?

Add an Office 365 Outlook activity, connect it to the failure path of the step you monitor, and fill the subject and body with dynamic content.

1. Open the pipeline, search for **Office 365 Outlook** in the **Activities** pane and add it to the canvas.
2. Connect the **On fail** path of the monitored activity (for example a Dataflow Gen2 or Copy activity) to the Outlook activity.
3. In the Outlook activity's **Settings** tab, open the **Connection** dropdown, select **Browse all**, choose **Office 365 Email** and sign in. Personal email accounts aren't supported, so use an enterprise address.
4. Enter recipients in **To**, separated by semicolons, plus a **Subject** and **Body**. Advanced details let you set a custom From address, CC, BCC, sensitivity and a custom reply-to address. Microsoft Purview sensitivity labels aren't supported.
5. Save, then run the pipeline once with a step that fails on purpose to prove the email arrives.

An alert you never tested is not an alert. Force one failure before you trust it.

### Which dynamic content belongs in the failure email?

The email should identify the pipeline, the run, the workspace and the time. All Outlook activity fields accept expressions, and these system variables cover the essentials:

| Expression | Returns |
|---|---|
| `@pipeline().PipelineName` | Name of the pipeline |
| `@pipeline().RunId` | ID of the specific pipeline run |
| `@pipeline().DataFactory` | ID of the workspace the run is in |
| `@pipeline().TriggerTime` | Time the trigger actually fired to invoke the run |
| `utcNow()` | Current timestamp as a string |

A working subject and body:

```
@concat('Pipeline failure: ', pipeline().PipelineName)

@concat('Run ID: ', pipeline().RunId, ' | Workspace ID: ', pipeline().DataFactory, ' | Failed at (UTC): ', utcNow())
```

The run ID lets you open the exact run in the Monitor hub.

## Why is no failure email sent when only one activity fails?

Because dependencies combine with AND logic. Microsoft Learn states that if several activities are connected to one Outlook activity on failure, all of them must fail for it to trigger.

Say six activities share one email step. One fails, the other five succeed, and no email goes out. Microsoft recommends a separate Outlook activity for each activity you want to monitor. When that gets repetitive, build one dedicated email pipeline with parameters for subject, body and recipients, create a shared pipeline connection for it in **Manage connections and gateways**, and call it from other pipelines with an **Invoke pipeline** activity.

Fabric allows up to 120 activities per pipeline by default, but a failure alert is only useful if it names the step that failed. Small, focused pipelines make that easier.

### What do the four conditional paths do?

Each activity in a Fabric pipeline can branch four ways: **UponSuccess**, **UponFailure**, **UponCompletion** and **UponSkip**. The run conditions below follow the Azure Data Factory documentation, which uses the same paths.

| Path | Runs when | Use it for |
|---|---|---|
| On success | The activity succeeded | The normal next step |
| On fail | The activity failed | Failure email or Teams post |
| On completion | The activity finished, either way | Logging every run |
| On skip | The activity didn't run | Catching skipped branches in generic error handling |

Retries happen before the activity counts as failed. In the activity's **General** tab, retry defaults to 1 with a 30-second interval, and the timeout defaults to 12 hours with a maximum of seven days.

## Which permissions does the Outlook activity need?

The Outlook activity supports three authentication types: user authentication (OAuth), workspace identity and service principal. The choice decides who the email comes from and whether the alert survives deployment.

- **User authentication** sends from your own mailbox. If you deploy the pipeline to another workspace, the Outlook or Teams activity stays inactive until someone creates a new user-auth connection there.
- **Workspace identity and service principal** use application-level Microsoft Graph permissions. A tenant administrator must grant them and give admin consent first. Microsoft notes that these permissions can allow sending email on behalf of users in the tenant. Restrict them to the target mailbox with Exchange Online mailbox policies.

My recommendation: use user authentication for a pilot, then move production alerts to a workspace identity so they don't depend on one person's account.

## When should you use Monitor hub alerts instead of the Outlook activity?

Use Monitor hub alerts when you want failure notifications without editing the pipeline. Job alerting in the Monitor hub is in preview and has two levels.

| Option | Cost | Covers | Setup |
|---|---|---|---|
| Outlook activity on the fail path | Runs as a pipeline activity | Any run, per activity | Inside the pipeline |
| Schedule failure emails | Free | Failed scheduled runs only | Monitor > Manage > Alerts |
| Activator alert rules | Paid, billed as Activator capacity usage | More job events, such as started and succeeded | Needs workspace monitoring |

Schedule failure emails need the Contributor role on the workspace or Write permission on the item. Recipients must be users or groups in your Microsoft Entra tenant, including B2B guests. External addresses aren't supported.

Activator alerts react to Fabric job events. The event `Microsoft.Fabric.ItemJobFailed` is raised when a job fails, including when it gets stuck or is canceled. The Activator must be in the same region as the event source. For the trade-offs between Activator and other alert types, see [Power BI alerts compared](https://www.m365.fm/community/u/mirko-p/blog/power-bi-alerts-data-alerts-vs-activator-vs-power-automate/) and the [Fabric Activator entity page](https://www.m365.fm/entity/fabric-data-activator/).

Rule of thumb: turn on free schedule failure emails for every scheduled pipeline as a safety net, and add Outlook activities only where you need step-level detail.

## What should you check after a failure email arrives?

Look up the run ID from the email in the Monitor hub to open the exact run, then fix the failing step. Dataflow Gen2 steps often fail because the source schema changed; [this guide to Dataflow Gen2 refresh failures](https://www.m365.fm/community/u/mirko-p/blog/dataflow-gen2-refresh-failures-fix-schema-drift/) covers that case. If you are coming from Azure, [Fabric Data Factory vs Azure Data Factory](https://www.m365.fm/community/u/mirko-p/blog/fabric-data-factory-vs-azure-data-factory/) explains where pipelines differ. More on pipelines is on the [Fabric data pipelines entity page](https://www.m365.fm/entity/fabric-data-pipelines/).

## Sources

- [Use the Office 365 Outlook activity (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/outlook-activity)
- [Module 3: Automate and send notifications with Data Factory (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/tutorial-end-to-end-integration)
- [Expression language in Data Factory for Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/expression-language)
- [Activity overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/activity-overview)
- [Use the Teams activity (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/teams-activity)
- [Set up job alerts in the Monitor hub (Microsoft Learn)](https://learn.microsoft.com/fabric/admin/monitoring-hub-alerts)
- [Explore Fabric job events (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-hub/explore-fabric-job-events)
- [Pipeline failure and error handling in Azure Data Factory (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/data-factory/tutorial-pipeline-failure-error-handling)
- [Use the Fail activity (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/fail-activity)
