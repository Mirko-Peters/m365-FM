---
title: "Dynamics 365 Implementation Best Practices: Beyond Go-Live"
summary: "Dynamics 365 implementation best practices: set one measurable goal, map the process first, release in small phases and name one owner for the backlog."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [dynamics-365, business-process-flow, dynamics-365-queue, power-platform-alm, power-platform-solution]
video: IfxpqIOQlKk
video_title: "Stop Using Dynamics 365 as a Filing Cabinet: Build a Growth Engine"
video_date: 2026-12-26
keypoints:
  - "Success by Design is Microsoft's framework for Dynamics 365 projects, with five phases: Discover, Initiate, Implement, Prepare and Operate."
  - "Microsoft's implementation guide says big bang releases aren't ideal for cloud implementations, because the service itself updates every few weeks or months."
  - "A business process flow allows up to 30 stages and 30 steps per stage, but a short flow with a few required steps is easier to follow."
  - "Microsoft recommends unmanaged solutions in the development environment and managed solutions in every other environment."
  - "Microsoft's go-live checklist calls for several test migrations before cutover, and for acceptance tests with migrated data and the correct security roles."
  - "Deleting a Dataverse column also deletes its data, so remove unused fields from the form first and delete them later."
faq:
  - q: "Is Success by Design only for large Dynamics 365 projects?"
    a: "Microsoft describes its implementation guide as relevant for medium-sized and larger organizations. A smaller team can still borrow the core ideas: a review of the solution design before the build, and a readiness review before go-live."
  - q: "Should a Dynamics 365 project use agile or waterfall?"
    a: "Microsoft doesn't prescribe one. Its guide warns that agile projects often redesign from sprint to sprint when nobody analyzed the end-to-end process first, and that waterfall projects show users a working system too late. A short design phase followed by small releases addresses both risks."
  - q: "What are the phases of a Dynamics 365 implementation?"
    a: "Success by Design, Microsoft's implementation framework, uses five phases: Discover, Initiate, Implement, Prepare and Operate. Two reviews are mandatory: the Solution Blueprint Review and the Go-live Readiness Review."
  - q: "Can a new Dynamics 365 system replace the old one in phases?"
    a: "Yes, but plan for the overlap. Microsoft lists staggered data migration, temporary interfaces between the old and new systems, and change fatigue as drawbacks of a phased rollout. If you run both systems in parallel, set a clear exit plan, for example closing all existing cases in the old system."
---

Dynamics 365 implementation best practices come down to six habits: agree on one measurable business goal, design the process before the screens, collect only data that drives a decision, rehearse migration and cutover, release in small phases, and give one person the backlog.

## Which Dynamics 365 implementation best practices matter most?

Those that tie the project to a business result. **Success by Design** is Microsoft's framework for Dynamics 365 projects. It has five phases: Discover, Initiate, Implement, Prepare and Operate. Two reviews are mandatory: the Solution Blueprint Review and the Go-live Readiness Review.

| Practice | What goes wrong without it | First step (my recommendation) |
|---|---|---|
| One measurable goal | The team delivers features nobody asked for | Write one target with a baseline and a date |
| Process before screens | The old system is rebuilt field by field | Map one process from start to finish |
| Only useful data | Long forms, guessed values | List which decision each field supports |
| Rehearsed go-live | Data and access problems surface on launch day | Schedule a test migration |
| Phased releases | One failure hits every user | Release one process to one team |
| Clear ownership | Decisions wait for a committee | Name one product owner |

## Why do Dynamics 365 implementations fail after go-live?

Often because teams measure delivery instead of results. I call this a false finish: a launch or training session that looks like success while people still work in email and spreadsheets.

Microsoft's guide reports a similar finding from post go-live reviews: the original aims faded behind day-to-day challenges. It also warns that without a change management strategy, the solution "might become just a data entry tool."

My test for a false finish has three questions:

1. Can a user see what to do next without asking a colleague?
2. Does every open record have an owner?
3. Has the number you wanted to improve actually moved?

## How do you align Dynamics 365 with real business goals?

Turn the goal into a metric, then decide what the system must show or enforce to move it. One of Microsoft's examples is "Reduce sales cycle from X days to Y days over Z period."

Avoid goals such as "the new system should work at least as well as the old system." Microsoft warns that they push teams to recreate the old system through customizations.

My recommendation is one goal per release, translated like this:

- **Faster lead follow-up:** require a next action and a due date, and give sellers a view of leads that have neither.
- **Faster case handling:** show cases in a [queue](https://www.m365.fm/entity/dynamics-365-queue/) that nobody is working on, oldest first.
- **On-time renewals:** list the contracts that end in the next 60 days and have no logged contact.

For the sales side, see [how opportunity management works in Dynamics 365](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-opportunity-management-explained/).

## What should you design first: process, data or people?

Start with the process, then the data, then the people side.

### Standard or custom: when should you customize?

Customize only where a gap justifies it. Microsoft recommends a fit-to-standard analysis for every project: compare your processes with the standard ones in Dynamics 365 and configure first. A fit-gap analysis then decides which remaining gaps deserve customizations or extensions.

### Process: how many stages should a business process flow have?

As few as the work needs. A [business process flow](https://www.m365.fm/entity/business-process-flow/) guides users through stages and steps at the top of a form. Microsoft allows up to 30 stages per process, 30 steps per stage and 10 active processes per table.

My rule of thumb is three to five stages, each with one or two required steps. Name the exit condition as an action, such as "next action chosen."

Test required steps: empty required columns can block saving the form as well as moving to the next stage.

### Data: which fields should you remove?

Remove fields that support no decision, automation or legal duty, starting with the form. Deleting a Dataverse column deletes its data, and the only way back is a database restore.

For fields that matter only sometimes, use a business rule to show, hide or require them. Those actions apply only to form-scope rules, so they don't protect data that arrives through imports or integrations. Compare the options in [Dataverse data validation](https://www.m365.fm/community/u/mirko-p/blog/dataverse-data-validation-business-rules-keys-plug-ins/).

### People: how do you get users to adopt Dynamics 365?

Discuss and decide work in the system. Microsoft names four parts of a change management strategy: ongoing executive sponsorship, integration with project management, employee engagement, and frequent, open communication.

My recommendation: managers run pipeline and case reviews on live records, without slides.

## How do you prepare data, security and users for go-live?

Rehearse the switch. Microsoft's guidance covers four areas:

- **Data migration:** move only relevant, useful data, and test the migration several times before cutover.
- **Security roles:** give users the correct roles. Don't use one general role or make everyone a system administrator.
- **User acceptance testing (UAT):** test normal and edge cases with migrated data, and get business sign-off.
- **Cutover:** practice the switch in a test environment, prepare a rollback plan, and name who makes the go/no-go decision.

## How do you roll out Dynamics 365 in small phases?

Release one process to one team at a time. Microsoft says big bang releases aren't ideal in the cloud, because the service itself updates every few weeks or months.

Build each change in an unmanaged solution in development, then deploy it to test and production as a managed solution.

My recommendation is a monthly rhythm:

1. **Week 1:** review stuck records with users and pick one or two causes.
2. **Week 2:** build the change in development.
3. **Week 3:** test it against written acceptance criteria.
4. **Week 4:** record the starting value of your metric, release the change, and publish a short note.

Check the metric two weeks later. An [Azure DevOps pipeline for Power Platform](https://www.m365.fm/community/u/mirko-p/blog/azure-devops-pipeline-power-platform-solutions/) removes the manual export and import.

## Who should own decisions in a Dynamics 365 implementation?

One product owner should own the backlog, and a business sponsor should own the goal. A RACI matrix (Responsible, Accountable, Consulted, Informed) records who decides. This is my suggested split:

| Activity | Product owner | Business sponsor | Technical lead | Key users |
|---|---|---|---|---|
| Set the business goal | R | A | C | C |
| Rank the backlog | A/R | C | C | C |
| Build and deploy | C | I | A/R | I |
| Accept the change | A/R | I | C | C |

Each backlog item needs a problem, a metric, acceptance criteria, an effort estimate and a priority. For example: "Qualified leads stall. Metric: days to first contact. Accepted when the stage can't be completed without a next action."

## Sources

- [Introduction to Success by Design](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/success-by-design)
- [Dynamics 365 implementation guide: introduction](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/introduction)
- [Implementation strategy](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/implementation-strategy)
- [Project goals](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/project-governance-project-goals)
- [Project approach](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/project-governance-project-approach)
- [Fit-to-standard and fit-gap analysis](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution-fit-to-standard-fit-gap-analysis)
- [Configuration and migration data](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration)
- [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist)
- [Cutover process](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy)
- [Define a strategy for deployment and release](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/implementation-strategy-define-strategy-deployment-release)
- [Define a strategy for adoption and change management](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/implementation-strategy-define-strategy-adoption-change-management)
- [Business process flows overview](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview)
- [Create a business process flow](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow)
- [Create a business rule in Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule)
- [Delete columns in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/delete-fields)
- [Queue tables in Dataverse](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/queue-entities)
- [Solution concepts: managed and unmanaged](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
