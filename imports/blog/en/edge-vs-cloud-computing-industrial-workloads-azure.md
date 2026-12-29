---
title: "Edge vs Cloud Computing for Industrial Workloads on Azure"
summary: "Edge vs cloud computing in a factory: keep a workload at the edge if a late answer or lost connection stops work. Use the cloud for cross-site analysis."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [edge-computing, azure-iot-operations, azure-iot-edge, industrial-iot, azure-arc, programmable-logic-controller]
video: fMBxnYAFHVw
video_title: "Edge vs Cloud: How to Place Industrial Workloads Correctly"
video_date: 2026-12-21
keypoints:
  - "An industrial workload belongs at the edge if a late answer or a lost connection would stop production or let a defective part pass."
  - "Cloud placement suits industrial workloads that compare lines or plants, need long history, or can wait minutes or longer for a result."
  - "Microsoft names Azure IoT Operations as its primary recommendation for new edge-connected solutions."
  - "Azure IoT Edge 1.6 LTS is supported until November 14, 2028; support for version 1.5 ended on November 10, 2026."
  - "Azure IoT Operations is validated to recover after up to 45 days offline in tested configurations, but its production guidelines name a 72-hour maximum."
  - "Azure IoT Edge keeps undelivered messages for two hours by default, although devices can run offline indefinitely after the first sync."
  - "There is no direct migration path from Azure IoT Edge modules to Azure IoT Operations."
faq:
  - q: "Is edge computing cheaper than cloud computing for a factory?"
    a: "Not automatically. Filtering data locally can reduce bandwidth costs, but every site then needs hardware, patching, monitoring and spare capacity. Compare the cost of moving raw data with the cost of operating edge nodes at all sites, not just at the pilot."
  - q: "Can I train a machine learning model in the cloud and run it at the edge?"
    a: "Yes. Microsoft documents this pattern for Azure IoT Edge, where a model is deployed to the device for local inference. My recommendation: version the model like any other production change, and keep the previous version available on site for a rollback."
  - q: "Do I need Azure Local to run Azure IoT Operations?"
    a: "No. AKS on Azure Local is one supported option. Others include K3s on Ubuntu or Red Hat Enterprise Linux, AKS Edge Essentials on Windows, RKE2, Red Hat OpenShift and vSphere Kubernetes Service. The cluster must be enabled for Azure Arc."
  - q: "Can Azure IoT Operations run on a small gateway?"
    a: "Only if the gateway is fairly powerful. For production, Microsoft lists at least 16 GB of RAM, with 10 GB available to Azure IoT Operations, and 4 vCPUs. The recommended values are 32 GB and 8 vCPUs."
  - q: "Can I move a workload from the cloud to the edge later?"
    a: "Yes, but it is easier if you plan for it. Package the logic in a container, keep its configuration outside the code and define the event format early. Logic built directly on a cloud-only service usually has to be rewritten for the edge."
---

Edge vs cloud computing for industrial workloads comes down to consequences. Run a workload at the edge if a late answer or a lost connection would stop production, damage equipment or let a bad part through. Run it in the cloud if it compares sites, needs long history or can wait. Many factories need both.

## What is the difference between edge and cloud computing in a factory?

Edge computing processes data on site, near the machines. Cloud computing processes it in a remote data center, such as an Azure region. Edge workloads can keep running without internet access; cloud workloads can combine data from every site.

In practice, I use four layers:

- **Controller:** the PLC (programmable logic controller) and the safety system. They run the machine.
- **Edge:** a local server or cluster that collects signals, applies local rules and buffers data.
- **Plant systems:** for example, the manufacturing execution system (MES), which manages orders and production records.
- **Cloud:** shared history, cross-plant analysis and model training.

Red Hat, writing about software-based PLCs, describes cycle times of around 10 milliseconds and says that consistent response matters more than raw speed. An internet connection can't guarantee that. My recommendation: keep emergency stops and interlocks in the controller and its safety system, not in Azure or a general-purpose edge container.

## Edge vs cloud computing: which industrial workloads belong where?

Place each workload by the decision it supports, not by the machine it comes from. The same vibration signal can trigger a local alarm and also feed a monthly comparison in the cloud.

My recommended starting points:

| Workload | Placement | Deciding reason |
|---|---|---|
| Emergency stop, interlock | Controller or safety system | Must work without any network |
| Camera inspection with reject gate | Edge or vision controller | The part moves on if the result is late |
| Operator alarm at the station | Edge | Needed during an internet outage |
| Protocol conversion and filtering | Edge | Machines often can't connect to the cloud directly |
| Shift report for one plant | Edge or cloud | Depends on whether it must work offline |
| Comparison of several plants | Cloud | Needs data from all sites |
| Model training on long history | Cloud | Needs scalable compute, not a fast answer |

Rockwell Automation draws a similar line and calls the cloud a poor fit where connectivity is missing or intermittent.

## How do you decide between edge and cloud?

Answer six questions about each workload before you compare products:

1. **Deadline:** What happens if the answer is late?
2. **Outage:** Must it keep running without internet access? If so, it needs local compute, local data and a defined fallback.
3. **Data volume:** Must the raw data move, or is a calculated value enough?
4. **Scope:** Is the decision about one machine, one plant or several plants?
5. **Context:** Does it need order or recipe data? For an edge workload, copy that data to the site in advance.
6. **Risk:** Who approves a rule change, and who can trace it later?

My rule of thumb: either of the first two questions can force a workload to the edge. Measure the deadline from the physical event to the confirmed action, and use the slowest case.

## Azure IoT Edge vs Azure IoT Operations: which should you use?

For new edge-connected solutions, Microsoft's primary recommendation is Azure IoT Operations. [Azure IoT Edge](https://www.m365.fm/entity/azure-iot-edge/) remains supported and can suit single devices that you already manage through IoT Hub.

| | Azure IoT Edge | Azure IoT Operations |
|---|---|---|
| What it is | Device-focused container runtime | Data plane on Arc-enabled Kubernetes |
| Managed through | Azure IoT Hub | Azure Arc |
| Typical fit (my assessment) | Single gateways, existing IoT Hub setups | Plant-level platform with many assets |
| Production minimum | Depends on your modules | 16 GB RAM, 4 vCPUs |
| Offline | Indefinitely after the first sync, limited by message lifetime and disk | Recovery validated after up to 45 days in tested configurations; production guidelines say 72 hours |

Two details affect the choice:

- **There is no direct migration path.** The architectures are fundamentally different, so IoT Edge modules can't simply be moved to [Azure IoT Operations](https://www.m365.fm/entity/azure-iot-operations/).
- **IoT Edge versions expire.** Support for 1.5 LTS ended on November 10, 2026. Version 1.6 LTS is supported until November 14, 2028.

If your devices can reach the internet directly and speak MQTT, AMQP or HTTP, you may not need an edge platform. Start with [IoT Hub or Event Hubs](https://www.m365.fm/community/u/mirko-p/blog/azure-iot-hub-vs-event-hubs/). For local virtual machines, see [how Azure Local differs from Azure Arc](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-local-vs-azure-arc/).

## What happens at the edge when the connection fails?

Local processing can continue, but neither product keeps every message by default. Your data is only as safe as your buffer settings.

**Azure IoT Edge** stores outgoing messages until the device reconnects. By default, they expire after two hours (7,200 seconds) unless you raise that value and provide enough disk space.

**Azure IoT Operations** queues undelivered messages in its MQTT broker and retries until they are delivered, expire or hit a configured limit. By default, that queue is held only in memory. If data must survive a restart, enable broker persistence, including for subscriber queues, and disk persistence for the data flow.

Microsoft's offline limits for Azure IoT Operations differ by page. The offline planning page gives a 45-day recovery window. The production guidelines, which I last checked in an October 2026 version, give a maximum of 72 hours. The 45-day figure describes recovery after reconnection, tested on single-node K3s clusters; local processing was tested through a 7-day outage. Microsoft says it doesn't guarantee uninterrupted operation or zero data loss. My recommendation: plan for 72 hours, and go beyond that only after testing your own setup.

While offline, you also can't change assets through Azure or sync new secrets.

To estimate storage, multiply message rate, average message size and outage length, then add headroom. For example, 500 messages per second at 1 KB each produce about 130 GB in 72 hours.

Before going live, disconnect a test site on purpose and check how long the buffer lasts.

## What are common mistakes when placing industrial workloads?

Check for these three first:

- **Sending all raw data to the cloud.** Microsoft's IoT Edge guidance suggests cleaning and aggregating data locally to reduce bandwidth costs.
- **Letting the cloud write directly to machines.** A cloud service can propose a new threshold. A local, approved process should apply it.
- **Leaving ownership open.** Decide who patches the edge cluster, renews certificates and answers the alarm at night.

Start with one line and three workloads: one clear edge case, one clear cloud case and one your team disagrees about.

## Sources

- [Introduction to Azure IoT (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot/iot-introduction)
- [What is Azure IoT Operations? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations)
- [Azure IoT Operations deployment overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/deploy-iot-ops/overview-deploy)
- [Plan for offline operation and recovery (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/deployment-plan/deployment-planning-offline-operation)
- [Production deployment guidelines (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/deploy-iot-ops/concept-production-guidelines)
- [Azure IoT Operations versions, support, and licensing (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/overview-support)
- [Configure data buffering and disk persistence for data flows (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/howto-configure-disk-persistence)
- [Azure IoT Operations FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/troubleshoot/iot-operations-faq)
- [What is Azure IoT Edge? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-edge/about-iot-edge)
- [Azure IoT Edge offline capabilities (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-edge/offline-capabilities)
- [Azure IoT Edge version history (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-edge/version-history)
- [Get started with IoT architecture design (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/guide/iot/iot-get-started)
- [Introduction to software-defined PLCs (Red Hat)](https://www.redhat.com/en/blog/software-defined-programmable-logic-controller-introduction)
- [Industrial Transformation, the Cloud and the Edge (Rockwell Automation)](https://www.rockwellautomation.com/en-in/company/news/blogs/cloud-edge-analytics.html)
