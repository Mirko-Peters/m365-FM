---
title: "Dynamics 365 Opportunity Management: Lead to Won or Lost"
summary: "Dynamics 365 opportunity management tracks a possible deal from a qualified lead through Qualify, Develop, Propose and Close to a won or lost result."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-sales, sales-opportunity, sales-lead, sales-forecasting, forecast-category]
video: Qna23QVbIuw
video_title: "Dynamics 365 Opportunity Management   Simply Explained"
video_date: 2026-11-01
keypoints:
  - "An opportunity in Dynamics 365 Sales is a potential sale with a customer, estimated revenue, a potential close date and a probability."
  - "Qualifying a lead converts it to an opportunity and, depending on admin settings, creates or links the account and contact."
  - "The standard opportunity sales process has four stages: Qualify, Develop, Propose and Close."
  - "An opportunity and all its product line items must use the same currency, and so must quotes, orders and invoices created from it."
  - "Copy opportunity creates a new open record in the first stage; activities, notes, attachments, quotes, orders, invoices and timeline are not copied."
  - "Closing an opportunity as won or lost sets its forecast category to Won or Lost automatically."
faq:
  - q: "Can one lead create more than one opportunity?"
    a: "Yes, if your admin turned on multiple opportunity creation. In that case you can create up to five opportunities for each lead. With the Qualify lead side pane, the records are only created when you select Qualify."
  - q: "Why can't I close my opportunity as won?"
    a: "Check the Quotes tab first. Microsoft's steps say all quotes on the opportunity should be in a Closed state before you select Close as Won or Close as Lost. Missing buttons can also come from security roles, licensing or a custom app."
  - q: "Can I reopen a lost opportunity?"
    a: "Yes. Open the Closed Opportunities view, select the record and choose Reopen Opportunity on the command bar. Use this when the same buying conversation comes back. If the customer wants something different, create a new opportunity instead."
  - q: "Where do I find the reason a deal was lost?"
    a: "The details entered at closing are stored as an Opportunity Close activity. Open the closed opportunity, go to Related > Activities, switch to Closed Activity Associated View and open the Opportunity Close activity."
  - q: "What happens to the lead after qualification?"
    a: "The lead moves to the next stage of its business process, leaves My Open Leads and appears in Closed Leads with the status Qualified. If no opportunity is created during qualification, the business process flow does not move to the next stage."
---

Dynamics 365 opportunity management is how Dynamics 365 Sales tracks one possible deal from the first serious conversation to a final result. An opportunity holds the customer, estimated revenue, potential close date, probability, products and activities, moves through the stages Qualify, Develop, Propose and Close, and ends closed as won or lost.

The feature itself is simple. Most problems come from how teams use it: stale close dates, deals parked in Propose and lost deals nobody closes.

## What is an opportunity in Dynamics 365 Sales?

An opportunity is a potential sale with a specific customer, tracked in its own record. Microsoft describes it as the record you create "when your lead is almost ready to buy", so you can forecast revenue, set a potential close date and factor in a probability.

A lead is early interest. Microsoft defines it as "someone with an interest in what you are selling". Microsoft's guidance is to qualify the lead once you know it is interested in your solution and has the appropriate purchasing power. From then on, the deal is tracked as an opportunity.

| | Lead | Opportunity |
|---|---|---|
| Represents | Someone interested in what you sell | A specific possible deal |
| Main question | Is there real buying intent and purchasing power? | Will this deal close, when and for how much? |
| Key data | Contact details, source, purchase timeframe, estimated budget | Estimated revenue, close date, probability, products, stakeholders |
| Ends as | Qualified or disqualified | Won or lost |
| Feeds the forecast? | No | Yes |

One customer can have several opportunities: a license expansion and a support renewal are separate deals, each with its own record. The **Topic** field should say what the deal is. Microsoft's example, "125 CRM licenses for Contoso Inc.", shows product, quantity and customer in one line.

## How does a lead become an opportunity?

Qualifying a lead in Dynamics 365 Sales converts it to an opportunity. Microsoft describes it as validating that the lead is a genuine sales opportunity, associating an account and contact, and creating the opportunity record that tracks the deal. Which lead fields carry over is controlled by field mappings your admin can change.

What gets created depends on your admin settings. With automatic record creation, the system creates the account, contact and opportunity and opens the opportunity. Without it, the **Qualify lead** side pane lets you create a new account or contact, use an existing one or skip creation. Nothing is created until you select **Qualify**. If your admin turned on multiple opportunity creation, you can create up to five opportunities from one lead. If a similar account or contact exists, duplicate detection asks whether to reuse it.

After qualification, the lead leaves **My Open Leads** and moves to **Closed Leads** with the status Qualified.

You don't always need a lead. When an existing customer asks for more, or a partner introduces a buyer, create the opportunity directly. For repeat deals, **Copy opportunity** duplicates an existing record. The button appears only with Create permission on the Opportunity table and if your admin hasn't disabled the feature. The copy starts open, in the first stage, owned by you, with actual close date and actual revenue blank (and competitor blank when you copy a lost deal). Product line items, stakeholders and custom fields are copied after you save. Activities, notes, attachments, quotes, orders, invoices and the timeline stay with the original.

## What are the opportunity stages in Dynamics 365?

The standard business process flow on an opportunity has four stages: Qualify, Develop, Propose and Close. Each stage asks for different facts before you select **Next Stage**.

| Stage | What you record | Ready to move on when |
|---|---|---|
| Qualify | Contact, account, purchase timeframe, estimated budget, purchase process (individual or committee), decision maker, optional summary | You know who decides and roughly when |
| Develop | Customer need, proposed solution, stakeholders, competitors | The need and your answer are written down |
| Propose | Sales team, proposal (optional), internal review, proposal presented | The customer has seen a reviewed proposal |
| Close | Final proposal completed and presented, decision date confirmed, thank-you note sent, debrief filed | You select Finished and close as won or lost |

**Estimated Budget** is what the customer may spend. Microsoft states that it differs from estimated revenue, which is what you expect to earn from the deal.

Keep the stage current. Microsoft notes that sales charts and dashboards use it, for example the funnel chart that shows opportunities per stage. If your organization uses several business process flows on opportunities, the **Pipeline Phase** field stores the last stage change from any of them, so read it with care.

My rule of thumb: a deal without an identified decision maker does not belong in Propose, however good the last meeting felt.

## How is estimated revenue calculated on an opportunity?

You can enter estimated revenue manually or let Dynamics 365 calculate it from products. Before products are added, you type estimated revenue and estimated close date yourself. Once you add product line items, you can switch to system calculation based on the products, price list and discounts.

One rule catches people out: the opportunity and all its line items must use the same currency, and quotes, orders and invoices created from it must use that currency too. You can't change the opportunity's currency while line items are attached. Remove them, change the currency, then add them again.

My recommendation: switch to calculated revenue as soon as you know the products. A typed number drifts away from the actual proposal.

## How do you close an opportunity as won or lost?

Close the opportunity from the command bar with **Close as Won** or **Close as Lost**. Before that, make sure every quote on the **Quotes** tab is closed. The close form then asks for actual revenue, competitor, close date and description, plus any custom fields your admin added.

Closing does two things. It removes the deal from the open pipeline, and it sets the forecast category to Won or Lost automatically. The details you enter are saved as an **Opportunity Close** activity, which managers can review later. A closed opportunity can be reopened from the **Closed Opportunities** view with **Reopen Opportunity**.

Write loss reasons someone can act on. "Lost" says nothing. "Chose competitor on price" or "Project postponed to next fiscal year" gives sales leaders something to compare across deals.

## How do you keep opportunities accurate for the sales forecast?

Forecasts are only as good as the open opportunities behind them. Because the opportunity is where you forecast revenue, set a potential close date and factor in a probability, [sales forecasting](https://www.m365.fm/entity/sales-forecasting/) inherits every stale value. Outdated close dates and dead deals left open inflate the pipeline.

Three habits keep it honest:

1. Change the potential close date the day the customer moves their decision.
2. Lower the probability when the buyer goes quiet or adds an approval step.
3. Close lost deals promptly instead of leaving them open "just in case".

Activity data helps here. [Relationship intelligence in Dynamics 365 Sales](https://www.m365.fm/community/u/mirko-p/blog/what-is-relationship-intelligence-dynamics-365-sales/) shows whether a customer is still engaging on an opportunity, which is a good check against an optimistic probability. Opportunities, leads and quotes are all Dataverse tables, so the same security and reporting rules apply. See [What is Microsoft Dataverse?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) for the basics.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/sales/create-edit-opportunity-sales
- https://learn.microsoft.com/en-us/dynamics365/sales/qualify-lead-convert-opportunity-sales
- https://learn.microsoft.com/en-us/dynamics365/sales/move-opportunity-stages
- https://learn.microsoft.com/en-us/dynamics365/sales/close-opportunity-won-lost-sales
- https://learn.microsoft.com/en-us/dynamics365/sales/nurture-sales-from-lead-order-sales
