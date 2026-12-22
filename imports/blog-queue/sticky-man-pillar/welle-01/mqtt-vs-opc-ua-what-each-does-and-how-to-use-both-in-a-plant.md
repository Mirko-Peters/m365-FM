---
title: "MQTT vs OPC UA: What Each Does and How to Use Both in a Plant"
summary: "MQTT vs OPC UA in manufacturing is not either-or: OPC UA describes machine data at the source, MQTT sends events to many consumers. See how to combine them and which Azure IoT Operations and Microsoft Fabric limits apply."
status: review
publish: false
author: mirko-p
date: 2026-12-22
render: v2
topics: [mqtt, opc-ua, unified-namespace, sparkplug-b, azure-iot-operations, fabric-real-time-intelligence, isa-95, industrial-iot, message-broker, edge-gateway]
video: 6rpROFFTNF4
video_title: "MQTT vs OPC UA: Why You Need Both for Smart Manufacturing"
video_date: 2026-11-24
keypoints:
  - "OPC UA describes machine data at the source (objects, types, methods, events, X.509 security). MQTT carries messages from publishers to subscribers through a broker."
  - "MQTT defines quality of service (QoS) levels 0, 1 and 2. The Azure IoT Operations MQTT broker supports only QoS 0 and 1, per Microsoft Learn (page updated 2026-07-31)."
  - "A broker does not define what a payload means. Topics, an event contract and a stable asset ID need an owner, or every consumer rebuilds the meaning."
  - "Microsoft's unified namespace guidance (updated 2026-07-31): lowercase topics, usually five to seven levels, and no mutable metadata such as firmware version, owner or shift in the topic path."
  - "Azure IoT Operations offline: production guidelines (updated 2026-09-03) say a maximum of 72 hours; offline planning (updated 2026-11-21) validates recovery after up to 45 days, single-node only."
  - "OPC UA Part 14 maps publish/subscribe to MQTT 3.1.1 and 5.0 with JSON or binary UADP encoding. Transport Layer Security (TLS) is the primary message security, and end-to-end security needs UADP."
faq:
  - q: "Is MQTT or OPC UA better for smart manufacturing?"
    a: "Neither, because they solve different jobs. OPC UA describes a machine's data with structure, types and quality. MQTT distributes messages to many subscribers through a broker. One workable design reads the machine over OPC UA at the edge and publishes selected events over MQTT."
  - q: "Can OPC UA run over MQTT?"
    a: "Yes. OPC UA Part 14 (OPC 10000-14) defines a publish/subscribe mapping to MQTT 3.1.1 and 5.0, with JSON or binary UADP message encoding. In practice, test support on your devices, broker and consumers. A classic OPC UA client at the edge that publishes to MQTT is an alternative."
  - q: "What is the difference between MQTT and Sparkplug B?"
    a: "MQTT is the transport. Sparkplug B adds rules on top of it: a fixed topic namespace, a Protocol Buffers payload, and birth and death messages that tell consumers when an edge node appears or disappears. It does not replace the information model of an OPC UA server."
  - q: "What is a unified namespace (UNS) in manufacturing?"
    a: "Microsoft Learn (unified namespace guidance, updated 2026-07-31) describes it as one hierarchical, human-readable view of operational data on a message bus, often organized by the ISA-95 plant hierarchy. My view: it is not a master system, because production, business and maintenance systems keep owning their records."
  - q: "How should I structure MQTT topics for a plant?"
    a: "Microsoft Learn (unified namespace guidance, updated 2026-07-31) suggests lowercase identifiers, usually five to seven levels, and no mutable metadata such as firmware version, owner or shift in the path. My rule: treat work order and product the same way and keep them in the payload."
  - q: "How long can Azure IoT Operations run offline?"
    a: "Microsoft's docs give two figures that describe different things. The production guidelines (updated 2026-09-03) say a maximum of 72 hours, while the offline planning page (updated 2026-11-21) validates recovery after up to 45 days without cloud connectivity on single-node K3s (lightweight Kubernetes) only, with no guarantee of complete message retention. Microsoft does not reconcile the two. My rule: plan for 72 hours and test longer outages yourself."
---

MQTT vs OPC UA is not an either-or choice in manufacturing, because they solve different jobs. [OPC Unified Architecture (OPC UA)](https://www.m365.fm/entity/opc-ua/) describes machine data at the source, with structure, data types, units, quality and a security model; [MQTT](https://www.m365.fm/entity/mqtt/), a publish/subscribe messaging protocol, moves messages from a publisher to many subscribers through a [broker](https://www.m365.fm/entity/message-broker/). One workable design reads the machine over OPC UA and distributes selected events over MQTT under a contract that someone owns.

The companion video covers the same architecture: [MQTT vs OPC UA: Why You Need Both for Smart Manufacturing](https://www.youtube.com/watch?v=6rpROFFTNF4). Each Microsoft Learn page below is cited with the last-updated date it showed when I read it. For the wider picture, see [What is a smart factory?](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-smart-factory-explained/).

## What is the difference between MQTT and OPC UA?

OPC UA defines what machine data means; MQTT defines how a message reaches its subscribers. The [OPC Foundation](https://opcfoundation.org/about/opc-technologies/opc-ua/) describes OPC UA as a platform-independent, service-oriented architecture: a client can browse a server, read and write data and call methods. Per [mqtt.org](https://mqtt.org/), MQTT is an OASIS (Organization for the Advancement of Structured Information Standards) standard and a lightweight publish/subscribe transport. The [OASIS MQTT 5.0 specification](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html) leaves the payload to the application.

| | OPC UA | MQTT |
|---|---|---|
| Main job | Describe and expose machine data at the source | Distribute messages to many receivers |
| Pattern | Client/server, plus publish/subscribe (PubSub) | Publish/subscribe through a broker |
| Meaning of data | Information model: objects, variables, types, methods, events | None defined: the payload is application specific |

An illustrative case, not a measured one: a [manufacturing execution system (MES)](https://www.m365.fm/entity/manufacturing-execution-system/) and the human-machine interface (HMI) can report different good-part counts, and only a shared definition settles which count an [overall equipment effectiveness (OEE)](https://www.m365.fm/entity/oee/) report uses.

## What does OPC UA give you at the machine?

OPC UA gives you a self-describing information model, services to browse, read, write, subscribe and call methods, and a built-in security model. According to the OPC Foundation, the security part covers encryption, message signing, [X.509 certificates](https://www.m365.fm/entity/x509-certificate/) for each client and server, user authentication and audit logging. [Companion specifications](https://opcfoundation.org/about/opc-technologies/opc-ua/ua-companion-specifications/) add industry-standard models.

In my experience, what you get depends on the server: some expose a designed machine model, others a thin tag tree, and both claim OPC UA support. My rule of thumb: browse the server before you promise semantic interoperability, and check for a unit, a source timestamp and a status code.

## What does MQTT give you, and what does it leave open?

MQTT gives you decoupling: a publisher sends to a topic, subscribers choose what they receive and a broker routes. It leaves open what a payload means, how topics are named and who owns the contract. The OASIS MQTT 5.0 specification defines three levels of [quality of service](https://www.m365.fm/entity/mqtt-quality-of-service/) (QoS): QoS 0 is at most once (loss can occur), QoS 1 is at least once (duplicates can occur) and QoS 2 is exactly once.

QoS applies per hop (specification section 4.3): publisher to broker, broker to subscriber. My rule: add an event ID or sequence number even with QoS 2, because a restarted gateway can send the same event again.

A **retained message** is stored per topic and sent to new subscribers, but it stays until replaced or cleared, so a retained "running" can outlive a failed gateway. My rule: pair retained state with a **will message** (which the broker publishes when a connection closes abnormally) or a status topic, plus a timestamp and a heartbeat, because an unchanged value and a dead connection look the same.

The [MQTT feature support page](https://learn.microsoft.com/en-us/azure/iot-operations/reference/mqtt-support) (updated 2026-07-31) says the [Azure IoT Operations](https://www.m365.fm/entity/azure-iot-operations/) broker supports MQTT 3.1.1 and 5.0, QoS 0 and 1, retained messages, will messages and persistent sessions, and rejects QoS 2 publishes. It queues QoS 1 messages for offline persistent sessions, so subscribe at QoS 1.

## Why does direct OPC UA client/server stop scaling?

Direct client/server stops scaling because every consuming application opens its own session and subscriptions on the machine's OPC UA server, so load and trust setup grow with each new consumer. Microsoft's [OPC UA connector](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/overview-opc-ua-connector) (updated 2026-09-08) documents how sessions are counted: it creates a session for each configured asset, or one per endpoint if the shared flag is set, and a separate subscription for each 1,000 data points. The table assumes one asset per machine or the shared flag.

| Design (illustrative, assumed numbers: 12 machines, 5 consumers, one asset per machine) | Sessions on machine servers | Effect of a 6th consumer |
|---|---|---|
| Every consumer connects directly | 12 × 5 = 60 | 12 more sessions and trust setups |
| One edge connector, one session per machine, consumers use a broker | 12 | 1 more broker connection |

Assume 20 changing values per second on each of 12 machines, 240 per second in total. Five direct consumers make the machine servers carry 5 × 240 = 1,200 values per second, one connector only 240, and the broker carries the fan-out. Per day, one message per value (no batching) gives 20,736,000 messages, and one batched message per machine and second gives 1,036,800. At an assumed 80 bytes per value both carry about 1.7 GB per day, so batching cuts message count, not payload.

## How do you design topics, payloads and a unified namespace?

Use the topic only for routing and carry the meaning in a versioned payload contract, with topics arranged in a shallow hierarchy, often following [ISA-95](https://www.m365.fm/entity/isa-95/), the International Society of Automation (ISA) standard for integrating enterprise and control systems. Microsoft's [unified namespace guidance](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-build-unified-namespace) (updated 2026-07-31) describes a [unified namespace (UNS)](https://www.m365.fm/entity/unified-namespace/) as one hierarchical, human-readable view of operational data on a message bus, often organized by the ISA-95 hierarchy. It suggests lowercase, hyphen-separated identifiers, usually five to seven levels, no mutable metadata such as firmware version, owner or shift in the path, and a separate `cmd/` branch for commands.

Take the topic `acme/stuttgart/packaging/line-2/fillers/filler-04/state`. In Microsoft's ISA-95-style pattern `enterprise/site/area/line/asset-type` it reads enterprise `acme`, site `stuttgart`, area `packaging`, line `line-2`, asset type `fillers`, the asset `filler-04` one level below, and `state` as the event family, seven levels in total. My rule: treat work order and product like Microsoft's examples of mutable metadata and keep them in the payload, and drop levels nobody maintains. The contract fields:

| Field (my suggested contract, not a standard) | Example | Why it is there |
|---|---|---|
| `asset_id` | `ast-00417` | Stable identity: a registry maps it to `filler-04` |
| `event_type`, `contract_version` | `machine-state`, `1.2` | Lets consumers pick the right parser |
| `source_time` | `2026-12-22T06:14:03.250Z` | When the machine observed it |
| `state` | `blocked` | Normalized value, raw code kept next to it |
| `quality`, `unit` | `good`, `bar` | Source status and, for numeric values, the unit |

I would quarantine messages with a missing asset ID or a bad timestamp in a named consumer after step 3 of the chain below, not in the data flow. My view: a namespace is not a master system, and the MES still owns production confirmations.

## Where do Sparkplug B and OPC UA PubSub over MQTT fit?

[Sparkplug B](https://www.m365.fm/entity/sparkplug-b/) is a convention layer on MQTT for topics, payload and session state. In Sparkplug B, N means edge node and D means device, so NBIRTH is an edge node's birth certificate and DCMD a command to a device, while DATA carries values and CMD commands (specification section 4.1.3). OPC UA PubSub is OPC UA's own publish/subscribe mapping, which can use MQTT as its transport.

| | MQTT alone | Sparkplug B (Eclipse Sparkplug 3.0) | OPC UA PubSub over MQTT (Part 14) |
|---|---|---|---|
| Topic structure | You design it | `spBv1.0/group_id/message_type/edge_node_id/[device_id]` | `prefix/encoding/message type/publisher ID`, default prefix `opcua` |
| Payload | Application specific | Protocol Buffers | JSON or binary UADP encoding |
| QoS | 0, 1 or 2 | NBIRTH, NDATA and DDATA use QoS 0, retain false | ExactlyOnce maps to QoS 2, which the Azure IoT Operations broker rejects (Microsoft, 2026-07-31) |
| Lifecycle | Will message, retained message | NDEATH is the will message, the edge node publishes DDEATH, clean sessions only | Status topic level lets subscribers detect publishers that come online or disappear (section 7.3.4.7.1) |

Where aliases are used, birth messages carry name and alias, data messages only the alias. NBIRTH is not retained. A host application can request a new birth with the Node Control/Rebirth metric (section 4.2.1). In my reading, a late-starting consumer needs that birth before it can name alias-only data. Sparkplug requires clean sessions (section 2.5), so the broker's persistent-session queue does not apply to it.

My view on Sparkplug B and an ISA-95 namespace: the topic layout is fixed and the payload is binary, with any plant hierarchy squeezed into group ID, edge node ID and metric names, so it cannot also be your readable ISA-95 tree. Either run it between [edge gateways](https://www.m365.fm/entity/edge-gateway/) and the broker and republish normalized events into your own namespace, or skip it.

OPC UA Part 14 (OPC 10000-14, section 7.3) notes that MQTT 3.1.1 cannot signal the encoding, while MQTT 5.0 adds encoding and message type to the message. Transport Layer Security (TLS) is the primary message security, with end-to-end security only through UADP.

The connector page (updated 2026-09-08) describes the output in OPC UA PubSub format, but its sample is flat JSON per tag, so test whether a standard PubSub subscriber can decode it. My view: use native PubSub over MQTT only when machines, broker and consumers all support it, and in a mixed plant start with a classic OPC UA client at the edge feeding a governed MQTT contract.

## Which pattern should you choose, and what do you do first?

My rule of thumb: use OPC UA at the edge to read the machine and MQTT to distribute events, add Sparkplug B only where several gateway vendors need one lifecycle convention, and native PubSub only where machines, broker and consumers all support it. Consumer count decides rows 1 and 2, device capability row 3, vendor mix row 4 and PubSub support row 5.

| Situation | Pattern |
|---|---|
| One or two consumers, one site, usable OPC UA model | Direct OPC UA client/server |
| Three or more independent consumers, or a consumer outside the plant network | OPC UA at the edge plus an MQTT broker with a governed contract |
| Devices that already publish MQTT and need no machine model | MQTT alone, add OPC UA only where you need types or methods |
| Several gateway vendors need one lifecycle convention | Sparkplug B on MQTT |
| Not every machine, broker and consumer supports PubSub | OPC UA client at the edge, MQTT contract on top |

For a mixed legacy fleet, see [where to start without replacing your MES](https://www.m365.fm/community/u/mirko-p/blog/shop-floor-digitalization-without-replacing-mes/). My suggested first project:

1. Pick one production question someone can check, such as whether maintenance sees a stop event, and name an owner for each contract field.
2. Connect one OPC UA source, select only the nodes that question needs and map them to one MQTT event family.
3. Restrict who may publish and subscribe, send it to one consumer and check that its owner can explain every field without opening the programmable logic controller ([PLC](https://www.m365.fm/entity/programmable-logic-controller/)) project.

The Azure IoT Operations broker overview (updated 2026-08-04) describes chain replication and a cardinality setting. My rules for placement: one broker per site that keeps working when the WAN fails, bridged upward and run as critical infrastructure; OT-to-IT connections outbound, with no inbound rule from IT to a PLC.

## What do Azure IoT Operations and Microsoft Fabric cover, and what is their status?

Azure IoT Operations is the edge layer (MQTT broker, OPC UA connector, data flows) and [Microsoft Fabric Real-Time Intelligence](https://www.m365.fm/entity/fabric-real-time-intelligence/) is the cloud layer that receives the events through an [eventstream](https://www.m365.fm/entity/eventstream/). Per the [support page](https://learn.microsoft.com/en-us/azure/iot-operations/overview-support) (updated 2026-06-04), versions 1.4.x, 1.3.x and 1.2.x are generally available (GA). The [Azure IoT Operations overview](https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations) (updated 2026-11-19) describes modular services on [Azure Arc](https://www.m365.fm/entity/azure-arc/)-enabled Kubernetes clusters.

The chain from machine to cloud, with documented behavior marked "Docs" and my design marked "Design":

1. **OPC UA server on the machine.** Docs: exposes nodes.
2. **OPC UA connector.** Docs: reads configured data points and publishes JSON to broker topics.
3. **MQTT broker with the namespace.** Docs: QoS 0 and 1, authentication per listener. Design: the ISA-95-style topic tree.
4. **Data flow.** Docs: [data flows](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/overview-dataflow) (updated 2026-07-15) can rename, convert units and add reference data, and the namespace guidance (updated 2026-07-31) shows renaming `$metadata.topic` into a payload field. Design: `asset_id` and `unit` from reference data; `source_time` and `quality` only if the connector JSON contains them.
5. **Eventstream in Fabric.** Docs: the [Real-Time Intelligence endpoint](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/howto-configure-fabric-real-time-intelligence) (updated 2026-08-25) sends data to an eventstream custom endpoint, using connection details compatible with Apache Kafka clients.

Documented Azure IoT Operations and Fabric eventstream limits:

| Item | Value | Microsoft Learn page (updated) |
|---|---|---|
| Azure IoT Operations offline maximum | 72 hours | Production guidelines (2026-09-03) |
| Offline recovery | Validated after up to 45 days without cloud connectivity, single-node K3s (lightweight Kubernetes) only, no guarantee of complete retention | Offline planning (2026-11-21) |
| Eventstream | 1 MB message size, 90-day retention, at-least-once delivery | [Eventstreams overview](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview) (2026-09-02) |
| Azure IoT Operations Essentials | From version 1.5.x (2610), single-node only, no OPC UA connector | Overview (2026-11-19) |

The overview (updated 2026-11-19) calls the existing offering Azure IoT Operations Standard. Essentials rules out an OPC UA chain.

The [production guidelines](https://learn.microsoft.com/en-us/azure/iot-operations/deploy-iot-ops/concept-production-guidelines) (updated 2026-09-03) recommend multi-node clusters. The [offline planning page](https://learn.microsoft.com/en-us/azure/iot-operations/deployment-plan/deployment-planning-offline-operation) (updated 2026-11-21) describes recovery after up to 45 days from individual tests, and Microsoft does not reconcile this with the 72 hours. The page warns that a persistent volume alone does not guarantee queued messages survive a broker restart. My planning rule: plan for 72 hours until you have tested a longer outage on your own hardware.

Fabric's own eventstream MQTT source is in preview (eventstreams overview, updated 2026-09-02); the chain in step 5 uses the custom endpoint instead.

**What the documentation does not say.** The support page (updated 2026-06-04) lists versions 1.4.x, 1.3.x and 1.2.x, while the overview (updated 2026-11-19) already refers to version 1.5.x (2610), which the support table does not list. The pages for the MQTT broker (2026-08-04), the OPC UA connector (2026-09-08), the data flows (2026-07-15) and the Fabric endpoint (2026-08-25) carry no preview or GA label, and the overview does not say whether Essentials is GA or preview.

## How do you secure OPC UA and MQTT from machine to cloud?

Secure the path in three places: application certificates between machine and connector, authenticated clients at the MQTT broker, and a scoped identity for the cloud endpoint. For OPC UA, Microsoft's [certificate page](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-configure-opc-ua-certificates-infrastructure) (updated 2026-05-27) says production needs enterprise-grade certificates, and the 2048-bit minimum and SHA-1 rejection defaults should be relaxed only in test or QA. The connector overview (updated 2026-09-08) allows anonymous access only "for testing purposes", and the production guidelines (updated 2026-09-03) say not to use no-auth. My rule: switch off server endpoints without security (mode None), require signing and encryption, and do not auto-accept untrusted certificates.

For MQTT, the production guidelines (updated 2026-09-03) recommend X.509 certificates or Kubernetes service account tokens for broker authentication, TLS on listeners and an enterprise [public key infrastructure (PKI)](https://www.m365.fm/entity/public-key-infrastructure/). The broker overview (updated 2026-08-04) says each listener port can have its own authentication and authorization resources. My rule: TLS alone does not decide who may publish commands, so give every connector and workload its own identity.

For Fabric, the endpoint page (updated 2026-08-25) lists a managed identity with Contributor or higher on the workspace, or Simple Authentication and Security Layer (SASL) with the user name `$ConnectionString`.

## What goes wrong when plants combine MQTT and OPC UA?

My view: three mistakes tend to survive the pilot and become the production architecture.

- **Publishing every raw tag** forces consumers to rebuild meaning later.
- **Treating the topic as the data model** breaks subscriptions when order numbers in the path change.
- **Keeping pilot shortcuts** such as shared accounts, anonymous access and a single node without a buffer policy hides who published what and lets the first long outage decide what is lost.

Keep control logic, interlocks and safety functions in the controller: a broker is not a safety device.

## Related guides

- [Smart factory technologies starter guide](https://www.m365.fm/community/u/mirko-p/blog/smart-factory-technologies-starter-guide/): the wider technology map.
- [How to integrate MES with enterprise resource planning (ERP)](https://www.m365.fm/community/u/mirko-p/blog/how-to-integrate-mes-with-erp/): who owns which record.
- [Shop floor digitalization without replacing your MES](https://www.m365.fm/community/u/mirko-p/blog/shop-floor-digitalization-without-replacing-mes/): older machines without a new MES.
- [Fabric Real-Time Intelligence explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/): the cloud side.
- [Get started with eventstreams](https://www.m365.fm/community/u/mirko-p/blog/get-started-with-eventstreams-fabric-real-time-intelligence/): receiving edge data.

## Sources

- https://opcfoundation.org/about/opc-technologies/opc-ua/
- https://opcfoundation.org/about/opc-technologies/opc-ua/ua-companion-specifications/
- https://reference.opcfoundation.org/specs/OPC-10000-14/7.3
- https://mqtt.org/
- https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html
- https://sparkplug.eclipse.org/specification/version/3.0/documents/sparkplug-specification-3.0.0.pdf
- https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard
- https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations
- https://learn.microsoft.com/en-us/azure/iot-operations/overview-support
- https://learn.microsoft.com/en-us/azure/iot-operations/manage-mqtt-broker/overview-broker
- https://learn.microsoft.com/en-us/azure/iot-operations/reference/mqtt-support
- https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/overview-opc-ua-connector
- https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-configure-opc-ua-certificates-infrastructure
- https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-build-unified-namespace
- https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/overview-dataflow
- https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/howto-configure-fabric-real-time-intelligence
- https://learn.microsoft.com/en-us/azure/iot-operations/deploy-iot-ops/concept-production-guidelines
- https://learn.microsoft.com/en-us/azure/iot-operations/deployment-plan/deployment-planning-offline-operation
- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview
