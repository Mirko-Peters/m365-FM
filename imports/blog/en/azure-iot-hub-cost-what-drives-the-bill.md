---
title: "Azure IoT Hub Cost: What Drives the Bill and How to Cut It"
summary: "Azure IoT Hub cost depends on tier, size and number of units, not on device count. See how 4 KB metering works and which changes actually lower the bill."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [azure-iot-hub, azure-iot-edge, iot-hub-message-routing, iot-hub-device-twin, microsoft-cost-management, cloud-cost-optimization]
video: rQBn1O7cisQ
video_title: "The Hidden Costs of IoT: Why Your Cloud Bill is Skyrocketing"
video_date: 2026-12-20
keypoints:
  - "Azure IoT Hub is billed by provisioned units of a tier and size; each unit includes a daily message quota."
  - "Paid IoT Hub tiers meter billable operations in 4 KB blocks, so a 200-byte message uses as much quota as a 4 KB message."
  - "One size 1 unit covers 400,000 metered messages per day, size 2 covers 6 million and size 3 covers 300 million."
  - "Device twin reads, twin updates, twin queries, direct methods and cloud-to-device messages use the same quota as telemetry."
  - "Message routing has no separate charge in IoT Hub: a message routed to three endpoints is billed as one message."
  - "Sending fewer messages lowers the IoT Hub bill only when it lets you remove units or move to a smaller size."
  - "A Standard hub can't be downgraded to Basic, but you can reduce its units and its size."
faq:
  - q: "Is there a free tier of Azure IoT Hub?"
    a: "Yes. The free tier allows 8,000 messages per day and 500 device identities, and it meters in 0.5 KB blocks instead of 4 KB. It is meant for testing. You can't upgrade a free hub to a paid one, so you have to create a new hub and migrate the devices and configuration."
  - q: "Does Azure IoT Hub charge per device?"
    a: "No. Paid tiers are billed by units, and identity registry operations such as creating or listing devices aren't charged. More devices raise the cost only through the messages, twin operations and method calls they cause."
  - q: "Do MQTT keep-alive messages count toward the IoT Hub quota?"
    a: "No. Microsoft lists AMQP and MQTT keep-alive messages as not charged. Protocol framing is also ignored when IoT Hub calculates message size. System property values and user property names and values do count toward the size."
  - q: "Is the Device Provisioning Service included in the IoT Hub price?"
    a: "No. The Device Provisioning Service is billed per operation. Registrations, re-registrations and service-side changes such as enrollment updates or queries all count. Devices that re-register at every restart therefore create avoidable operations."
  - q: "How quickly do I save money after reducing IoT Hub units?"
    a: "A reduction in units takes effect by the following day. IoT Hub usage is measured daily and billed monthly, so you pay for fewer units on the remaining days of the month. First check that your busiest day fits into the smaller quota."
---

Azure IoT Hub cost is set by the tier, the size and the number of units you provision, not by how many devices you connect. On paid tiers, each unit includes a daily quota of messages metered in 4 KB blocks, so many small messages push you into more units. Storage, analytics and data transfer are billed separately.

## How is Azure IoT Hub cost calculated?

Azure IoT Hub cost is the number of units multiplied by the price of the chosen edition, such as S1 or B2. Microsoft measures usage daily and bills monthly. Current prices are on the [Azure IoT Hub pricing page](https://azure.microsoft.com/en-us/pricing/details/iot-hub/).

A unit is a block of daily message capacity. All units in a hub must be the same edition, so you can't mix S1 and S2.

To estimate your bill:

1. Add up the metered messages of your busiest day, including twin operations and direct methods.
2. Divide by the daily quota per unit in the table and round up.
3. Multiply the units by the price of that edition.

| Size | Editions | Metered messages per unit per day | Maximum units per hub |
|---|---|---|---|
| Free | Free | 8,000 (0.5 KB blocks) | Not scalable, testing only |
| 1 | B1, S1 | 400,000 | 200 |
| 2 | B2, S2 | 6,000,000 | 200 |
| 3 | B3, S3 | 300,000,000 | 10 |

You pay for provisioned units, not for individual messages. If you cut traffic by 20 percent but still need the same number of units, the IoT Hub line on your invoice doesn't change.

This article covers the classic hub model, not the MQTT v5 connection profile (preview), which uses throughput units without these daily allowances.

## What counts as a message in Azure IoT Hub?

Paid tiers count every billable operation in 4 KB blocks, rounded up. A 200-byte reading uses one message and a 6 KB payload uses two.

Size means the body plus system property values plus user property names and values. Long property names can push a message over the 4 KB line and double the quota it uses.

| Operation | Uses quota? |
|---|---|
| Device-to-cloud telemetry | Yes, for successfully sent messages |
| Cloud-to-device messages | Yes |
| Direct methods | Yes, request and response separately |
| Device twin reads, updates and queries | Yes, queries by result size |
| File upload | Only the initiation and completion messages |
| Identity registry operations | No |
| Keep-alive messages | No |

[Device twins](https://www.m365.fm/entity/iot-hub-device-twin/), the JSON documents that hold device state, are easy to overlook. A script that queries all twins every minute draws on the same quota as your telemetry.

## Why do small, frequent messages cost more?

Small, frequent messages cost more because IoT Hub rounds each one up to a full 4 KB block. In this calculated example, 500 devices each produce a 200-byte reading every second, about 8.6 GB per day. Depending on how you package them, the same readings need 108 S1 units or only 8.

| Sending pattern | Metered messages per day | S1 units needed |
|---|---|---|
| One message per reading | 43,200,000 | 108 |
| 15 readings in one payload, every 15 seconds | 2,880,000 | 8 |
| One aggregate message per minute | 720,000 | 2 |

The first row fills 108 units exactly, so add headroom for properties, twins and peaks. The second row sends the same readings with up to 15 seconds of delay. I use 15 readings rather than 20 because 20 would fill 4,000 of the 4,096 bytes and leave little room for properties.

One size 2 unit has the quota of 15 size 1 units, so the first pattern fits into 8 S2 units and the second into a single one. Check on the pricing page when one S2 unit beats several S1 units.

## Which Azure IoT costs sit outside IoT Hub?

Other services bill for everything after ingestion: stream processing, storage, databases, dashboards and data transfer. IoT Hub adds no charge for [message routing](https://www.m365.fm/community/u/mirko-p/blog/iot-hub-message-routing-vs-event-grid/), so a message sent to three endpoints is billed once. The receiving services may still charge.

Microsoft's bandwidth pricing page sets these rules:

- **Into Azure:** free.
- **Between services in the same region:** no data transfer charge.
- **Between regions:** outbound data is charged; inbound data isn't.
- **Out to the internet:** the first 100 GB per month is free; anything above that is charged.

A pilot can therefore look cheap until a second region receives a copy or a plant pulls raw history back every night. My recommendation: list every data copy with its destination, region, daily volume and a named user.

## How do you reduce Azure IoT Hub costs?

To reduce Azure IoT Hub costs, cut metered messages first, then remove the units you no longer need:

1. **Batch readings into one payload.** Fill messages close to 4 KB, but stay below it with properties included.
2. **Send changes instead of repeats.** A machine state that hasn't changed for an hour doesn't need 3,600 identical messages.
3. **Aggregate before sending.** [Azure IoT Edge](https://www.m365.fm/entity/azure-iot-edge/) can clean and aggregate data locally, so only results go to the cloud. It doesn't work with Basic hubs.
4. **Slow down twin polling.** Query only the properties you need and lengthen the interval.
5. **Use file upload for large files.** The transfer to Azure Storage isn't metered by IoT Hub, though you pay for the storage. A 100 KB waveform as telemetry uses 25 messages.
6. **Lower the units or the size.** Changes such as S2 to S1 are possible without interrupting operations.

Filtering in a routing query only relieves downstream services, because the hub has already metered the message.

## Should you choose the Basic or Standard tier to save money?

The Basic tier is enough when devices only send data to the cloud. It has the same message quota per unit as Standard, but no cloud-to-device messages, no device twins and no IoT Edge.

You can upgrade Basic to Standard, but never downgrade Standard to Basic. See also [Azure IoT Hub vs Event Hubs](https://www.m365.fm/community/u/mirko-p/blog/azure-iot-hub-vs-event-hubs/).

## How do you monitor Azure IoT Hub message usage?

Set an alert on the metric **Total number of messages used** (`dailyMessageQuotaUsed`). It counts today's metered messages and resets at 00:00 UTC. Use the maximum aggregation, since sum isn't supported.

If the hub exceeds its quota, requests can fail with error 403002 (`IotHubQuotaExceeded`) until you add capacity or the next UTC day begins.

Compare the metric with **Telemetry messages sent**. If the quota figure is much higher, look for payloads above 4 KB, twin operations and direct methods. My rule of thumb: alert at 70 percent of the daily quota, and review units after every rollout. For storage and egress, which the hub metric doesn't show, add [Azure cost anomaly alerts](https://www.m365.fm/community/u/mirko-p/blog/azure-cost-anomaly-alerts-budget-action-groups-logic-apps/).

## Sources

- [Azure IoT Hub billing information (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/iot-hub-devguide-pricing)
- [Azure IoT Hub pricing (Microsoft Azure)](https://azure.microsoft.com/en-us/pricing/details/iot-hub/)
- [Choose the right IoT Hub tier and size (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-hub/iot-hub-scaling)
- [Upgrade or resize an IoT hub (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-hub/iot-hub-upgrade)
- [IoT Hub quotas and throttling (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/iot-hub-devguide-quotas-throttling)
- [Create and read IoT Hub messages (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/iot-hub-devguide-messages-construct)
- [Compare message routing and Event Grid for IoT Hub (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/iot-hub-event-grid-routing-comparison)
- [Monitoring data reference for Azure IoT Hub (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-hub/monitor-iot-hub-reference)
- [Troubleshoot Azure IoT Hub error codes (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/troubleshoot-error-codes)
- [What is Azure IoT Edge? (Microsoft Learn)](https://learn.microsoft.com/azure/iot-edge/about-iot-edge)
- [Bandwidth pricing (Microsoft Azure)](https://azure.microsoft.com/en-us/pricing/details/bandwidth/)
