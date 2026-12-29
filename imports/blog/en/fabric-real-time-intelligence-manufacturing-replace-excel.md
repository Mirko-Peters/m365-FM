---
title: "Fabric Real-Time Intelligence in Manufacturing: Replace Excel"
summary: "Fabric Real-Time Intelligence in manufacturing can replace the Excel shift report: stream stops, calculate downtime in KQL, show it live and alert the owner."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [fabric-real-time-intelligence, eventstream, eventhouse, fabric-data-activator, manufacturing, excel]
video: PQh_LgsR8HE
video_title: "Why Factories Still Run on Excel (and How to Fix It)"
video_date: 2026-12-20
keypoints:
  - "Fabric Real-Time Intelligence can replace the collecting, calculating and distributing in an Excel shift report, but not the MES or the planner's judgment."
  - "Eventstreams deliver events at least once, so a downtime calculation must remove duplicates before it counts stops."
  - "A shift report in KQL has to cut stops at the shift boundary, otherwise the downtime of a stop that spans a handover lands in the wrong shift."
  - "Real-Time Dashboards query data with the viewer's own identity by default, so sharing the dashboard alone doesn't show the data."
  - "An Activator alert on a KQL query runs every 5 minutes by default, and queries at that pace keep the eventhouse always on."
  - "Activator limits email and Teams messages to 30 per rule and recipient per hour."
faq:
  - q: "Do I need an MES before I use Fabric Real-Time Intelligence?"
    a: "No, not for stop times and downtime per line. Machine states and an asset list are enough for that. You need order data, from an MES or another system, as soon as the report should say which order or product a stop affected."
  - q: "Can operators type downtime reasons into a Real-Time Dashboard?"
    a: "Plan a separate input form for that. The dashboard is there to query and show data. My recommendation is a small Power Apps form that stores the reason with the asset ID and the start time of the stop, so that a query can match the two."
  - q: "How long does an eventstream keep machine data?"
    a: "One day by default, and up to 90 days if you change the setting. That is a buffer, not your production history. Send the events to an eventhouse and set the retention there to match how far back you need to compare shifts."
  - q: "Can I try this without connecting a real machine?"
    a: "Yes. The community-built Real-Time Manufacturing demo in Fabric Jumpstart simulates machine telemetry and deploys an eventstream, an eventhouse, a Real-Time Dashboard and an Activator item. Its page lists about 8 minutes for deployment."
  - q: "Can Fabric stop a machine when a limit is exceeded?"
    a: "Don't design it that way. Safety functions and machine control belong in the local control system, which must work without a cloud connection. Use Activator to inform people or to start a business workflow."
---

Fabric Real-Time Intelligence in manufacturing replaces the manual part of an Excel shift report: Eventstream collects machine states, an eventhouse calculates downtime, a Real-Time Dashboard shows it, and Activator alerts the person responsible. Start with one line and one report. Keep Excel for planning scenarios, and keep the MES as the system that records production.

## Why do factories still use Excel for shift reports?

Factories keep Excel because it joins facts that other systems hold separately. A shift report often combines machine stop times, the order from the manufacturing execution system (MES) and the operator's reason.

The spreadsheet has three problems: the numbers arrive after the shift, authors may calculate downtime differently, and figures are hard to trace back to the original events. Before you replace the file, split it into its jobs.

## Which parts of the Excel report can Fabric Real-Time Intelligence replace?

Fabric Real-Time Intelligence can collect, calculate, show and alert. It can't supply missing reasons or decide how to respond. The split below is my recommendation:

| Job in the spreadsheet | Move it to | What stays with people |
|---|---|---|
| Copying stop times from a machine or log | Eventstream | Defining what counts as a stop |
| Downtime formulas and pivot tables | Eventhouse with KQL | Agreeing on one calculation |
| The colored status sheet | Real-Time Dashboard | Discussing it at the shift meeting |
| "Line 3 is down" emails | Activator | Owning the response |
| Typing in stop reasons | A form, for example in Power Apps | Knowing the reason |
| Testing another order sequence | Keep Excel or a planning system | The decision |

If your spreadsheet is mainly a shared list that several people edit, [Power Apps and Dataverse](https://www.m365.fm/community/u/mirko-p/blog/replace-excel-with-power-apps-and-dataverse/) are the better replacement.

## How do you replace an Excel shift report with Fabric?

Build one complete path for one line first. For the basics, see [Fabric Real-Time Intelligence explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/).

### 1. Define the event before you connect anything

Record one row per state change with asset ID, state, source time, arrival time and a sequence number. Source time is when the machine changed state. Arrival time is when the message reached Fabric. You need both because an offline gateway delivers old events late.

### 2. Bring the states in with Eventstream

Eventstream can receive data from Azure IoT Hub, Azure Event Hubs, a custom endpoint or an MQTT broker, among other sources. The MQTT source is marked as a preview in Microsoft's overview and supports only a single topic. The broker must be publicly reachable unless you set up virtual network injection.

### 3. Store events and context in an eventhouse

Route the raw events to a table and keep them unchanged. Add a small table that maps each asset ID to its line and plant. Microsoft's connected factory architecture syncs further context, such as shift details, to OneLake through Data Factory.

An update policy, a query that runs when new data arrives, can write enriched rows to a second table. But if that query uses `join`, you must disable streaming ingestion, which an eventhouse enables by default for all tables. My recommendation: join the small context table at query time until that gets too slow.

### 4. Build the dashboard around the shift meeting

Show the current state, the open stops and the downtime per line for this shift. New Real-Time Dashboards use live refresh by default, which updates a visual when new data has arrived.

Test with a supervisor's account. By default, the dashboard queries data with the viewer's identity, so sharing it doesn't grant access to the data. For monthly trends, Power BI often fits better, as the [dashboard and report comparison](https://www.m365.fm/community/u/mirko-p/blog/real-time-dashboard-vs-power-bi-report-fabric/) shows.

### 5. Alert one owner

Write a query that returns stops open longer than your threshold, then select **Set Alert** in the KQL queryset. Choose email, Teams, a Fabric item or a Power Automate flow as the action.

## How do you calculate downtime per shift in KQL?

Remove duplicates, pair each state with the next one, and cut the result at the shift boundaries. This is an untested example for a table with one row per state change:

```kusto
let ShiftStart = datetime(2026-12-21 06:00);
let ShiftEnd = min_of(ShiftStart + 8h, now());
MachineState
| where SourceTime between ((ShiftStart - 1d) .. ShiftEnd)
| summarize arg_max(ArrivalTime, *) by AssetId, SequenceNo
| sort by AssetId asc, SourceTime asc, SequenceNo asc
| extend NextTime = iff(next(AssetId) == AssetId, next(SourceTime), ShiftEnd)
| extend StopFrom = max_of(SourceTime, ShiftStart), StopTo = min_of(NextTime, ShiftEnd)
| where State == "Stopped" and StopTo > StopFrom
| summarize Stops = count(), Downtime = sum(StopTo - StopFrom) by AssetId
```

Four details decide whether the result is right:

- **Duplicates:** Eventstream guarantees at-least-once delivery, so the same event can arrive twice. The first `summarize` keeps one row per asset and sequence number. This only works if the sequence number never restarts within the period.
- **Handover:** A stop from 05:50 to 06:20 adds 20 minutes to the shift that starts at 06:00, and `Stops` counts it in both shifts. The query looks back one day to find the state at shift start, so a stop that began before that is missed.
- **Open stops:** If no later state has arrived, the stop runs until now or until the end of the shift, whichever comes first. An asset without stops doesn't appear in the result.
- **Time zone:** KQL treats `datetime` values as UTC, so 06:00 in the example is UTC. Store times in UTC and convert the shift times, or the report moves by an hour when the clocks change.

Planned stops need their own state or reason. Otherwise a cleaning cycle looks like a breakdown.

## What are the limits of Fabric Real-Time Intelligence in manufacturing?

The main limits are the alert caps, the capacity that frequent queries use, and the missing MES functions.

- **Alert caps.** Activator allows 30 emails and 30 Teams messages per rule and recipient per hour. If a rule gets close to that, I would raise its threshold.
- **Always-on capacity use.** Alerts on a KQL query run every 5 minutes by default. Microsoft notes that this pace keeps the eventhouse always on, which uses capacity.
- **No record of the response.** Activator sends the message; you still need to record who took the stop, what they decided and when the line restarted.
- **Replacing the MES.** Fabric analyzes events. Order confirmation, genealogy and dispatching stay in the [MES](https://www.m365.fm/entity/manufacturing-execution-system/).

## When can you switch off the Excel shift report?

Switch off the Excel shift report when both reports match or you can explain every difference. I recommend running them side by side for at least two weeks, including a weekend and a product changeover.

Microsoft's reference architecture suggests a pilot with 5,000 to 10,000 tags. For one shift report, I would start with a handful of machine states.

Keep the spreadsheet if a stop is only discussed the next morning and the numbers are already trusted. A live stream pays off when someone can still act during the shift.

## Sources

- [Connected factory reference architecture (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/architectures/connected-factory)
- [Microsoft Fabric eventstreams overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview)
- [MQTT source in Fabric eventstream (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/add-source-mqtt)
- [Configure settings for an eventstream (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/configure-settings)
- [Update policy overview (Microsoft Learn)](https://learn.microsoft.com/en-us/kusto/management/update-policy?view=microsoft-fabric)
- [arg_max() aggregation function (Microsoft Learn)](https://learn.microsoft.com/en-us/kusto/query/arg-max-aggregation-function?view=microsoft-fabric)
- [next() function (Microsoft Learn)](https://learn.microsoft.com/en-us/kusto/query/next-function?view=microsoft-fabric)
- [Live refresh in Real-Time Dashboards (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/dashboard-live-refresh)
- [Real-Time Dashboard permissions (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/dashboard-permissions)
- [Create Activator alerts from KQL query results (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-alert-queryset)
- [Activator limitations (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-limitations)
- [Real-Time Manufacturing demo (Fabric Jumpstart)](https://jumpstart.fabric.microsoft.com/catalog/real-time-manufacturing/)
