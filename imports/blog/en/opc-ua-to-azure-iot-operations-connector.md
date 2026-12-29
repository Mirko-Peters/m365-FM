---
title: "OPC UA to Azure: How to Connect Servers with IoT Operations"
summary: "OPC UA to Azure works through the Azure IoT Operations connector: add a device, exchange certificates, map node IDs to an asset, then add a data flow."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [azure-iot-operations, opc-ua, azure-arc, azure-device-registry, industrial-iot, manufacturing-execution-system]
video: s0ByLJn2Qmk
video_title: "Why Connectivity Isn't Integration: The Manufacturing Data Gap"
video_date: 2026-12-21
keypoints:
  - "The connector for OPC UA reads servers from inside the plant and publishes JSON to the local MQTT broker. A separate data flow sends the data to Azure."
  - "Azure IoT Operations Essentials, introduced with version 1.5.x (2610), doesn't support the OPC UA connector. You need Azure IoT Operations Standard."
  - "Certificate trust must work in both directions: the connector trusts the OPC UA server, and the server trusts the connector."
  - "By default, a message contains only values that changed since the previous message, and key frames are disabled."
  - "The connector opens one OPC UA session per asset by default. Shared mode uses one session per endpoint."
  - "Microsoft's sample messages carry a source timestamp and a value per data point, but no unit, work order or quality status."
faq:
  - q: "Can the connector write values back to an OPC UA server?"
    a: "Yes. The connector subscribes to an MQTT topic for write requests, checks that the data points exist in the dataset, writes the values and reports success or failure. My recommendation: start read-only and agree with the automation team who may write what before you allow it."
  - q: "Do I need to open an inbound firewall port from Azure to the machine?"
    a: "Not for the OPC UA connection itself. The connector runs on your edge cluster and acts as the client, so the cluster must reach the server's endpoint inside the plant. The data flow then sends data from the cluster to the cloud endpoint. Check Microsoft's network requirements for Azure Arc separately."
  - q: "Can I test the connector without a real machine?"
    a: "Yes. Microsoft's tutorial uses the OPC PLC simulator, which runs in the cluster and exposes sample nodes such as a simulated temperature. It is a good way to practice certificates, assets and topics before you touch production equipment."
  - q: "What happens when the connection to the OPC UA server drops?"
    a: "The connector reconnects automatically. For redundancy you can enable high availability, which runs an active and a passive connector instance and doubles the connector's compute, memory and session use. Data can still be lost if the server's queue can't hold all samples during the failover."
  - q: "What changed for OPC UA message consumers in version 2610?"
    a: "Optional OPC UA conformance metadata and message diagnostics are now disabled by default, and the uuid user property was removed. Consumers must read aioassetref instead. To restore the earlier metadata, set opcUaConformance and messageDiagnostics to true in the dataset configuration."
---

To bring OPC UA to Azure, run Azure IoT Operations on an Arc-enabled Kubernetes cluster in the plant. Its connector for OPC UA reads the nodes you select and publishes them to a local MQTT broker, and a data flow forwards them to the cloud. Work orders, units and shared asset IDs still have to be added.

## How does the OPC UA to Azure connection work?

The connection has two hops: OPC UA server to local broker, then local broker to Azure.

1. **OPC UA server:** the machine or gateway exposes values as nodes, each with a node ID.
2. **Connector for OPC UA:** a client inside the cluster that subscribes to those nodes and publishes their values as JSON.
3. **MQTT broker:** the local hub in [Azure IoT Operations](https://www.m365.fm/entity/azure-iot-operations/).
4. **Data flow:** a route that can filter, transform and enrich messages before sending them on.

A **device** holds the connection to the server through an inbound endpoint. An **asset** describes the machine or component. A **data point** maps one node ID to a readable name. Assets are registered in [Azure Device Registry](https://www.m365.fm/entity/azure-device-registry/).

## What do you need before you connect an OPC UA server?

You need Azure IoT Operations Standard, a supported Kubernetes cluster connected through [Azure Arc](https://www.m365.fm/entity/azure-arc/), and an OPC UA server that the cluster can reach.

- **The right SKU.** The Essentials edition, introduced with version 1.5.x (2610), doesn't support the OPC UA connector.
- **A supported cluster.** Generally available options include K3s on Ubuntu, AKS Edge Essentials and AKS on Azure Local.
- **The connector itself.** Add this optional component on the instance's **Overview** page in the Azure portal. An administrator must also configure its connector template.
- **Permissions.** The operations experience, the web UI for this work, needs a Microsoft Entra ID account with at least Contributor on the resource group. Managing secrets also takes Key Vault Secrets Officer in Microsoft's tutorial.

## How do you connect an OPC UA server to Azure step by step?

Create the device, establish trust, define the asset, check the local messages, then add the data flow to Azure.

1. **Create the device.** In the operations experience, select **Devices** > **Create new**, then **New** on the **Microsoft.OpcUa** tile. Enter the server URL, for example `opc.tcp://my-server:4840`, and choose username/password, X.509 or anonymous user authentication (anonymous is intended for testing).
2. **Exchange certificates.** Add the server's certificate to the connector's trust list, and the connector's certificate to the server's trust list. This is separate from the login in step 1.
3. **Create the asset and a dataset.** The dataset's destination is an MQTT topic.
4. **Add data points.** Enter the node ID, such as `ns=3;s=SpikeData`, and a name. If you leave the name empty, the node ID becomes the name.
5. **Check locally.** Subscribe to the topic with an MQTT client in the cluster and confirm that values arrive.
6. **Create the data flow.** Use the broker as the source and a cloud endpoint as the destination.

Asset discovery can also scan the server and propose assets to import. It is off by default. Once enabled on the endpoint, it runs once unless you set a repeat interval.

## Which Azure destination should the data flow use?

Choose the destination by who reads the data next.

| Next use of the data | Data flow endpoint | Output schema required? |
|---|---|---|
| Several cloud consumers read one stream | Kafka endpoint to [Azure Event Hubs](https://www.m365.fm/entity/azure-event-hubs/) | Not listed as required |
| Time-series queries on telemetry | Azure Data Explorer | Yes |
| Files for later analysis | Azure Data Lake Storage Gen2 | Yes |
| Lakehouse tables in Microsoft Fabric | Fabric OneLake | Yes |

If the destination is unavailable, the broker keeps the message in its queue and the data flow retries.

## Why does the OPC UA connector fail or show missing values?

Check for rejected certificates first, because trust has to be configured on both sides.

- **Certificate rejected.** The health status shows `OpcUaConnectorCertificateRejected`. Many servers accept only DER files, so convert the connector's certificate if needed. For production, Microsoft recommends an enterprise-grade certificate instead of the default self-signed one.
- **Values seem to be missing.** By default, a message includes only data points that changed. If a consumer needs the full set regularly, enable key frames. A key frame count of 10 at a 1,000 ms publishing interval gives a complete message about every 10 seconds.
- **The server runs out of sessions.** Each asset opens its own session by default. Shared mode uses one session per endpoint, but a session failure then affects every asset on that endpoint.
- **Nodes no longer resolve.** Some servers create node IDs at runtime, so a fixed node ID can stop working. Relative browse paths solve that problem, but the numeric namespace indexes they use can also change.

## What is still missing after you connect OPC UA to Azure?

Business context is missing, as Microsoft's sample payload shows:

```json
{"temperature":{"SourceTimestamp":"2025-02-14T11:27:44.5030912Z","Value":48.17536741017152}}
```

The message has a value and a time, but no unit, running order or shipping status. Orders and shipping status usually live in the [manufacturing execution system](https://www.m365.fm/entity/manufacturing-execution-system/) (MES) or ERP.

| Missing piece | Where it usually lives | Where I would add it |
|---|---|---|
| Stable asset ID across systems | Maintenance or engineering records | Reference data in the data flow |
| Unit of measure | OPC UA server or engineering documents | Reference data in the data flow, unless the server exposes the unit as a node property |
| Signal quality | OPC UA server | Test first whether your messages include it |
| Active work order | MES | Join in the cloud by asset ID and time |
| Customer and due date | ERP | Join in the cloud through the work order |

The table is my recommendation, not a Microsoft rule: add slow-changing facts at the edge and fast-changing business facts where MES and ERP data is available. At the edge, data flows can match messages against a reference dataset in the local state store. The operations experience doesn't currently support this enrich stage, so configure it with the Azure CLI, Bicep or Kubernetes YAML. The connector can also sync OPC UA node properties to the state store.

For me, a machine counts as integrated when someone can answer "which order does this stop affect?" without opening a spreadsheet. For the business side, see [smart factory software and ERP integration](https://www.m365.fm/community/u/mirko-p/blog/smart-factory-software-erp-integration-guide/) and how to digitalize the shop floor [without replacing your MES](https://www.m365.fm/community/u/mirko-p/blog/shop-floor-digitalization-without-replacing-mes/).

## Which OPC UA data should you connect first?

Connect one machine for one question, not a whole server for later.

1. Pick a question such as "why did this line stop?" and select only its nodes.
2. Agree on one asset ID and record the PLC, MES and maintenance names as aliases.
3. Name an owner for each data point.
4. Add a second machine once the first answer is correct.

## Sources

- [What is the connector for OPC UA? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/overview-opc-ua-connector)
- [Configure the connector for OPC UA (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-configure-opc-ua)
- [Tutorial: Add OPC UA assets (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/end-to-end-tutorials/tutorial-add-assets)
- [Configure OPC UA certificates infrastructure (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-configure-opc-ua-certificates-infrastructure)
- [Detect OPC UA assets (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-detect-opc-ua-assets)
- [Configure advanced OPC UA data collection (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-configure-opc-ua-advanced-data-collection)
- [Configure OPC UA sessions and high availability (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/discover-manage-assets/howto-configure-opc-ua-sessions-high-availability)
- [Health status reason codes (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/reference/health-status-reason-codes)
- [Data flows overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/overview-dataflow)
- [Create a data flow (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/howto-create-dataflow)
- [Configure data flow endpoints (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/howto-configure-dataflow-endpoint)
- [Enrich data in data flows (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/connect-to-cloud/concept-dataflow-enrich)
- [Azure IoT Operations overview and SKUs (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations)
- [Manage optional components of an instance (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/manage-iot-ops/howto-manage-update-uninstall)
- [Supported versions and environments (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/iot-operations/overview-support)
