---
title: "Azure IoT Hub vs Event Hubs: Differences and When to Use Each"
summary: "Azure IoT Hub vs Event Hubs: IoT Hub manages known devices with identity, twins and commands, while Event Hubs streams high-volume data to many readers."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [azure-iot-hub, azure-event-hubs, iot-hub-message-routing, azure-iot-hub-device-provisioning-service, industrial-iot]
video: eGNianjH5K8
video_title: "Azure IoT Hub vs Event Hubs: Which is Best for Manufacturing?"
video_date: 2026-11-26
keypoints:
  - "Azure IoT Hub is built for device connectivity: per-device identity, MQTT, device twins, direct methods and cloud-to-device messages."
  - "Azure Event Hubs is a big data streaming service with Apache Kafka compatibility (Standard tier and above), partitioned consumers and up to 90 days of retention in Premium or Dedicated."
  - "Microsoft recommends IoT Hub to connect devices, even when the only use case is device-to-cloud ingestion."
  - "The IoT Hub Basic tier has no cloud-to-device messaging, no device twins and no IoT Edge. You can upgrade Basic to Standard, but not downgrade."
  - "The IoT Hub built-in endpoint is Event Hubs-compatible and keeps messages for one day by default, seven days at most."
  - "Since September 23, 2026, you can't create new Azure IoT Central applications. Microsoft's recommended path is IoT Hub with DPS and Microsoft Fabric."
  - "My rule of thumb: IoT Hub owns the device, Event Hubs owns the stream. Many plants need both."
faq:
  - q: "Can devices send data straight to Event Hubs without IoT Hub?"
    a: "Yes, Event Hubs accepts events over AMQP, Kafka and HTTPS. But you lose per-device identity, MQTT, twins and cloud-to-device commands, and a leaked key usually affects every sender that shares it. Microsoft recommends IoT Hub for device connectivity even for pure ingestion."
  - q: "Can I change the partition count of an IoT hub later?"
    a: "No. The device-to-cloud partition count is set at creation and can't be changed. Basic and Standard allow up to 32 partitions, and Microsoft states that most hubs need only four. Plan the number before you create the hub."
  - q: "Does IoT Hub message routing cost extra?"
    a: "No. Microsoft states there is no separate charge for message routing; only telemetry ingress into IoT Hub is charged. The Event Hubs namespace you route to is billed separately by its own capacity model."
  - q: "Is Device Update for IoT Hub being retired?"
    a: "No retirement is announced. As of October 2026, Microsoft Learn states that Device Update for IoT Hub remains generally available and supported for production workloads. The service that is retiring is Azure IoT Central, on September 20, 2029."
  - q: "Should a factory send telemetry to Fabric through IoT Hub or Event Hubs?"
    a: "Both work as Eventstream sources. For connected machines, Microsoft's IoT Central migration guidance adds IoT Hub as the Eventstream source. Put Event Hubs in between only when other consumers, Kafka clients or longer replay need the same stream."
---

Azure IoT Hub vs Event Hubs comes down to one difference: IoT Hub manages known devices, Event Hubs moves large event streams. IoT Hub gives each device its own identity, MQTT, device twins and cloud-to-device commands. Event Hubs is a partitioned streaming service with Kafka compatibility for many readers. Both ingest data at scale, but only IoT Hub manages the device that sent it.

## What is the difference between Azure IoT Hub and Event Hubs?

Azure IoT Hub is a device connectivity service; Azure Event Hubs is a data streaming service. Microsoft says both are built for large-scale ingestion, but only IoT Hub provides IoT-specific capabilities.

- **[Azure IoT Hub](https://www.m365.fm/entity/azure-iot-hub/)** keeps a registry of devices, authenticates each one separately, talks to them in both directions and tracks their state through device twins.
- **[Azure Event Hubs](https://www.m365.fm/entity/azure-event-hubs/)** is, per Microsoft, a fully managed, real-time data streaming platform that can ingest millions of events per second. It speaks Apache Kafka, AMQP 1.0 and HTTPS and stores events in partitions that consumer groups read independently.

IoT Hub uses Event Hubs internally for its telemetry path, which is why the two look alike on a feature list. A common mistake in plants is to pick "the hub with event in the name" for all machine data.

## Azure IoT Hub vs Event Hubs: comparison table

The table is based on Microsoft Learn. The Kafka row comes from the Event Hubs pages.

| Capability | IoT Hub Standard | IoT Hub Basic | Event Hubs |
|---|---|---|---|
| Device-to-cloud messaging | Yes | Yes | Yes |
| HTTPS, AMQP, AMQP over WebSockets | Yes | Yes | Yes |
| MQTT, MQTT over WebSockets | Yes | Yes | No |
| Apache Kafka protocol | No | No | Yes (Standard, Premium, Dedicated; not Basic) |
| Per-device identity | Yes | Yes | No |
| Device Provisioning Service | Yes | Yes | No |
| File upload from devices | Yes | Yes | No |
| Cloud-to-device messaging | Yes | No | No |
| Device twins and device management | Yes | No | No |
| IoT Edge | Yes | No | No |
| Retention (built-in endpoint for IoT Hub) | 1 day default, up to 7 days | 1 day default, up to 7 days (maximum depends on tier and unit type) | 1 day (Basic), 7 days (Standard), 90 days (Premium, Dedicated) |
| Partitions changeable after creation | No (max 32) | No (max 32) | Only Premium and Dedicated can add partitions |

Microsoft's own recommendation is direct: even if the only use case is device-to-cloud data ingestion, use IoT Hub.

## When should you use Azure IoT Hub?

Use IoT Hub when the sender is a device or edge gateway you need to identify, configure or switch off on its own. That covers most machines on a shop floor.

Per-device identity matters most in practice. If a line gateway sends bad data or its credential leaks, you disable that one device identity in the identity registry. It can no longer reach any device-facing endpoint, while the rest of the line keeps running. Event Hubs grants access through shared access policies at the namespace or event hub level. If several gateways share a key and you regenerate it, all tokens based on that key become invalid, so every sender needs new credentials. Existing connections work only until their token expires.

The Standard tier adds what Basic lacks: cloud-to-device messages, device twins, direct methods, jobs and IoT Edge. You can upgrade Basic to Standard without interruption, but not downgrade. My recommendation: start factory projects on Standard unless no device will ever need a configuration push or a command. For onboarding many devices, the [Device Provisioning Service](https://www.m365.fm/entity/azure-iot-hub-device-provisioning-service/) assigns identities at first boot instead of hand-copied connection strings.

## When should you use Azure Event Hubs?

Use Event Hubs when many independent consumers need the same high-volume stream, or when you need Kafka compatibility or longer replay. The senders are usually applications, not devices. Typical manufacturing cases:

- MES, historian or ERP integration events that several teams consume
- Kafka-based applications that must run without code changes
- Analytics that must replay more than seven days of telemetry after their logic changes
- Capture of the raw stream to Blob Storage or Data Lake Storage

Event Hubs throughput depends on partitions and the tier's unit: throughput units (Standard), processing units (Premium) or capacity units (Dedicated). For details, see [Azure Event Hubs scaling: partitions, throughput units, tiers](https://www.m365.fm/community/u/mirko-p/blog/azure-event-hubs-scaling-partitions-throughput-units/).

## How do IoT Hub and Event Hubs work together?

IoT Hub handles the devices and forwards selected messages to an Event Hubs endpoint through [IoT Hub message routing](https://www.m365.fm/entity/iot-hub-message-routing/). Routing can also target Service Bus queues and topics, Blob Storage and Cosmos DB. According to Microsoft Learn:

- Standard tiers (S1, S2, S3) allow 10 custom endpoints and 100 routes per hub.
- Routing keeps the order of events and can filter on message properties, message body and device twin tags.
- There is no separate charge for routing; only telemetry ingress into IoT Hub is charged.
- With the fallback route enabled, unmatched messages go to the built-in endpoint. Disable it and unmatched messages are dropped.

For lightweight reactions such as "device connected" or "device deleted", [Azure Event Grid](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-event-grid/) is the better fit.

My rule of thumb: if one or two back ends read telemetry, use the IoT Hub built-in endpoint (Event Hubs-compatible, up to 20 consumer groups). Add an Event Hubs namespace once you need more readers, Kafka clients or more than seven days of replay.

## What changed for Azure IoT in 2026?

The biggest change is Azure IoT Central: since September 23, 2026, you can't create new applications, and existing ones stop working after September 20, 2029.

Microsoft's recommended path is IoT Hub with DPS and Microsoft Fabric, plus Azure Device Registry (in preview) where applicable: twins for state, direct methods for commands, IoT Hub routes into Fabric Eventstream and [Fabric Real-Time Intelligence](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/) for dashboards. Device Update for IoT Hub isn't affected and remains generally available.

## Which one should a manufacturing plant choose?

Choose by traffic type, not by service name: sort every data flow first, then assign the service.

| Traffic type | Service |
|---|---|
| Machine or gateway that needs identity, commands or configuration | IoT Hub Standard |
| Telemetry-only sensors, no commands ever | IoT Hub Basic |
| Application events consumed by many teams | Event Hubs |
| Kafka producers and consumers | Event Hubs |
| Device telemetry needed by many readers or for long replay | IoT Hub routed to Event Hubs |

Neither service is a long-term store or a historian. Land the data in Fabric, Data Lake Storage or the existing historian, with one owner and one agreed path per signal.

## Sources

- [Compare Azure IoT Hub to Azure Event Hubs](https://learn.microsoft.com/azure/iot-hub/iot-hub-compare-event-hubs)
- [Choose the right IoT Hub tier and size](https://learn.microsoft.com/azure/iot-hub/iot-hub-scaling)
- [Read device-to-cloud messages from the built-in endpoint](https://learn.microsoft.com/azure/iot-hub/iot-hub-devguide-messages-read-builtin)
- [Compare message routing and Event Grid for IoT Hub](https://learn.microsoft.com/azure/iot-hub/iot-hub-event-grid-routing-comparison)
- [What is Azure Event Hubs?](https://learn.microsoft.com/azure/event-hubs/event-hubs-about)
- [Compare Azure Event Hubs tiers](https://learn.microsoft.com/azure/event-hubs/compare-tiers)
- [Dynamically add partitions to an event hub](https://learn.microsoft.com/azure/event-hubs/dynamically-add-partitions)
- [Shared access signature authorization for Event Hubs](https://learn.microsoft.com/azure/event-hubs/authorize-access-shared-access-signature)
- [Understand the Azure IoT Hub identity registry](https://learn.microsoft.com/azure/iot-hub/iot-hub-devguide-identity-registry)
- [Azure IoT Central is evolving](https://learn.microsoft.com/en-us/azure/iot-central/core/iot-central-evolution)
- [Migrate from IoT Central to an Azure-native IoT architecture](https://learn.microsoft.com/en-us/azure/iot-central/core/howto-migrate-to-azure-native-iot)
- [Device Update for IoT Hub overview](https://learn.microsoft.com/azure/iot-hub-device-update/understand-device-update)
