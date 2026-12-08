---
title: "Dynamics 365 Knowledge Management: Lifecycle, Search, Rules"
summary: "Dynamics 365 knowledge management is the Customer Service knowledge base: articles are authored, reviewed, approved and published, then found from cases."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-knowledge-management, dynamics-365-customer-service, knowledge-article, dynamics-365-case-management, power-pages]
video: UFHrMOCeTw0
video_title: "Dynamics 365 Knowledge Management   Simply Explained"
video_date: 2026-11-01
keypoints:
  - "Knowledge management in Dynamics 365 Customer Service lets teams author, categorize, deliver, analyze and share information through a knowledge base."
  - "A knowledge article moves through seven states: Draft, Approved, Scheduled, Published, Expired, Archived and Discarded."
  - "Approving an article requires the Approve permission; a rejected article goes back to its primary author with a reason."
  - "Only one version of an article can be published at a time. Major versions cover new functionality, minor versions cover UI changes."
  - "Expired articles no longer appear in searches, so an expiration date is the built-in way to stop outdated answers."
  - "Knowledge search analytics shows the rate of no-result searches and the top 20 search terms with no results, which point to missing articles."
faq:
  - q: "Who can approve a knowledge article in Dynamics 365?"
    a: "Anyone with the Approve permission on the knowledge article record type. By default, Microsoft includes it in the knowledge manager, customer service manager, customer service representative and system administrator roles. If only experts should approve, remove the permission from the representative role."
  - q: "Can a published knowledge article be edited?"
    a: "When an article is in the Published or Scheduled state, only users with the Publish privilege can update it. For real content changes, create a new major or minor version instead, because only one version of an article can be published at a time."
  - q: "Can Copilot write knowledge articles from resolved cases?"
    a: "Yes, as a preview feature. When a representative resolves a case and selects the option to propose a knowledge article, Copilot generates a draft with sections for title, issue, cause and resolution. The draft is saved as a proposal, so it still goes through your normal review."
  - q: "Do customers see the same articles as representatives?"
    a: "Not necessarily. Customers can search articles that are published to the portal. Copilot agent integrations search external published articles by default, meaning articles with the Internal field set to No. Keep staff-only steps in internal articles."
  - q: "What happens to the rating shown on a knowledge article?"
    a: "The number beside the thumbs up icon is an average of normalized feedback ratings, not a count of likes. Microsoft notes that rating and view count rollups aren't updated instantly, so recent feedback may take time to appear."
---

Dynamics 365 knowledge management is the knowledge base built into Dynamics 365 Customer Service. Authors write articles, experts review and approve them, and approved articles are published to representatives and, if you choose, to customers on a self-service portal. Representatives then search or get suggestions for articles directly from the case they are working on.

The point is consistency. A customer should get the same answer about refunds whether they call, chat or read the help site. This guide explains what the feature includes, how an article moves through its lifecycle, and the rules that keep a knowledge base from turning into another pile of outdated documents.

## What is Dynamics 365 knowledge management?

Dynamics 365 knowledge management is a feature of [Dynamics 365 Customer Service](https://www.m365.fm/entity/dynamics-365-customer-service/) for authoring, categorizing, delivering, analyzing and sharing support answers. Each answer is a knowledge article stored in [Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

A knowledge article is a focused piece of guidance for one problem, such as "Explain a duplicate subscription charge". Based on Microsoft's documentation, the capabilities break down like this:

| Area | What it gives you | Main audience |
|---|---|---|
| Authoring | Article editor, keywords, templates for Copilot drafts | Knowledge authors |
| Lifecycle | Review, major and minor versions, translations, scheduled publishing, expiration | Authors and knowledge managers |
| Categories | Categories for organizing articles | Administrators |
| Search | Knowledge search pane, suggest-as-you-type, smart assist suggestions | Representatives |
| Self-service | Knowledge base search on portals | Customers |
| Analytics | Article insights and search term insights | Supervisors, knowledge managers |
| Feedback | Thumbs up or down ratings with comments | Representatives |

The documentation applies to Dynamics 365 Customer Service and Dynamics 365 Contact Center (standalone).

## How does a knowledge article move from draft to published?

An article starts as a draft, goes through review, is approved, and is then published now or on a schedule. The business process flow shows the stages New Process, Author, Review and Publish, and you can customize those stages.

Behind the flow, every article has one of seven states:

| State | When it applies |
|---|---|
| Draft | After the article is created |
| Approved | After a reviewer approves it |
| Scheduled | After publishing is scheduled for a future date |
| Published | After it is published |
| Expired | After the expiration date set during publishing |
| Archived | After it is archived |
| Discarded | After it is discarded |

### How does the review step work?

The author sets the status reason to **Needs Review**. A reviewer then selects **Approve** or **Reject** in the Review stage. A rejection requires a reason, and the article goes back to its primary author. To approve, a user needs the **Approve** permission on the knowledge article record type.

My recommendation: separate writing from approving. The person who writes the refund steps knows the customer problem, but the finance owner knows the policy. By default the Approve permission is also in the customer service representative role, so tighten that if you want a real second check.

### What should you set when you publish?

Publishing requires the **Publish** and **Update** permissions. In the publish dialog you choose to publish now or set **Publish On** for a future date. You can also set an **Expiration Date** and the **Expiration Status** the article moves to afterward. Expired articles are no longer available in searches.

My rule of thumb: give every article that depends on a policy, price rule or screen an expiration date. It forces a review instead of hoping someone remembers.

## How do you update an article without breaking it?

Create a new version. Microsoft describes a major version as a change for new functionality and a minor version as a user interface change with no change in functionality. Select **Create Major Version** or **Create Minor Version**, edit the copy, and publish it.

Only one version of an article can be published at a time, so representatives never see two competing answers. Deleting a version can't be undone. Translations work the same way: each translation is its own article linked to the original, and the publish dialog can publish approved translations together with the article.

## How do representatives find knowledge articles during a case?

In the Copilot Service workspace, a representative opens a case and selects the **Knowledge search** icon in the app side pane. The case title is used as the default search term, and a search shows up to 10 results.

Three features speed this up:

- **Suggest-as-you-type** matches article titles and shows up to six suggestions, so titles written in customer language matter.
- **Smart assist** suggests articles in real time based on the ongoing conversation.
- **Link** connects the article to the case, and **Email Content** or **Send URL** shares it with the customer. Microsoft notes the sharing actions work only on published or expired articles.

Suggestions are a shortcut, not a decision. A suggested article can match a word in the customer's message and still miss the actual problem, so the representative should read the steps before following them. For how cases, queues and SLAs fit around this, see the [case management entity page](https://www.m365.fm/entity/dynamics-365-case-management/).

## Can customers use the same knowledge base for self-service?

Yes. Customers can search articles published to a portal by selecting **Knowledge Base**, and faceted search lets them filter by record type, modified date, rating and products. The Copilot agent integration searches external published articles by default, meaning articles whose **Internal** field is set to No.

Write two separate articles when the audiences differ. Staff need internal checks such as identity verification. Customers need safe steps they can take on their own.

## How do you find missing or outdated knowledge articles?

Knowledge analytics answers this. Article insights show views, visitors, linked cases, shares and the top 20 most viewed articles. Search term insights show the rate of no-result searches, the top 20 search terms with no results and terms with an engagement rate below 40 percent. These insights cover internal searches only, not customer behavior on the portal.

Ratings close the loop. Representatives select thumbs up or thumbs down, and a thumbs down opens a comments box. Knowledge managers can see all feedback, while representatives see only their own by default.

My recommendation: review the no-result search terms every two weeks. Each recurring term is either a missing article or a title that uses internal words instead of customer words.

## Dynamics 365 knowledge management best practices

- One problem per article, with the short answer first and steps in the order people follow them.
- Titles in customer language, because suggest-as-you-type matches titles.
- Keywords for synonyms, so "money back" and "refund" find the same article.
- One owner per article. Microsoft notes the article author must be a single user, not a team, for the article to be searchable and load properly.
- An expiration date on anything that can change.
- Copilot drafts from resolved cases (preview) only as proposals that still go through review.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/overview-knowledge-management
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/customer-service-hub-user-guide-knowledge-article
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/review-ka
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/publish-ka
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/ka-versions
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/work-knowledge-articles
- https://learn.microsoft.com/en-us/dynamics365/customer-service/csw-search-knowledge-articles
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/search-knowledge-articles-csh
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/knowledge-base-search-methods
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/integrate-km-with-pva
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/knowledge-search-analytics-cs
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/submit-feedback
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/use-copilot-knowledge-from-cases
