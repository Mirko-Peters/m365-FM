---
title: "What Is Microsoft Forms? Features, Limits and How to Use It"
summary: "What Microsoft Forms is, what you can build with it (surveys, quizzes, polls), how sharing and Excel responses work, and the official limits for forms, questions, responses and characters, per Microsoft Support."
status: approved
publish: true
author: mirko-p
date: 2026-12-02
render: v2
topics: [microsoft-forms, excel, power-automate, teams]
video: 2IgsQFh7hJU
video_title: "What is Microsoft Forms? Simply Explained"
video_date: 2026-10-26
keypoints:
  - "Microsoft Forms is the survey, quiz and poll builder that comes with Microsoft 365 work, school and personal accounts."
  - "A user can create up to 400 forms and 400 polls. Forms in the recycle bin still count toward that limit."
  - "A form holds up to 200 questions and can collect up to 5,000,000 responses."
  - "Above 50,000 responses, Forms no longer shows summary charts or individual responses, but you can still export to Excel."
  - "Sharing to specific people allows up to 100 names or groups, of which at most 20 can be groups."
faq:
  - q: "What is Microsoft Forms used for?"
    a: "Microsoft Forms is used to create surveys, quizzes and polls, share them with a link, QR code or email, and see the responses as charts or in Excel. Typical uses are feedback forms, event registrations, internal polls and graded quizzes."
  - q: "Is Microsoft Forms free?"
    a: "Forms is included in Microsoft 365 business, enterprise and education plans and is also available with a personal Microsoft account. Personal accounts have much lower response limits: Microsoft Support lists 200 responses for free accounts and 1,000 for paid personal subscriptions."
  - q: "How many responses can a Microsoft Form collect?"
    a: "Microsoft Support lists up to 5,000,000 responses per form for work and school accounts (50,000 in GCC High and DoD). Above 50,000 responses, summary charts, the individual response view, printing and manual grading are no longer available, but the Excel export still works."
  - q: "How many questions can a Microsoft Form have?"
    a: "Up to 200 questions per form. Each statement in a Likert question counts as one question toward that limit."
  - q: "Can only people in my organization answer a form?"
    a: "Yes. When you share a form you choose who can respond, for example anyone with the link, only people in your organization or specific people. Microsoft Support says the specific-people option accepts up to 100 names or groups, with a maximum of 20 groups."
---

Microsoft Forms is the survey and quiz builder that is already part of Microsoft 365. You build a form in the browser, share it with a link, a QR code or an email, and every answer lands in one place where you can read it as charts or open it in Excel. No extra license, no add-in and no IT ticket is needed for most everyday uses.

This guide explains what Forms is, what you can build with it, how sharing and responses work, and the official limits that matter once a form becomes popular. The limits come from Microsoft's support page and are listed in the sources at the end.

## What Microsoft Forms is

Forms is a web app at forms.office.com with three main object types:

- **Forms** for surveys, feedback, registrations and any kind of data collection.
- **Quizzes**, which are forms with points and correct answers, so Forms can grade them.
- **Polls**, the quick one-question votes you mostly see inside Teams meetings and chats.

You sign in with your work or school account, or with a personal Microsoft account. The app is the same, but the limits differ (see below).

## What you can build

A form is a list of questions. Common question types are choice, text, rating, date, ranking, Likert and Net Promoter Score, plus sections to group questions. Two features turn a simple form into something useful:

- **Branching** sends respondents to different questions depending on their answer. A "No" can skip a whole section.
- **Quiz settings** let you mark correct answers, assign points and show results to respondents after they submit.

Themes and a logo or background image make the form look like your organization. Templates are a quick start when you need a standard feedback or registration form.

## Sharing a form

When you select **Collect responses**, you decide who can respond. The typical choices are:

- **Anyone can respond**, useful for customers or event guests outside your tenant.
- **Only people in my organization can respond**, which requires sign-in and lets you record names.
- **Specific people in my organization can respond**, for a defined audience.

Microsoft Support limits the specific-people list to 100 names or groups, of which at most 20 can be groups, with up to 1,000 people per group. For larger audiences, use the organization-wide option or a bigger group.

If you need several people to edit the form or see the results, share it for collaboration or create it as a group form, so it belongs to a Microsoft 365 group instead of one person.

## Where the responses go

The **Responses** tab shows a summary with a chart per question and lets you step through individual responses. **Open results in Excel** gives you every answer as a row, which is where most real analysis happens.

For automation, Power Automate has a Forms trigger that runs when a new response is submitted. A common pattern is: new response, get the response details, then write a row to a SharePoint list, post a Teams message or start an approval. If you want Forms inside Teams, see [How to Create and Use Microsoft Forms in Teams](https://www.m365.fm/community/u/mirko-p/blog/use-microsoft-forms-in-teams-polls-surveys-quizzes/).

## Microsoft Forms limits

These are the limits Microsoft Support publishes for work and school accounts. Check the source page before you plan a large survey, because limits can change.

| Item | Limit |
|---|---|
| Forms per user | 400 (forms in the recycle bin count) |
| Polls per user | 400 |
| Group forms | another 400 per group |
| Questions per form | 200 (each Likert statement counts as one) |
| Responses per form | up to 5,000,000 (50,000 in GCC High and DoD) |
| Personal accounts | 200 responses (free), 1,000 (paid) |
| Form title | 90 characters |
| Form description | 1,700 characters |
| Question text | 4,000 characters |
| Poll question | 90 characters |
| Answer text | 4,000 characters |
| Multiple-choice option | 1,000 characters |
| Thank-you message | 4,000 characters |
| Total per response | 200,000 characters |

### What changes above 50,000 responses

A form can keep collecting answers beyond 50,000, but Forms switches off several views: summary charts, the individual response view, printing, the summary link and manual grading. The Excel export still works. Microsoft also notes that the "one response per person" setting is only enforced within the first 50,000 responses. For very large surveys, plan the analysis in Excel from the start.

## Practical tips

This section is our suggestion, not Microsoft guidance.

- **Empty the recycle bin.** People who run many forms hit the 400 limit sooner than expected because deleted forms still count.
- **Use group forms for team surveys.** When the owner leaves the company, a personal form is hard to hand over. A group form stays with the team.
- **Test branching with a colleague.** Branching mistakes are the most common reason for missing answers.
- **Decide on anonymity before you share.** Changing from anonymous to named responses later confuses respondents and the results.

## Watch the video

The video at the top walks through Forms, templates, branching, the Excel connection and the built-in limits in about 13 minutes.

## Related

- [Microsoft Forms](https://www.m365.fm/entity/microsoft-forms/)
- [Power Automate](https://www.m365.fm/entity/power-automate/)

## Sources

- [Form, question, response, and character limits in Microsoft Forms (Microsoft Support)](https://support.microsoft.com/en-us/forms/form-question-response-and-character-limits-in-microsoft-forms)
