---
title: "Viva Learning API: How to Add External Content with Graph"
summary: "Use the Viva Learning API to add external courses: register a provider, send content by PATCH through Microsoft Graph and fix courses that do not show up."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [viva-learning, graph, microsoft-graph-permissions, learning-management-system, viva-topics]
video: TeoQO0PHTEI
video_title: "Mastering Viva Topics API: Automate Your Company Knowledge"
video_date: 2026-12-30
keypoints:
  - "The Viva Learning API is the employee learning API in Microsoft Graph. It stores course metadata and links, while the course itself stays in the source platform."
  - "Creating a learning provider supports only delegated permissions. Uploading learning content supports only application permissions."
  - "The user who registers the provider needs a Viva Learning or Viva Suite license and a supported role. Knowledge Administrator is the least privileged one."
  - "Learning content is created and updated with the same PATCH request, which returns 202 Accepted."
  - "Every learning content item needs a title, a contentWebUrl, a languageTag and a unique externalId."
  - "Course activity records work only if isCourseActivitySyncEnabled is set to true on the provider. The default is false."
  - "Viva Topics was retired on February 22, 2025. Microsoft recommends SharePoint for company knowledge, with Microsoft Search and Microsoft Copilot on top."
faq:
  - q: "Can I use the Viva Learning API in a government or China cloud?"
    a: "No. Microsoft's reference pages for creating providers, updating content and creating course activities list the global service only. They mark US Government L4, US Government L5 (DOD) and China operated by 21Vianet as not available."
  - q: "How do I remove a course from Viva Learning through the API?"
    a: "Send a DELETE request to the content item's path followed by /$ref, using its ID or externalId. It needs the application permission LearningContent.ReadWrite.All and returns 204 No Content. To hide a course without deleting it, set isActive to false, because inactive content doesn't show in the UI."
  - q: "Does the API upload videos or SCORM packages?"
    a: "The learningContent resource has no property for a file. It holds metadata such as title, description, duration and tags, plus a contentWebUrl that points to the course. Host the course in your LMS or another platform and send only the link and its details."
  - q: "Do I need the API if my LMS is already supported?"
    a: "Usually not. Microsoft documents built-in connectors for Cornerstone OnDemand, Saba, SAP SuccessFactors and Workday, and for content providers such as Coursera, Udemy, Pluralsight, Skillsoft and Go1. They need a Viva Learning or Viva Suite license. The API makes sense for a platform without a connector or for a homegrown catalog."
---

The [Viva Learning](https://www.m365.fm/entity/viva-learning/) API adds external courses in two steps: register your platform as a learning provider in Microsoft Graph, then send each course as learning content with a PATCH request. The first step needs a signed-in user with a Viva Learning or Viva Suite license and a supported role such as Knowledge Administrator. The second runs without a user, using the application permission `LearningContent.ReadWrite.All`.

## What is the Viva Learning API?

The Viva Learning API, officially the employee learning API, is the part of Microsoft Graph that makes content from a learning management system (LMS) or other provider visible in Viva Learning. Its core resources are available in Graph v1.0.

| Resource | What it holds |
|---|---|
| `learningProvider` | Your platform: display name, logos, sign-in URL |
| `learningContent` | Course metadata: title, link, language, tags |
| `learningCourseActivity` | A learner's assignment or self-started course, with status |

Synced content appears under **Browse courses** > **Providers**. Course activities appear on the **My Learning** tab.

My recommendation: check for a built-in connector first. Microsoft has them for four LMS platforms and for content providers such as Coursera, Udemy and Pluralsight. Use the API only for platforms without one. For the difference between free and paid features, see [Viva Learning free vs premium](https://www.m365.fm/community/u/mirko-p/blog/microsoft-viva-learning-explained-free-vs-premium/).

## Which permissions do you need for the Viva Learning API?

You need both permission types, because provider registration is delegated-only and content upload is application-only. One token can't do the whole job.

| Task | Delegated | Application |
|---|---|---|
| Create a provider | `LearningProvider.ReadWrite` | Not supported |
| Create, update or delete content | Not supported | `LearningContent.ReadWrite.All` |
| List content | `LearningContent.Read.All` | `LearningContent.Read.All` |
| Create or update course activities | Not supported | `LearningAssignedCourse.ReadWrite.All` (least privileged) or `LearningSelfInitiatedCourse.ReadWrite.All` (higher privileged) |

The person who creates the provider also needs a Viva Learning or Viva Suite license and a supported Microsoft Entra role. Knowledge Administrator is the least privileged one.

The video says some Viva endpoints need a token for a separate `viva.microsoft.com` address. The employee learning API doesn't. It is documented under `graph.microsoft.com`. If the two permission types are new to you, read [delegated vs application permissions](https://www.m365.fm/community/u/mirko-p/blog/delegated-vs-application-permissions-microsoft-graph/).

## How do you register a learning provider?

Send one POST request as a signed-in user with the license and role above, and save the returned `id`. You need it for every later call.

The display name and four logo URLs are required: square and long, each for light and dark theme. The images must be publicly accessible, because Viva Learning copies them to its own storage.

I derived this PowerShell example from Microsoft's reference and haven't run it:

```powershell
Connect-MgGraph -Scopes "LearningProvider.ReadWrite"

$provider = @{
  displayName                   = "Contoso Academy"
  squareLogoWebUrlForLightTheme = "https://contoso.com/sq-light.png"
  squareLogoWebUrlForDarkTheme  = "https://contoso.com/sq-dark.png"
  longLogoWebUrlForLightTheme   = "https://contoso.com/long-light.png"
  longLogoWebUrlForDarkTheme    = "https://contoso.com/long-dark.png"
  isCourseActivitySyncEnabled   = $false
} | ConvertTo-Json

Invoke-MgGraphRequest -Method POST -Body $provider `
  -ContentType "application/json" `
  -Uri "https://graph.microsoft.com/v1.0/employeeExperience/learningProviders"
```

Set `isCourseActivitySyncEnabled` to `true` only if you plan to send assignments or progress.

## How do you push external content to Viva Learning?

Send a PATCH request per course, addressed by your own `externalId`. If the item doesn't exist, Graph creates it. If it does, Graph updates it. This is an upsert, so the same script handles the first load and later changes.

Use PATCH, not POST as the video says. Connect app-only first, ideally [with a certificate](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/). This example is also untested:

```powershell
$providerId = "<provider id>"
$externalId = "SEC-101"

$course = @{
  title         = "Security basics"
  contentWebUrl = "https://academy.contoso.com/sec-101"
  languageTag   = "en-us"
  description   = "Phishing, passwords and reporting."
  duration      = "PT20M"
  format        = "Course"
} | ConvertTo-Json

$uri = "https://graph.microsoft.com/v1.0/employeeExperience/" +
  "learningProviders/$providerId/learningContents(externalId='$externalId')"

Invoke-MgGraphRequest -Method PATCH -Uri $uri -Body $course `
  -ContentType "application/json"
```

Four properties are required: `title`, `contentWebUrl`, `languageTag` and `externalId`, which this request carries in the URL. Tags, contributors and thumbnails are optional, although the video says missing tags or author details hide a course.

Then check that the course arrived. This call needs `LearningContent.Read.All`, which the upload permission already covers for an app:

```powershell
$list = "https://graph.microsoft.com/v1.0/employeeExperience/" +
  "learningProviders/$providerId/learningContents"

(Invoke-MgGraphRequest -Method GET -Uri $list -OutputType PSObject).value |
  Select-Object id, externalId, title, isActive, isSearchable
```

If the response includes `@odata.nextLink`, follow it to get the remaining courses.

My rule of thumb: use the course ID from your LMS as `externalId` and never the title. Titles change, and a changed key creates a second item.

## How do you sync assignments and course progress?

Send a POST request to `/employeeExperience/learningProviders/{registrationId}/learningCourseActivities` for each learner and course. The `registrationId` is the provider `id` you saved. The provider must have `isCourseActivitySyncEnabled` set to `true`.

There are two types: `learningAssignment` for assigned courses and `learningSelfInitiatedCourse` for courses a learner started. Set the type in `@odata.type`. Each record links a `learnerUserId` to a `learningContentId`, the `id` from the content list, and has the status `notStarted`, `inProgress` or `completed`. Assignments also need an `assignmentType`: `required` or `recommended`.

## Why does Viva Learning content not show up?

Start with the item itself: list the provider's content and check whether your course is there and active. A `202 Accepted` response means the request was accepted, so I wouldn't treat it as proof that learners can see the course.

| Symptom | Check |
|---|---|
| Authorization error on provider creation | App-only token used, or the user lacks the role or license |
| Authorization error on content upload | Delegated token used, or admin consent missing |
| Item exists but is hidden | `isActive` is `false` |
| Item can't be found by search | `isSearchable` is `false` |
| 400 "provider isn't enabled" on activities | Provider status and `registrationId` |
| 403 on activities | Learner lacks a premium license, or the content belongs to another provider |
| 429 | Wait for the time given, then retry |

For built-in sources, Microsoft says 24 to 48 hours can pass before users see content. I found no such figure for the API. In one [Microsoft Q&A thread](https://learn.microsoft.com/en-us/answers/questions/927845/how-to-add-providers-in-viva-learning-after-regist) from July 2022, when the API was in beta, a provider showed up about two weeks after registration, once the user refreshed Teams. That is a single case, not a rule, but refresh Teams before you debug.

For bulk loads, send items one after another, log each `externalId` with its status code and retry only the failures.

## Does the video's Viva Topics advice still apply?

No. The video treats Viva Topics as a live product, but Microsoft retired it on February 22, 2025. Microsoft now recommends publishing knowledge in SharePoint, where Microsoft Search and Microsoft Copilot can use it. For Viva Learning itself, I found no retirement notice on Microsoft Learn as of December 2026.

## Sources

- [Employee learning API overview](https://learn.microsoft.com/en-us/graph/api/resources/viva-learning-api-overview?view=graph-rest-1.0)
- [Create learningProvider](https://learn.microsoft.com/en-us/graph/api/employeeexperience-post-learningproviders?view=graph-rest-1.0)
- [Update learningContent](https://learn.microsoft.com/en-us/graph/api/learningcontent-update?view=graph-rest-1.0)
- [List learningContents](https://learn.microsoft.com/en-us/graph/api/learningprovider-list-learningcontents?view=graph-rest-1.0)
- [Delete learningContent](https://learn.microsoft.com/en-us/graph/api/learningprovider-delete-learningcontents?view=graph-rest-1.0)
- [Create learningCourseActivity](https://learn.microsoft.com/en-us/graph/api/employeeexperienceuser-post-learningcourseactivities?view=graph-rest-1.0)
- [Add learning management systems for Viva Learning](https://learn.microsoft.com/en-us/viva/learning/configure-lms)
- [Add other content providers for Viva Learning](https://learn.microsoft.com/en-us/viva/learning/configure-other-content-sources)
- [Viva Learning overview](https://learn.microsoft.com/en-us/viva/learning/overview-viva-learning)
- [Viva Topics retirement](https://learn.microsoft.com/en-us/viva/topics)
- [Microsoft Q&A: adding a registered provider in Viva Learning](https://learn.microsoft.com/en-us/answers/questions/927845/how-to-add-providers-in-viva-learning-after-regist)
