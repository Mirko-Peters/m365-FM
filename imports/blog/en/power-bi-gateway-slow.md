---
title: "Power BI Gateway Slow? Find the Bottleneck and Fix Refreshes"
summary: "Power BI gateway slow? Read the performance logs first, then fix the cause: spooling to disk, CPU or RAM pressure, too many parallel queries or latency."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [on-premises-data-gateway, power-bi, power-bi-service, import-mode, powershell]
video: 2WgS0MINqhQ
video_title: "Stop Slow Power BI Refreshes: Fix On-Prem Data Gateway Settings"
video_date: 2026-12-31
keypoints:
  - "By default, the on-premises data gateway spools data to disk before returning it to the semantic model, which can slow down refreshes."
  - "Setting StreamBeforeRequestCompletes to True replaces spooling with streaming, but Microsoft warns of reliability issues with slow sources or unstable networks."
  - "The number of mashup containers determines how many queries a gateway runs in parallel. Since June 2019, this number scales automatically with CPU capacity."
  - "Manual container settings take effect only when MashupDisableContainerAutoConfig is set to True."
  - "Microsoft recommends an 8-core CPU, 8 GB of memory and SSD storage for spooling on a gateway machine."
  - "Import refreshes are usually limited by gateway memory, while DirectQuery and live connections are limited by CPU."
faq:
  - q: "Does HTTPS mode make the gateway slower?"
    a: "Hardly. Microsoft's gateway FAQ says that forcing HTTPS communication with Azure Relay instead of TCP has little effect on performance. If a refresh is slow, check spooling, memory, CPU and the distance to the data source first."
  - q: "Can I see which query slows down the gateway?"
    a: "Yes. The Query Start Report contains the query text in base64 encoding, and the Query Execution Report contains the durations. Match the two by QueryTrackingId; a RequestId can be the same for several queries. Paginated report queries aren't logged, and queries from Premium capacity are sometimes missed."
  - q: "Should I leave Additional logging switched on?"
    a: "No. Turn it on under Diagnostics in the gateway app only while you investigate slow queries. Microsoft recommends disabling it after you finish reviewing the logs, because it is likely to increase the log size significantly. Basic performance logging is a separate feature and is on by default."
  - q: "Do performance settings in the config file apply immediately?"
    a: "No. Restart the gateway after you change the config file. New performance log files can take up to 10 minutes plus the configured query aggregation time, which is 5 minutes by default, before they appear."
  - q: "Can I use these logs with a personal mode gateway?"
    a: "No. Gateway performance monitoring is a public preview feature that is available only for the on-premises data gateway in standard mode. Personal mode isn't supported."
---

A Power BI gateway is slow when its host spools data to a slow disk, runs short of memory or CPU, runs too many queries at once, or sits too far from the data source. To speed up refreshes, read the gateway's performance logs first, identify the limiting step, and then change one setting at a time.

The video blames the default settings, which is only partly right. The commands and settings come from Microsoft Learn; I haven't run them for this article.

## Why is my Power BI gateway slow?

Match the symptom to a measurement first. The log fields and settings are Microsoft's; the interpretation is mine.

| Symptom in the logs | Likely cause | First fix to test |
|---|---|---|
| High `SpoolingDiskWritingDuration` or `SpoolingDiskReadingDuration` | Slow spool disk or antivirus scanning | SSD spool folder, antivirus exclusions, then streaming |
| High `DataReadingAndSerializationDuration` | Slow source, slow query or distance to the source | Tune the query, move the gateway closer |
| High `SystemMEMUsedPercent` during refreshes | Large imports or transformations on the gateway | More RAM, fewer parallel refreshes |
| High `SystemCPUPercent` for long periods | DirectQuery load or many parallel queries | More cores or another cluster member |

If the refresh fails instead of running slowly, start with the [gateway firewall rules](https://www.m365.fm/community/u/mirko-p/blog/on-premises-data-gateway-firewall-rules/).

## Why does query folding matter for gateway speed?

The on-premises data gateway is a Windows service that queries your local sources and returns the results to Microsoft's cloud. In most cases, [Power Query transformations run on the gateway server](https://learn.microsoft.com/en-us/data-integration/gateway/plan-scale-maintain).

Query folding means the data source does the transformation work. If a query doesn't fold, the gateway machine does that work and needs more RAM. For the basics, read [what a Power BI gateway is](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-bi-gateway/).

## How do you check Power BI gateway performance?

Use the gateway's own performance logs, which are on by default in standard mode. The feature is still [in public preview](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-performance).

1. Find the log folder in the `ReportFilePath` setting of `Microsoft.PowerBI.DataMovement.Pipeline.GatewayCore.dll.config`. The file is in `C:\Program Files\On-premises data gateway`.
2. Download Microsoft's Gateway Performance PBI template and open it in Power BI Desktop.
3. Check that the folder path matches `ReportFilePath`, then select **Load**.
4. Compare the slow refresh with the system counters for the same time.

## How do you speed up a slow Power BI gateway?

Work from the lowest to the highest risk. This order is my recommendation:

1. Record the duration of three normal refreshes as a baseline and read the logs.
2. Stagger overlapping refreshes and fix slow queries.
3. Check the spool disk and antivirus exclusions.
4. Test streaming instead of spooling on a development gateway.
5. Add RAM, cores or a cluster member.
6. Change container settings last.

For slow flows, use the [Power Automate gateway checks](https://www.m365.fm/community/u/mirko-p/blog/power-automate-on-premises-gateway-timeouts-and-concurrency-checks/).

## Which default gateway settings slow down Power BI refresh?

Spooling to disk is the default that Microsoft itself links to slower refreshes. Parallelism already scales automatically.

### Should you enable StreamBeforeRequestCompletes?

Test it if spooling time is high and both the source and the network are stable. Spooling means the gateway stores data on disk before sending it on; streaming transfers it directly.

Back up the config file, then set this value and restart the gateway under **Service Settings**:

```xml
<setting name="StreamBeforeRequestCompletes" serializeAs="String">
   <value>True</value>
</setting>
```

Microsoft warns that this can cause query reliability issues with slow data sources or with unstable or limited network connections.

### Where should the spool folder be?

Put it on an SSD with enough free space. The `SpoolerDirectory` setting in the same config file controls the location. The default is `%LOCALAPPDATA%\Microsoft\On-premises data gateway\Spooler`. [Change the path](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-configure-disk-space) and restart the gateway service.

The gateway's log and spooler folders [might also have to be excluded from antivirus scanning](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-performance#folders-that-might-have-to-be-excluded-from-antivirus-scanning-in-the-on-premises-data-gateway-server).

### Should you raise gateway parallelism?

Not as a first step. Most queries run in mashup containers, and their number determines how many queries can run in parallel. The video cites a default of one thread per data source per node, but since the June 2019 release, the gateway [scales these settings with CPU capacity](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-performance-cpu).

| Setting | What it controls |
|---|---|
| `MashupDefaultPoolContainerMaxCount` | Maximum containers for Power BI refresh and others |
| `MashupDefaultPoolContainerMaxWorkingSetInMB` | Maximum memory size for that pool's containers |
| `MashupDQPoolContainerMaxCount` | Maximum containers for DirectQuery |
| `MashupDisableContainerAutoConfig` | Must be `True` for manual values to take effect |

The "buffer" the video wants to expand isn't a setting name I found on Learn; the closest match is the working set. My rule of thumb: touch these values only if CPU and memory have headroom while queries still wait.

Microsoft's troubleshooting page also lists a [gateway concurrency limit of 30](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-tshoot) for the error "There are too many refreshes occurring concurrently". The fix is to add gateways to the cluster or start a new one.

## What hardware does a Power BI gateway host need?

Microsoft recommends [an 8-core CPU, 8 GB of memory and SSD storage for spooling](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-install) on 64-bit Windows Server 2019, 2022 or 2025. The video suggests at least 16 GB for production. That isn't Microsoft's figure, but it makes sense for large, memory-limited imports.

- Use a dedicated machine with a wired connection.
- On virtual machines, performance can suffer or vary. On an Azure VM, configure accelerated networking.

Scale out when CPU stays above 80 percent, available RAM regularly drops below 20 percent, or more than 40 queries run at once on a node. Cluster design is covered in [gateway best practices for production](https://www.m365.fm/community/u/mirko-p/blog/on-premises-data-gateway-best-practices-production/).

## How does network latency affect Power BI gateway performance?

Latency slows both paths: source to gateway and gateway to cloud. Microsoft advises keeping the gateway, the data sources and the Power BI tenant [as close together as possible](https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-deployment-guidance).

To find your tenant's region, select **?** and then **About Power BI** in the Power BI service.

The video claims that local internet breakout cuts latency by up to 50 percent. I found no source for that in the gateway documentation, so measure your own route with and without the VPN or proxy.

## How do you check gateway status and update safely?

Use the `DataGateway` module in PowerShell 7.0.6 or higher. Install it from an elevated session:

```powershell
Install-Module -Name DataGateway
Connect-DataGatewayServiceAccount
Get-DataGatewayCluster
Get-DataGatewayClusterStatus -GatewayClusterId <cluster-id>
```

`Get-OnPremisesDataGatewayStatus` from the video belongs to the older `OnPremisesDataGatewayHAMgmt` module for PowerShell 5.

Microsoft releases a gateway update every month and supports only the last six releases. Test each update on a development cluster first, because Microsoft says there is [no rollback process](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-data-gateways). The video says updates can reset your tuning. I couldn't confirm that, so compare your config file with a backup afterward.

## Sources

- [Microsoft Learn: Monitor and optimize on-premises data gateway performance](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-performance)
- [Microsoft Learn: Adjust gateway performance based on server CPU](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-performance-cpu)
- [Microsoft Learn: Configure gateway disk space](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-configure-disk-space)
- [Microsoft Learn: Install an on-premises data gateway](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-install)
- [Microsoft Learn: Plan, scale, and maintain a business-critical gateway solution](https://learn.microsoft.com/en-us/data-integration/gateway/plan-scale-maintain)
- [Microsoft Learn: Plan capacity and placement for a Power BI gateway machine](https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-deployment-guidance)
- [Microsoft Learn: Power BI implementation planning: Data gateways](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-data-gateways)
- [Microsoft Learn: Troubleshoot the on-premises data gateway](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-tshoot)
- [Microsoft Learn: On-premises data gateway FAQ](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem-faq)
- [Microsoft Learn: Update an on-premises data gateway](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-update)
- [Microsoft Learn: PowerShell cmdlets for on-premises data gateway management](https://learn.microsoft.com/en-us/powershell/gateway/overview)
- [Microsoft Learn: PowerShell support for on-premises data gateway clusters](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-powershell-support)
