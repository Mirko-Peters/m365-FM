---
title: "Power BI Implementation Plan: 7 Steps From Goal to Support"
summary: "A Power BI implementation plan starts with a business objective, then sets scope, data owners, a proof of concept, user testing, release and support."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [power-bi, power-bi-service, semantic-model, data-quality, fabric-deployment-pipelines]
video: g5AtQYFya-I
video_title: "Why 70% of Power BI Projects Fail (and How to Fix It)"
video_date: 2026-12-28
keypoints:
  - "This Power BI implementation plan has seven steps: objective, key results, requirements, deployment preparation, proof of concept, build and validation, then deployment and support."
  - "Microsoft splits Power BI planning into three levels: strategic (every 12-18 months), tactical (every 1-3 months) and solution planning for each project."
  - "A Power BI proof of concept tests design assumptions. Microsoft stresses that it is a first iteration and not a production solution."
  - "Data quality issues should be fixed during developer validation, before user acceptance testing starts, because they quickly erode trust."
  - "Row-level security in Power BI restricts only users with Viewer permissions in a workspace, not admins, members or contributors."
  - "I found no study behind a 70 percent failure rate for Power BI. Press reports from 2007 (wasted budgets) and 2011 (failed projects) cite Gartner on business intelligence in general."
faq:
  - q: "How long does a Power BI implementation take?"
    a: "Microsoft's planning guidance gives no standard duration for a single solution. It gives planning rhythms instead: objectives for the next 12 to 18 months and key results for the next one to three months. My recommendation: choose a first release small enough to fit into one of those shorter periods."
  - q: "Who should be on a Power BI project team?"
    a: "Microsoft describes a project team of content owners and creators that designs, develops and deploys one or more solutions from the backlog. My minimum is a business owner who decides on scope, someone who builds the model, a report author and the person who will support the result. One person can fill several roles in a small company."
  - q: "Do you need Microsoft Fabric for a Power BI implementation?"
    a: "Not automatically. Microsoft lists license options such as Fabric capacity or Premium Per User among the tools to settle in the technical design. Decide after you know the audience, data volume and refresh needs, not before."
  - q: "What do you do with Power BI reports that already exist?"
    a: "Include them in the assessment of your current state before you plan new ones. Check who owns each report, which decision it supports and whether anyone opens it. The usage metrics report covers the last 30 days, so ask the owner before you remove something that is used only quarterly or yearly."
---

A Power BI implementation plan should start with a business objective, not with a dashboard. Turn that objective into measurable results, limit the first release, name an owner for every data source, test the design with a proof of concept, validate it with users, and settle support before you go live.

## What are the steps in a Power BI implementation plan?

The seven steps below condense Microsoft's strategic, tactical and solution planning. The numbering and the exit tests are my own.

| Step | Planning level | What you decide | Move on when |
|---|---|---|---|
| 1. Set the objective | Strategic | Which business goal Power BI supports in the next 12-18 months | An executive sponsor owns it |
| 2. Choose key results | Tactical | What should change in the next 1-3 months | Each result has a number, a date and an owner |
| 3. Gather requirements | Solution | Problem, metrics, scope of release one | Stakeholders agree on the design |
| 4. Prepare deployment | Solution | Security, workspaces, tools, support | Access and support owners are named |
| 5. Run a proof of concept | Solution | Whether the design assumptions hold | You can say pass or fail |
| 6. Build and validate | Solution | What is right, wrong or missing | Users have accepted it |
| 7. Deploy and support | Solution | Release, handover, next improvements | A named owner has taken over |

For example, if the objective is fewer late shipments, the first release is one semantic model and one report that show where delays start.

### What should the proof of concept prove?

A proof of concept (POC) is an initial design with limited scope that checks your riskiest assumptions. Write down beforehand what would count as failure. Microsoft warns that a small data set can't easily test performance or data quality, and that users must know the POC isn't a production solution.

## What should a Power BI implementation plan template include?

A Power BI implementation plan template needs six fields that fit on one page. The video describes an integrated blueprint that links scope, data quality and governance. The one-page layout is my recommendation, not a Microsoft template.

| Field | Example: late shipments |
|---|---|
| Objective and key result | Fewer late shipments; cut them by 10 percent this quarter |
| Scope of release one | One semantic model, one report; customer sentiment excluded |
| Metrics | Written definition of "late", data source, source owner |
| Access and audience | Who reads the report, and which rows they may see |
| Pass criteria | What counts as failure in the POC and in user testing |
| Support | Support owner, feedback channel, review date |

Tie each metric to a decision, a source, an owner and an access rule.

## How do you secure data quality and consistency?

Secure data quality by agreeing on definitions and source owners before modeling, then testing the numbers before users see them. Two "revenue" figures can differ simply because one includes refunds.

1. **Define** each metric in writing, including what it excludes.
2. **Assign** one authoritative source and one owner per subject.
3. **Reconcile** the model against a total the business already trusts.
4. **Validate twice.** First a content creator tests, ideally one who didn't build it. Then users test in user acceptance testing (UAT).

Microsoft is clear about the order: resolve data quality issues before UAT, because they quickly erode trust. For the tests themselves, see [Power BI data quality checks](https://www.m365.fm/community/u/mirko-p/blog/power-bi-data-quality-checks/).

Plan refresh monitoring too. By default, failure emails for scheduled refreshes go to the semantic model owner. Add a second contact, or a holiday can hide an outage.

## How do you avoid dashboard sprawl in Power BI?

Avoid dashboard sprawl by approving decisions instead of dashboards, and by building several reports on one shared semantic model. A [semantic model](https://www.m365.fm/entity/semantic-model/) holds the tables, relationships and measures that reports use.

Record one line per request before anyone builds:

- the decision it supports and who makes it
- the metric, with its written definition
- the data source and its owner
- the acceptance test
- the review date

If a request has no decision or no owner, it goes to the backlog. If it changes the agreed release, estimate the extra time first and let the business owner choose what to drop.

Microsoft's adoption roadmap describes a high ratio of semantic models to reports as a sign of low maturity. My rule of thumb: before creating a model, someone must explain why an existing one can't be extended. After release, check the usage metrics report, which covers the last 30 days, and question reports nobody opens.

## How much Power BI governance do you need at the start?

Make only the governance decisions that the first release needs, then extend them with each release. The video calls for governance from day one, even if it's minimal. Microsoft's advice is similar: "just enough" governance planning up front, with rollouts in stages, is the best choice for most organizations.

I would settle five questions before release one:

- **Ownership:** Who owns the data, the model and the report?
- **Access:** Who may see which rows? Row-level security restricts only Viewers, not workspace admins, members or contributors.
- **Release path:** How does a change reach production? [Fabric deployment pipelines](https://www.m365.fm/community/u/mirko-p/blog/use-fabric-deployment-pipelines-promote-dev-test-production/) are one option.
- **Distribution:** Do readers get a link or an app? Compare [sharing a report with publishing an app](https://www.m365.fm/community/u/mirko-p/blog/power-bi-share-report-vs-app/).
- **Licenses:** What do authors and readers need? The [license model comparison](https://www.m365.fm/community/u/mirko-p/blog/power-bi-pro-vs-premium-per-user-vs-fabric-capacity-licensing/) covers this.

## What happens after go-live?

After go-live, the plan becomes a review cycle. Microsoft recommends a monthly audit of the solution and a proper handover if the project team won't maintain it. Revisit key results every one to three months and objectives every 12 to 18 months. If the key result hasn't moved, find out why before you build the next report.

## Do 70 percent of Power BI projects really fail?

There is no solid evidence that they do. I found no study with a published method behind that figure for Power BI projects. The video "Why 70% of Power BI Projects Fail" credits unnamed "industry analysts" with an estimate that 60 to 70 percent of BI projects miss their objectives, so treat the title as a hook, not a statistic.

Similar numbers have circulated for years about business intelligence (BI) in general:

- **2007:** TDWI reported Gartner researchers' view that many organizations would squander at least 70 percent of their BI budgets. That is about wasted spending, not failed projects.
- **2011:** Computer Weekly reported that 70 to 80 percent of corporate BI projects fail, citing Gartner. The article doesn't describe the research method.
- **2017:** BARC published survey data from 2016 in which about a third of 2,586 respondents reported no significant problems. Having problems isn't the same as failing.

The reasons behind trouble are better documented. For implementations in the largest organizations, BARC lists software issues (22 percent), unclear requirements (18 percent) and lack of resources (15 percent). A plan can address the last two directly.

## Sources

- [BI strategy overview](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-bi-strategy-overview)
- [BI strategic planning](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-bi-strategy-bi-strategic-planning)
- [BI tactical planning](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-bi-strategy-bi-tactical-planning)
- [BI solution planning](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-bi-strategy-bi-solution-planning)
- [Fabric adoption roadmap: Content ownership and management](https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-content-ownership-and-management)
- [Fabric adoption roadmap: Governance](https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-governance)
- [Data refresh in Power BI](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
- [Usage metrics in Power BI](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-modern-usage-metrics)
- [Row-level security with Power BI](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [TDWI, 2007: Gartner on implementing BI](https://tdwi.org/articles/2007/03/28/gartner-says-organizations-flying-blind-when-it-comes-to-implementing-bi.aspx)
- [Computer Weekly, 2011: BI failure, says Gartner](https://www.computerweekly.com/news/1280094776/Poor-communication-to-blame-for-business-intelligence-failure-says-Gartner)
- [BARC, 2017: The most common business intelligence problems](https://barc.com/business-intelligence-problems/)
