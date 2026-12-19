---
title: "IoT Hub Message Routing vs Event Grid: Which One to Use"
summary: "IoT Hub message routing vs Event Grid: use routing for ordered telemetry streams, Event Grid for device events that must trigger many independent handlers."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [iot-hub-message-routing, azure-event-grid, azure-iot-hub, idempotency, event-driven-architecture]
video: HXko8oYe2YM
video_title: "IoT Hub Message Routing vs Event Grid Why Telemetry and Events Are Not the Same Problem"
video_date: 2026-12-02
keypoints:
  - "IoT Hub message routing maintains the order of messages; Event Grid doesn't guarantee that handlers receive events in the order they occurred."
  - "Paid IoT Hub tiers (S1, S2, S3) allow 10 custom routing endpoints and 100 routes per hub; Event Grid supports 500 endpoints per IoT hub."
  - "Both paths deliver at least once. Undelivered routed messages expire after one hour, undelivered Event Grid events after 24 hours."
  - "Event Grid doesn't support device twin change events or digital twin change events; message routing does."
  - "Telemetry events through Event Grid require valid JSON with contentType application/json and contentEncoding UTF-8."
  - "IoT Hub reports device connection state changes at least 60 seconds apart, so some connect or disconnect changes can be missed."
  - "My rule of thumb: route the stream, publish the change. Telemetry goes through message routing, lifecycle notices go through Event Grid."
faq:
  - q: "Can I use IoT Hub message routing and Event Grid at the same time?"
    a: "Yes. Both work on the same hub, and the Basic and Standard tiers support both. When you subscribe to telemetry events, IoT Hub creates a default route called RouteToEventGrid, so the Event Grid telemetry path also counts against your routing setup."
  - q: "Does IoT Hub message routing cost extra?"
    a: "No. Microsoft states there is no separate charge for message routing; only telemetry ingress into IoT Hub is billed, even if one message goes to three endpoints. Event Grid has no IoT Hub charge, but Event Grid bills its own operations beyond a monthly free allowance."
  - q: "Why do I get two DeviceConnected events without a DeviceDisconnected in between?"
    a: "IoT Hub tries to report every connection state change, but only guarantees changes that are at least 60 seconds apart. Short drops can be missed, which produces repeated connect events. Treat the event as a prompt to check current state, not as the full history."
  - q: "Which devices trigger DeviceConnected and DeviceDisconnected events?"
    a: "Devices that connect over MQTT or AMQP, including over WebSockets. Devices that only use HTTPS don't trigger connection state notifications, so an HTTPS-only gateway needs a different health signal."
  - q: "Can I filter which telemetry reaches Event Grid?"
    a: "Yes. Event Grid filters on event type, subject prefix or suffix, and data content. To filter telemetry before IoT Hub publishes it, edit the RouteToEventGrid routing query, which can test message properties, body and device twin."
---

IoT Hub message routing vs Event Grid comes down to the job: message routing moves an ordered stream of device telemetry to storage and streaming endpoints, while Event Grid pushes discrete device events, such as created or disconnected, to many independent handlers. Use routing to keep a production record. Use Event Grid when a change must start work somewhere else.

Both features live on the same IoT hub and both can carry telemetry, which is why teams mix them up. The difference shows up downstream, in ordering, endpoint types and what a handler is allowed to conclude.

## What is the difference between IoT Hub message routing and Event Grid?

Message routing is a stream path; Event Grid is a notification path. Routing evaluates each device-to-cloud message against route queries and delivers it in order to endpoints like Event Hubs or Storage. Event Grid publishes IoT Hub events to subscribers, which react independently.

**IoT Hub message routing** sends device-to-cloud messages and selected non-telemetry sources (device twin changes, device lifecycle, connection state and digital twin changes) to endpoints. A route query can test application properties, system properties, message body, twin tags and twin properties. Supported endpoints include Event Hubs, Storage containers, Service Bus queues and topics, Azure Cosmos DB and Microsoft Fabric eventstreams (preview). For a deeper look at the streaming side, see [Azure Event Hubs scaling with partitions and throughput units](https://www.m365.fm/community/u/mirko-p/blog/azure-event-hubs-scaling-partitions-throughput-units/).

**IoT Hub's Event Grid integration** publishes five event types: `DeviceCreated`, `DeviceDeleted`, `DeviceConnected`, `DeviceDisconnected` and `DeviceTelemetry`. The subject has the format `devices/{deviceId}`, so subscriptions can filter by device ID prefix or suffix. Handlers include Azure Functions, Logic Apps, Power Automate, Automation, Storage queues and webhooks. The basics of topics and subscriptions are covered in [What Is Azure Event Grid?](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-event-grid/).

## IoT Hub message routing vs Event Grid: side-by-side comparison

The short version: message routing keeps order and supports twin change events, while Event Grid fans out to more endpoints and keeps undelivered events longer (24 hours vs. 1 hour). The table uses Microsoft Learn's documented values.

| Criterion | IoT Hub message routing | Event Grid integration |
|---|---|---|
| Main job | Ordered telemetry stream | Fan-out of device events |
| Ordering | Maintains order | No order guarantee |
| Delivery | At least once per route | At least once per subscription |
| Expiry if undelivered | 1 hour | 24 hours |
| Endpoints | 10 custom endpoints, 100 routes (S1–S3) | 500 endpoints per IoT hub |
| Twin change events | Yes | No |
| Filtering | Properties, body, twin tags and properties | Event type, subject, data content |
| Extra charge | None, only ingress is billed | Event Grid operations |
| Max message size | 256 KB | 256 KB |

My recommendation: if the answer to "does order matter?" is yes, the decision is already made. Microsoft explicitly recommends message routing when absolute order matters or a consumer needs a trustworthy unique message identifier.

## When should you use IoT Hub message routing?

Use message routing for telemetry that several consumers need to read, replay or analyze later. Temperature, vibration, cycle counts and run states only make sense as a sequence.

Typical patterns:

- **Route to Event Hubs** so near-real-time processing and data engineering read the same stream through separate consumer groups without blocking each other.
- **Route to Storage** to keep a raw copy close to what the device sent, including device ID, source timestamp and the properties that controlled routing.
- **Route to a Fabric eventstream** (preview) when the prepared data belongs in Microsoft Fabric Real-Time Intelligence.

Watch the built-in endpoint. Once you create any route, data stops flowing to the built-in endpoint unless you also create a route to it. If the fallback route is enabled, it sends only the messages that match no route query to the built-in endpoint. My own rule for ordering downstream: keep one asset's messages on a consistent partition key, so a consumer can read them as one sequence.

## When should you use Event Grid for IoT Hub events?

Use Event Grid when a change should start work in several systems that don't share code. A new gateway registration (`DeviceCreated`) can create an asset record, trigger a security check and notify the site team through three separate subscriptions.

Event Grid fits:

- **Lifecycle automation**: provisioning follow-ups on device created or deleted.
- **Connectivity support**: a Function or Logic App investigates `DeviceDisconnected`.
- **Selective telemetry alerts**: a filtered `DeviceTelemetry` event for a defined condition, sent to several handlers.

Telemetry events need discipline. Device messages must be valid JSON with `contentType` set to `application/json` and `contentEncoding` set to `UTF-8`. Without the encoding, IoT Hub writes the body as base64. My rule of thumb: never send all routine telemetry through Event Grid just because it can. Otherwise, every sensor reading becomes a function run with less context than the person who has to act.

## Does Event Grid guarantee the order of IoT Hub events?

Event Grid can deliver events late, out of order or more than once, so a handler must not treat the last event it received as the current truth.

Two documented details make this concrete. First, IoT Hub only guarantees reporting connection state changes that are at least 60 seconds apart, so you can see repeated connect events with no disconnect between them. Second, devices that use only HTTPS don't trigger connection events at all. Microsoft's own tips say to check `eventType` and the topic before processing, and to use the `etag` field to judge whether created or deleted information is up to date.

### How should an Event Grid handler process IoT Hub events?

Build handlers around a current-state check and idempotency (processing the same event twice has the same effect as once):

1. Validate topic, event type and device ID.
2. Store the event ID; skip it if already processed.
3. Read the current device state from the registry before acting.
4. Then record, escalate or close the case.

A `DeviceDisconnected` event means the cloud connection changed. It doesn't prove the machine stopped producing. That conclusion needs machine state and context from systems like the MES or asset model.

## Can you use both message routing and Event Grid together?

Yes, and most industrial designs should. Route the stream, publish the change: telemetry flows through message routing into Event Hubs, Storage or Fabric, while lifecycle and connection events go through Event Grid to the handlers that own each reaction. Note that subscribing to `DeviceTelemetry` creates a route named `RouteToEventGrid`; edit its query to filter telemetry before IoT Hub publishes it. For queue-based follow-up work, [Azure Service Bus queues vs topics](https://www.m365.fm/community/u/mirko-p/blog/azure-service-bus-queues-vs-topics/) helps choose the next hop.

## Sources

- [Compare message routing and Event Grid for IoT Hub (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/iot-hub-event-grid-routing-comparison)
- [Use IoT Hub message routing to send device-to-cloud messages to Azure services (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/iot-hub-devguide-messages-d2c)
- [React to IoT Hub events by using Event Grid to trigger actions (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/iot-hub-event-grid)
- [Choose the right IoT Hub tier and size (Microsoft Learn)](https://learn.microsoft.com/azure/iot-hub/iot-hub-scaling)
- [Entity: IoT Hub message routing](https://www.m365.fm/entity/iot-hub-message-routing/)
