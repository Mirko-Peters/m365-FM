---
title: "What Is SAP S/4HANA? ERP Basics and the Microsoft Link"
summary: "What is SAP S/4HANA? SAP's in-memory ERP, offered as Public or Private Edition, with the 2027 ECC deadline and how Azure, Fabric and Entra ID connect to it."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [sap-s4hana, sap-ecc, sap-hana, fabric-mirroring, entra-id, microsoft-sentinel]
video: yEDec3Xiblc
video_title: "What is SAP S/4HANA? The Simple Guide to the Future of ERP"
video_date: 2026-11-26
keypoints:
  - "SAP S/4HANA is SAP's current ERP system. SAP describes it as a cloud ERP that uses in-memory processing for large data volumes."
  - "SAP offers S/4HANA Cloud Public Edition as a highly standardized public cloud and Private Edition as a private cloud with more extensibility."
  - "SAP committed to mainstream maintenance for SAP Business Suite 7 core applications, including SAP ERP 6.0, until the end of 2027."
  - "Optional extended maintenance for SAP Business Suite 7 runs until the end of 2030; SAP's S/4HANA maintenance commitment runs until the end of 2040."
  - "With RISE with SAP on Azure, SAP runs the landscape in an Azure subscription owned by SAP; your own subscription holds the systems that connect to it."
  - "Microsoft Fabric can mirror S/4HANA data into OneLake through SAP Datasphere replication flows and an ADLS Gen2 container."
  - "Microsoft Entra ID can act as the SAML identity provider for SAP Fiori, but the matching SAP user and its authorizations remain in SAP."
faq:
  - q: "Is SAP S/4HANA the same as SAP ECC?"
    a: "No. SAP ECC is the older ERP within SAP Business Suite 7, sold as SAP ERP 6.0. S/4HANA is its successor and is built on the in-memory SAP HANA database. Moving from ECC to S/4HANA is a migration project with code checks and data cleanup, not a routine update."
  - q: "Can SAP S/4HANA run on Microsoft Azure?"
    a: "Yes. Microsoft documents that Azure supports SAP NetWeaver and SAP S/4HANA for development, test and production, on SAP-certified VM configurations. You can run it yourself on Azure virtual machines or have SAP run it for you under RISE with SAP in an SAP-owned Azure subscription."
  - q: "Do I need SAP Datasphere to get S/4HANA data into Microsoft Fabric?"
    a: "Only for mirroring for SAP, which uses SAP Datasphere replication flows, and SAP's Premium Outbound Integration pricing applies there. Microsoft also lists direct Fabric options such as the SAP Table, SAP BW, SAP HANA and OData connectors. Check your SAP license entitlements first, because some extraction methods need extra rights."
  - q: "Does Joule work inside Microsoft 365 Copilot today?"
    a: "Microsoft's SAP integration page lists the SAP Joule integration with Microsoft Copilot under customer resources as a private preview. Treat it as a program you apply for, not a feature you can switch on in your tenant, and check the current status with SAP and Microsoft before you plan around it."
---

SAP S/4HANA is SAP's current enterprise resource planning (ERP) system: the software a company uses to run orders, purchasing, inventory, finance and production on one shared set of records. SAP describes it as a cloud ERP that uses in-memory processing for large data volumes, and it is the successor to SAP ECC.

For Microsoft 365 and Azure teams, S/4HANA usually arrives as a project you are asked to "support": sign-in, reporting, workflows, security monitoring or the cloud it runs on. This guide covers what S/4HANA does, the editions SAP sells, why the 2027 ECC date matters, and where Azure, Fabric, Entra ID and Sentinel connect.

## What is SAP S/4HANA in plain terms?

SAP S/4HANA is an ERP system, the system of record that holds the official version of a company's transactions. Sales, procurement, manufacturing, supply chain and finance all post to the same data, so one customer order can flow from availability check to invoice without anyone copying data between systems.

The "HANA" in the name refers to SAP HANA, SAP's in-memory database. SAP's product page says S/4HANA "uses in-memory processing for vast amounts of data". In practice that means analytics and transactions can work against the same data instead of waiting for an overnight copy into a separate warehouse. SAP's speed claims are still vendor marketing: a badly designed query or a messy data model is still slow on fast hardware.

Most users see S/4HANA through [SAP Fiori](https://www.m365.fm/entity/sap-fiori/), the role-based web interface that replaces many classic transaction screens. That matters for Microsoft admins, because Fiori is a web application and can use modern single sign-on.

## How is SAP S/4HANA different from SAP ECC?

[SAP ECC](https://www.m365.fm/entity/sap-ecc/) is the previous generation, sold as SAP ERP 6.0 within SAP Business Suite 7. S/4HANA is a rebuild on the HANA database, not a version bump, which is why moving to it is a migration project.

SAP announced in February 2020 that it will provide mainstream maintenance for the core applications of SAP Business Suite 7 until the end of 2027, with optional extended maintenance until the end of 2030 at a premium on top of the existing maintenance fee. In the same announcement SAP committed to maintaining S/4HANA until the end of 2040. The 2027 date is the reason ERP projects keep landing on IT roadmaps now.

## Which SAP S/4HANA deployment options exist?

SAP sells S/4HANA in a public cloud and a private cloud edition, and companies can still run it on-premises or on infrastructure they manage themselves, for example on Azure. The "Typical fit" column is our own assessment, not an SAP classification.

| Option | Who runs it | Customization | Typical fit (our assessment) |
|---|---|---|---|
| S/4HANA Cloud Public Edition (entry via GROW with SAP) | SAP, as a public cloud service | Low: "highly standardized" processes | New SAP customers willing to adopt standard processes |
| S/4HANA Cloud Private Edition (usually via RISE with SAP) | SAP, in a private SAP-managed cloud environment | Medium to high: SAP says it keeps the extensibility of on-premises S/4HANA | ECC customers who want to move without giving up most of their extensions |
| Self-managed on Azure VMs | Your team or partner on certified Azure infrastructure | High | Companies that want full control of upgrades and operations |
| On-premises | Your own data center | High | Strict data residency or existing hardware investments |

SAP describes RISE with SAP as a guided path from on-premises SAP ERP (ECC or S/4HANA) to its private cloud ERP, and it promotes "clean core" development along the way. GROW with SAP is, in SAP's words, its "entry point to cloud ERP, built on SAP S/4HANA Cloud Public Edition".

My rule of thumb: the more your processes depend on custom code, the less likely the public edition fits on day one. But custom code you carry over also slows every later upgrade, so treat the migration as the moment to remove what nobody needs.

## How does SAP S/4HANA run on Microsoft Azure?

Microsoft documents that Azure supports SAP NetWeaver and SAP S/4HANA for development, test and production, and Azure Monitor for SAP solutions covers S/4HANA and NetWeaver deployments.

There are two very different models. If you run S/4HANA yourself on Azure virtual machines, you own the certified VM sizing, storage, landing zone and network; our [SAP on Azure explainer](https://www.m365.fm/community/u/mirko-p/blog/azure-meets-sap-sap-on-azure-explained/) walks through that path. If you choose RISE with SAP on Azure, Microsoft states that SAP runs the landscape "in an Azure subscription owned by SAP", visible to and managed by SAP only. Your own subscription then holds the networks, firewalls, DNS and Azure services that talk to it, usually connected by virtual network peering. Azure support covers only your subscription. For anything inside SAP's subscription you contact SAP.

My recommendation: in a RISE project, write down every interface, IP range and DNS zone between your Azure tenant and the SAP landscape early. Microsoft explicitly asks for this documentation, and it is the part teams forget.

## How does SAP S/4HANA connect to Microsoft 365, Fabric and Copilot?

Microsoft's SAP integration overview lists connections for data, identity, automation, security and collaboration. The most useful ones for S/4HANA:

- **Data and reporting:** [Mirroring for SAP](https://www.m365.fm/entity/fabric-mirroring/) in Microsoft Fabric uses SAP Datasphere replication flows to land S/4HANA data in an ADLS Gen2 container, and Fabric merges it continuously into OneLake. Replication compute is free in Fabric; queries and Power BI reports are charged at regular rates, and SAP's Premium Outbound Integration pricing applies. Without Datasphere, Microsoft lists the SAP Table, SAP BW, SAP HANA and OData connectors. See our [plain-language guide to Microsoft Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/) for the basics.
- **Identity:** Microsoft Entra ID can be the SAML 2.0 identity provider for SAP Fiori with SP-initiated sign-on. Each Entra user still needs a linked SAP user, so SAP roles and authorizations stay in SAP.
- **Automation:** Power Platform offers an SAP ERP connector that uses RFC and BAPIs and an SAP OData connector, and connects to on-premises SAP systems through the on-premises data gateway. Azure Logic Apps has its own SAP connector.
- **Security:** The Microsoft Sentinel solution for SAP applications monitors business logic, application, database and operating system layers, including S/4HANA Cloud Private Edition under RISE.
- **Copilot and Teams:** Microsoft lists native SAP apps for Teams and an SAP Joule integration with Microsoft Copilot as a private preview. Treat Joule in Copilot as something to watch, not something to plan a rollout on.

Microsoft also reminds you to verify SAP license entitlements before you extract data, because some methods need additional rights.

## SAP S/4HANA in short

SAP S/4HANA is the ERP core that many companies must move to before ECC mainstream maintenance ends in 2027. For Microsoft teams the work is concrete: decide where it runs (self-managed on Azure or RISE), connect identity through Entra ID, get the data into Fabric with the right license, and monitor it with Sentinel. The S/4HANA decision itself belongs to the business; the Microsoft side decides how well it fits into everyday work.

## Sources

- [SAP S/4HANA product page (sap.com)](https://www.sap.com/products/erp/s4hana.html)
- [RISE with SAP (sap.com)](https://www.sap.com/products/erp/rise.html)
- [GROW with SAP (sap.com)](https://www.sap.com/products/erp/grow.html)
- [SAP: maintenance for SAP S/4HANA until 2040 and SAP Business Suite 7 (SAP News, February 2020)](https://news.sap.com/2020/02/sap-s4hana-maintenance-2040-clarity-choice-sap-business-suite-7/)
- [Get started with SAP on Azure (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sap/workloads/get-started)
- [Integrating Azure with SAP RISE managed workloads (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sap/workloads/rise-integration)
- [Integrate SAP with Microsoft services (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sap/workloads/integration-get-started)
- [Extract SAP data into Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sap/workloads/extract-sap-data)
- [Mirroring for SAP in Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/mirroring/sap)
- [Microsoft Entra SSO integration with SAP Fiori (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/saas-apps/sap-fiori-tutorial)
- [Connect Power Platform and SAP (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/sap/connect/connect-power-platform-and-sap)
- [Microsoft Sentinel solution for SAP applications (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/sap/solution-overview)
