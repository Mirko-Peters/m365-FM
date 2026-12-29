---
title: "Azure Predictive Maintenance: From Sensor to Work Order"
summary: "Azure predictive maintenance: which services connect sensors, detect faults and lead to a work order, which detectors are ending, and how to set up one rule."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [predictive-maintenance, azure-iot-hub, azure-iot-operations, fabric-eventhouse, fabric-data-activator, dynamics-365-asset-management]
video: Fmr3fsDlxzk
video_title: "Azure Predictive Maintenance: From Sensor to Work Order"
video_date: 2026-12-20
keypoints:
  - "Azure predictive maintenance is a chain of services for connection, storage, detection, alerting and maintenance execution, not a single product."
  - "Azure AI Anomaly Detector was set to retire on October 1, 2026, so architectures built on it need a different detection step."
  - "Since December 1, 2026, you can't create Fabric Anomaly Detector items, and their anomaly events stop after January 1, 2027."
  - "Fabric Activator can wait until a condition has been true for a set time, and can detect when a sensor stops sending data."
  - "Activator has no work order action among its documented action types; a Power Automate flow or a Fabric item has to make that connection."
  - "In Dynamics 365 Asset Management, a maintenance request can be reviewed first and then converted to a work order."
faq:
  - q: "Can Dynamics 365 create work orders from sensor data directly?"
    a: "Partly. The asset maintenance scenario in Sensor Data Intelligence turns sensor signals into asset counter records, which maintenance plans use to schedule work orders. It is in preview, and Microsoft says preview features aren't meant for production use. It supports usage-based maintenance rather than fault prediction."
  - q: "Do I need Azure Machine Learning for predictive maintenance?"
    a: "Not necessarily. A rule in Activator or a KQL query can cover a known limit or trend. If you need a model, Fabric notebooks can train it and the PREDICT function can score data in batches. PREDICT needs an MLflow model with a populated signature."
  - q: "What happens if the plant loses its connection to Azure?"
    a: "Azure IoT Operations keeps processing data locally during cloud outages. Microsoft has validated recovery after up to 45 days offline in tested configurations, but doesn't guarantee that all data is retained. That depends on storage, queue limits, persistence and expiry settings. Whatever you use, store the time of measurement with each reading so that late data lands in the right place. Machine protection must never depend on the cloud connection."
  - q: "Can I use a maintenance system other than Dynamics 365?"
    a: "Yes. A Power Automate flow or a Fabric function can call another system if it offers a connector or an API. Pass the asset ID, the evidence and the time of the warning, and store the returned request number so you can compare warnings with findings later."
  - q: "How many alerts can Fabric Activator send?"
    a: "Activator allows 500 emails and 500 Teams messages per Activator item per hour, and 30 of each per rule and recipient per hour. Teams is also limited to 100 messages per recipient per hour. Custom actions can start up to 10,000 Power Automate flow runs per rule per hour. Activator might throttle or cancel actions above these limits."
---

Azure predictive maintenance is a chain of services, not a single product. Azure IoT Hub or Azure IoT Operations connects the machine sensors, Eventhouse in Microsoft Fabric stores the readings, and rules or models look for developing faults. Fabric Activator sends the warning, and a person turns it into a work order in a system such as Dynamics 365 Asset Management.

## Which Azure services do you need for predictive maintenance?

You need services for five steps: connect, store, detect, alert and execute. Most design work lies in the handovers between them.

| Step | Microsoft service | What it does | What you must decide |
|---|---|---|---|
| Connect | [Azure IoT Hub](https://www.m365.fm/entity/azure-iot-hub/) or Azure IoT Operations | Brings in readings, which a Fabric eventstream then routes | Which asset each sensor belongs to |
| Store and query | Fabric Eventhouse | Keeps time-stamped readings for KQL queries | How much history you keep |
| Detect | Activator rule, KQL or a trained model | Flags a change in condition | What counts as a useful warning |
| Alert | Fabric Activator | Sends a message or starts a flow | Who reviews the warning |
| Execute | Dynamics 365 Asset Management or another CMMS | Holds the request and work order | Who approves the work |

A CMMS is a computerized maintenance management system, the place where work orders live. Microsoft's Fabric reference architecture for predictive maintenance names it as a data source but doesn't describe how a work order is created.

## Azure IoT Hub or Azure IoT Operations: which one connects the sensors?

Use Azure IoT Hub for a cloud-based solution and Azure IoT Operations for an edge-based one.

- **Azure IoT Hub** is a managed message hub in the cloud. A Fabric eventstream can read from it directly.
- **Azure IoT Operations** runs in the plant on Kubernetes clusters connected through Azure Arc. It can read OPC UA servers (not in the Essentials edition) and send data to destinations such as Azure Event Hubs or Fabric OneLake.

My recommendation: start a pilot with a few retrofitted sensors on IoT Hub. Consider IoT Operations when several machines already expose data and somebody can run a cluster on site.

## Which Azure anomaly detection services are still available?

As of December 2026, you can use Activator rules, multivariate anomaly detection in Fabric or your own model. Two services from older diagrams are ending:

- **Azure AI Anomaly Detector:** Microsoft set its retirement for October 1, 2026.
- **Fabric Anomaly Detector:** You can't create new items on or after December 1, 2026. Anomaly events stop after January 1, 2027, and the remaining items are then deleted.

The trap is that the first retirement notice recommends Fabric but links to the second feature. I found no retirement notice for these options:

1. **Activator rules** for limits and sustained changes.
2. **Multivariate anomaly detection in Fabric**, which trains a model in a notebook with the `time-series-anomaly-detector` Python package and scores data with a KQL function.
3. **Your own model**, trained in a Fabric notebook. Here is how to [train an ML model on lakehouse data](https://www.m365.fm/community/u/mirko-p/blog/train-ml-model-microsoft-fabric-lakehouse-data/).

## Do you need anomaly detection, diagnosis or remaining useful life?

In my view, most first projects need only detection. Choose the simplest type that supports the maintenance decision.

| Question | Type | What it can justify | What you need |
|---|---|---|---|
| Has something changed? | Detection | An inspection | A baseline for comparable operation |
| What is causing it? | Diagnosis | A specific repair | Evidence that separates one fault from another |
| How long will it last? | Remaining useful life | A planned replacement date | Failure and maintenance history, plus future load |

Remaining useful life demands the most data. A related Microsoft example, which models time to failure, uses failure history, maintenance operations, telemetry, and machine model and age. A part serviced before it fails never shows its true life, so a well-maintained plant may have few real failures to learn from.

## How do you set up a predictive maintenance rule in Fabric Activator?

Start with one asset, one failure mode and one rule. A failure mode is how a component stops working, such as surface fatigue in a bearing.

Take a hypothetical feed pump without a standby. Rising vibration could mean bearing wear, higher speed, a different process load or a loose mounting.

1. **Define the action.** For example: inspect the bearing before the next planned stop.
2. **Calculate the warning time.** Add up the time for review, spare part delivery and the wait for a stop. If that takes 12 days, a warning three days ahead comes too late.
3. **Compare like with like.** Send speed or operating state with the vibration value, and evaluate only steady running.
4. **Require persistence.** Activator offers "When it has been true for" and averages over windows from 10 seconds to 24 hours. Both dampen single spikes.
5. **Watch the sensor too.** Activator's "No presence of data" condition fires when no events arrive within a set time.
6. **Replay the rule on old data.** Count useful warnings, false alarms and missed faults before going live.

If the rule stays silent, check these [causes for Activator not triggering](https://www.m365.fm/community/u/mirko-p/blog/fabric-activator-not-triggering/).

My rule of thumb: use a model only if it beats this rule on the same data.

## How does a sensor warning become a work order?

Let the warning create a maintenance request, and let a person convert it to a work order. Activator's documented actions are email, Teams messages, Fabric items, functions, business events (preview) and custom actions through Power Automate. A work order isn't among them. One route to [Dynamics 365 Asset Management](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-asset-management-explained/) looks like this:

1. An Activator custom action starts a Power Automate flow and passes fields such as asset ID, reading and rule name.
2. The flow uses the Fin & Ops Apps connector, whose **Create record** action adds a record to an entity. The connector is premium. Test early whether your environment exposes a suitable entity for maintenance requests.
3. A planner opens **Asset management > Maintenance requests > All maintenance requests**, checks the asset and sets the maintenance job type.
4. The planner selects the request, chooses **Work order**, fills in the **Create work order** dialog and selects **OK**.

My recommendation: have the flow look for an open request on the same asset before it creates another. Requests can also carry a fault symptom. Enter "Vibrations", and leave the cause open until someone has inspected the pump.

## What should you check before scaling to more machines?

Scale only when you can trace a warning from sensor reading to inspection result. My checklist:

- **Asset identity:** The sensor ID maps to the ID in the maintenance system, with start and end dates. Otherwise a moved sensor reports on the wrong pump.
- **Feedback:** Technicians record what they found, including "no fault".
- **Ownership:** One named person decides when the evidence is unclear.
- **Safety:** Protective shutdowns stay in the machine controls.

## Sources

- [Predictive maintenance reference architecture (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/architectures/predictive-maintenance)
- [Choose an Azure IoT service (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot/iot-services-and-technologies)
- [What is Azure IoT Operations? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations)
- [Plan for offline operation and recovery in Azure IoT Operations (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/deployment-plan/deployment-planning-offline-operation)
- [Fabric eventstreams overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview)
- [Azure AI Anomaly Detector: predictive maintenance architecture and retirement notice (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/anomaly-detector/concepts/multivariate-architecture)
- [Anomaly detection in Real-Time Intelligence and retirement notice (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/anomaly-detection)
- [Multivariate anomaly detection in Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/multivariate-anomaly-detection)
- [Score models with PREDICT (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/model-scoring-predict)
- [Survival analysis for predictive maintenance (MSDN Magazine, May 2019)](https://learn.microsoft.com/en-us/archive/msdn-magazine/2019/may/machine-learning-using-survival-analysis-for-predictive-maintenance)
- [Detection settings in Activator (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-detection-conditions)
- [Activator rule actions (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/rule-actions)
- [Trigger Power Automate flows from Activator (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-trigger-power-automate-flows)
- [Activator limitations (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-limitations)
- [Fin & Ops Apps connector (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/dynamicsax/)
- [Create maintenance requests (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/manage-maintenance-requests/create-a-maintenance-request)
- [Create work orders from maintenance requests (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/manage-maintenance-requests/create-work-order-from-a-maintenance-request)
- [Fault management in Asset Management (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/setup-for-work-orders/fault-management)
- [Sensor Data Intelligence: asset maintenance scenario, preview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/sensor-data-intelligence/sdi-scenario-asset-maintenance)
- [Sensor Data Intelligence home page, preview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/sensor-data-intelligence/sdi-home-page)
