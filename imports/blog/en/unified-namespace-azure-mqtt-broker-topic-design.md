---
title: "Unified Namespace on Azure: Brokers, Topic Design, Limits"
summary: "A unified namespace on Azure runs on the Azure IoT Operations MQTT broker in each plant, with Event Grid sharing selected topics. See topic rules and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [unified-namespace, mqtt, azure-iot-operations, azure-event-grid, azure-arc, industrial-iot]
video: rRCRBmNEHqs
video_title: "Industrial Data Architecture: MQTT, Azure & Unified Namespaces"
video_date: 2026-12-21
keypoints:
  - "Microsoft's guidance builds a unified namespace from the Azure IoT Operations MQTT broker, assets, dataset topics and data flows."
  - "Microsoft recommends lowercase, hyphenated topic identifiers, usually five to seven levels, and no changeable metadata in the path."
  - "The Event Grid MQTT broker allows 15 segments and 256 bytes per topic, and 10 topic spaces with 10 templates each."
  - "Event Grid delivers at most 100 MQTT messages per second to one session, which can throttle a client that subscribes to everything."
  - "Both Azure MQTT brokers support QoS 0 and QoS 1, but not QoS 2, so consumers must tolerate duplicates with QoS 1."
  - "MQTT Retain became generally available in Event Grid in April 2026, with 64 KB per retained message."
faq:
  - q: "Does a unified namespace need one central broker for all plants?"
    a: "No, in my view. Each plant can run its own broker while all plants share the same naming rules and payload definitions. Microsoft's definition does speak of a single message bus, so document which broker is authoritative for each branch."
  - q: "Does a unified namespace store historical data?"
    a: "No. A retained message holds only the last value of a topic, and a newer one replaces it. For history, send the data to a historian or an analytics store, for example Microsoft Fabric, and define the retention there."
  - q: "Can I use Azure Event Hubs as the broker for a unified namespace?"
    a: "No. Event Hubs has no MQTT endpoint, so MQTT clients can't connect or subscribe to a topic tree directly. It fits further downstream, as the entry point for event streams that analytics services read."
  - q: "Can I run Sparkplug B inside a unified namespace?"
    a: "Yes, but keep it in its own top-level branch. Sparkplug B topics must start with `spBv1.0`, so putting site or line levels in front of them can break Sparkplug-aware applications. Map each Sparkplug device to your enterprise asset ID instead."
  - q: "Who should own a unified namespace?"
    a: "Microsoft recommends a single owner for each top-level branch, for example per site. That owner approves new sub-branches and naming conventions. I would also name an owner for the meaning of every published payload."
---

A unified namespace on Azure is a shared MQTT topic tree for operational data. Build it on the Azure IoT Operations MQTT broker inside each plant, and use the Azure Event Grid MQTT broker for the topics that other sites or cloud applications need. Azure provides the brokers; naming, payloads and ownership remain your job.

## What is a unified namespace on Azure?

Microsoft Learn defines a [unified namespace (UNS)](https://www.m365.fm/entity/unified-namespace/) as "a single, hierarchical, human-readable view of all operational data in your organization, published on a single message bus." Consumers subscribe to one topic tree instead of connecting to each source separately.

There is no Azure resource called "unified namespace". Microsoft's guidance combines four parts:

- **MQTT broker:** the message bus, included in [Azure IoT Operations](https://www.m365.fm/entity/azure-iot-operations/).
- **Assets:** entries in Azure Device Registry that represent physical equipment.
- **Dataset destinations:** the MQTT topic to which each asset publishes.
- **Data flows:** rules that transform messages and forward them.

An *Event Grid namespace* is something else: a management container for broker resources.

## Which MQTT broker should you use for a unified namespace in Azure?

Use the Azure IoT Operations broker for anything that must keep working when the plant loses its internet connection. Add the [Event Grid](https://www.m365.fm/entity/azure-event-grid/) broker for data that crosses sites or serves cloud applications. If nobody outside the plant needs the data, the local broker is enough.

| Criterion | Azure IoT Operations broker | Event Grid MQTT broker |
|---|---|---|
| Runs on | Your Azure Arc-enabled Kubernetes cluster | Managed Azure service |
| MQTT versions | 3.1.1 and 5; WebSockets can be enabled per port | 3.1.1 and 5, also over WebSocket |
| Quality of service | QoS 0 and 1 | QoS 0 and 1 |
| Maximum message size | Set by memory profile: 4 MB to 256 MB per packet | 1 MB |
| Retained messages | Supported | Supported, up to 64 KB each |
| Subscriptions per client | No broker limit | 50 per session |
| Without internet | Local messaging continues | Depends on the plant's cloud connection |

Offline operation requires valid credentials, enough storage and a healthy cluster, and Microsoft doesn't guarantee that every message survives. Its pages differ on duration: the production guidelines state a maximum of 72 hours, while the offline planning page cites validated recovery after up to 45 days. I would plan for 72 hours unless you have tested more.

## How do you design MQTT topics for a unified namespace?

Name topics after the plant, not after the protocol or connector. Microsoft's template is `<enterprise>/<site>/<area>/<line>/<asset-type>`, followed by the asset:

```
contoso/redmond/building1/line1/ovens/oven-1
```

`contoso/redmond/building1/line1/ovens/#` then returns every oven on one line, and `contoso/+/+/+/ovens/#` returns every oven in the company.

Microsoft recommends these naming rules:

- Use lowercase identifiers with hyphens.
- Keep the tree shallow, usually five to seven levels.
- Keep changeable metadata, such as firmware version, owner or shift, out of the path.
- Separate commands from telemetry, for example in a `cmd/` branch.
- Version the hierarchy in source control.

My rule of thumb: a value that can change while the machine stays in place, such as the current order, belongs in the payload.

## What belongs in a unified namespace payload?

A payload needs enough context to make sense without its topic. Microsoft recommends consistent field names and units, supported by the schema registry. My minimum contract has five fields:

| Field | Question it answers |
|---|---|
| Asset ID | Which machine is this, even after the message was forwarded? |
| Value and unit | What was measured? |
| Source time | When did it happen, as opposed to when it arrived? |
| Quality | Can the source still vouch for the value? |
| Schema version | Which definition applies? |

A data flow can also copy the topic path into the message: Microsoft's example maps `$metadata.topic` to a field called `siteHierarchy`, so analytics tools can filter by site or line.

## How do you build a unified namespace with Azure IoT Operations?

Start with one line and two consumers. Steps 2 to 5 follow Microsoft's guide; steps 1 and 6 are my additions.

1. Agree on the hierarchy, a payload contract and an owner for each top-level branch.
2. In the operations experience, select **Assets** > **Create asset** and choose the inbound endpoint.
3. Add a dataset and enter the full topic path as its MQTT destination.
4. Add the data points and create the asset. Use one asset per physical machine.
5. Subscribe with an MQTT client and compare the topics with your design.
6. Connect a second consumer. If you have to change the publisher for it, revise the contract.

For equipment that already publishes MQTT, the connector for MQTT can add a UNS path in front of existing topics. This works only for discovered assets in the operations experience. With the Azure CLI or Bicep, set the destination on each dataset.

Decide on broker persistence before you deploy. Once enabled, it can't be turned off, and its volume and encryption settings are fixed.

## How do you connect several plants through Event Grid?

Create a data flow from the local broker to an Event Grid endpoint and forward only topics used outside the plant. In the Event Grid namespace, enable MQTT, create a topic space and set **Maximum client sessions per authentication name** to 3 or more. Microsoft recommends a managed identity for authentication.

Microsoft's tutorial bridges both directions. I would give each direction its own branch, because messages can circulate between the brokers if both flows cover the same topics.

Event Grid can also route MQTT messages to a namespace topic or custom topic. Routed events can arrive twice or out of order, so consumers need the source time and a way to detect duplicates. See [push vs. pull delivery](https://www.m365.fm/community/u/mirko-p/blog/azure-event-grid-push-vs-pull-delivery/) for the ways to receive them.

## Which Event Grid limits affect a unified namespace?

The per-session limit matters most: one MQTT session receives at most 100 messages per second, so a dashboard subscribed to `contoso/#` can hit that limit while the namespace still has capacity.

| Event Grid limit | Value |
|---|---|
| Inbound messages | 1,000 per second per throughput unit (TU) |
| Outbound messages per session | 100 per second |
| Topic length | 256 bytes, 15 segments |
| Topic spaces | 10, with up to 10 templates each |
| Client groups | 10 |
| Retained messages | 10,000 or 640 MB per TU |

With ten topic spaces, you can't create one per machine. Use variables such as `${client.authenticationName}` in topic templates, so one template limits each client to its own branch.

**Check the retain setting.** Event Grid's release notes list MQTT Retain and shared subscriptions as generally available since April 2026. The Azure IoT Operations endpoint page still says that Event Grid supports neither and rejects messages when retain is set to `Keep`, which is the default. Start with `Never`, then test `Keep` in your environment.

## Sources

- [Build a unified namespace with asset definitions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-build-unified-namespace)
- [What is Azure IoT Operations? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations)
- [Azure IoT Operations MQTT broker overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/manage-mqtt-broker/overview-broker)
- [Configure MQTT broker listeners (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/manage-mqtt-broker/howto-configure-brokerlistener)
- [MQTT feature support in the Azure IoT Operations broker (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/reference/mqtt-support)
- [Configure MQTT broker persistence (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/manage-mqtt-broker/howto-broker-persistence)
- [Azure IoT Operations production guidelines (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/deploy-iot-ops/concept-production-guidelines)
- [Plan for offline operation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/deployment-plan/deployment-planning-offline-operation)
- [Configure MQTT data flow endpoints (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/howto-configure-mqtt-endpoint)
- [Tutorial: MQTT bridge to Event Grid (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/tutorial-mqtt-bridge)
- [Event Grid MQTT broker overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/mqtt-overview)
- [Event Grid quotas and limits (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/quotas-limits)
- [Event Grid MQTT feature support (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/mqtt-support)
- [MQTT Retain in Event Grid (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/mqtt-retain)
- [Topic spaces in Event Grid (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/mqtt-topic-spaces)
- [Route MQTT messages with Event Grid (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/mqtt-routing)
- [Compare IoT Hub and Event Hubs (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-hub/iot-hub-compare-event-hubs)
- [Sparkplug 3.0 specification (Eclipse Foundation, PDF)](https://sparkplug.eclipse.org/specification/version/3.0/documents/sparkplug-specification-3.0.0.pdf)
- [What's new in Azure Event Grid (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/whats-new)
