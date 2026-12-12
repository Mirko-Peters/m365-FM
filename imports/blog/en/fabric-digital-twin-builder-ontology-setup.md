---
title: "Fabric Digital Twin Builder: Build an Ontology Step by Step"
summary: "Fabric digital twin builder (preview) models assets as an ontology on lakehouse data. How to set it up, map messy sources, relate entities and show live data."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [digital-twin-builder, fabric-real-time-intelligence, ontology, fabric-lakehouse, onelake, fabric-data-activator]
video: qAYHZX11688
video_title: "Microsoft Fabric Digital Twin   How To Clean Up Messy Data, Build an Ontology & Get Real Time Insigh"
video_date: 2026-12-03
keypoints:
  - "Digital twin builder is a preview item in the Real-Time Intelligence workload of Microsoft Fabric and is different from the Azure Digital Twins service."
  - "An admin must enable Digital Twin Builder (preview) in the Fabric tenant settings, and the tenant can't have Autoscale Billing for Spark turned on."
  - "Source data must sit in a Fabric lakehouse before it can be mapped. Twin data is stored in OneLake in a lakehouse whose name ends in dtdm."
  - "The ontology consists of namespaces, entity types, entity instances, properties, relationship types and relationship instances."
  - "You can't rename an entity type after data is mapped, and you can't delete or rename a modeled property, so the vocabulary has to be agreed on first."
  - "Digital twin builder flows run mappings first, then contextualization. A failed mapping cancels the relationship operations that follow."
faq:
  - q: "Is digital twin builder generally available?"
    a: "No. As of December 2026, the Microsoft Learn overview and the Fabric What's new page still list it as Digital Twin Builder (preview), and no general availability or retirement date has been announced. Preview features can change before general availability, so plan a pilot rather than a production rollout that depends on today's behavior."
  - q: "Can I map data directly from an eventstream or a SQL database?"
    a: "Not directly. Microsoft states that data must first be brought into a Fabric lakehouse before a digital twin builder item can use it. In the Real-Time Intelligence tutorial, streaming bus data from an eventstream lands in the lakehouse first and is mapped from there."
  - q: "Why did my scheduled digital twin builder flow stop running?"
    a: "If the operations tied to a scheduled flow fail multiple times, Fabric disables the flow automatically. Check the Runs tab in the operation details, which shows the last 10 runs, and get logs from the Monitor hub. Also check that Autoscale Billing for Spark wasn't switched on, because flows don't work with it."
  - q: "Should I query the base layer tables or the domain layer views?"
    a: "Microsoft recommends the domain layer. The base layer holds the raw delta tables with ontology definitions and data, while the domain layer is a set of normalized views under the dom schema that reflect your entity types and relationship types. Use the views for reports and queries."
  - q: "How is digital twin builder different from the Fabric IQ ontology item?"
    a: "They are separate items. Digital twin builder lives in the Real-Time Intelligence workload and focuses on physical operations such as assets, sensors and processes. The Fabric IQ ontology (preview) sits in the IQ workload as a shared business vocabulary for reports and AI agents. The Fabric IQ overview doesn't list digital twin builder as an IQ item, and Microsoft doesn't describe a migration path or a replacement between the two."
---

Fabric digital twin builder is a preview item in Microsoft Fabric Real-Time Intelligence that turns scattered operational data into an ontology of assets, sensors and processes. You build it in four steps: (1) load your sources into a lakehouse, (2) define entity types on the semantic canvas, (3) map source columns to their properties, and (4) add relationships and show the result in dashboards.

The video behind this article asks whether the tool fixes messy data or just adds another layer. The honest answer: it doesn't clean data for you. It gives cleaned data one shared structure. This guide covers the setup, the mapping rules that bite later, and where the twin data goes.

## What is Fabric digital twin builder?

Digital twin builder is an item in the Real-Time Intelligence workload that creates digital representations of real-world environments, so you can optimize physical operations with data. It models assets and processes as an ontology and stores everything in [OneLake](https://www.m365.fm/entity/onelake/), where other Fabric experiences can use it.

Two clarifications help avoid confusion:

- **It is not Azure Digital Twins.** Microsoft states the Fabric item is different from the Azure Digital Twins service.
- **It is still in preview.** As of December 2026, Microsoft Learn labels it Digital Twin Builder (preview), with no announced general availability or retirement date.

An **ontology**, in Microsoft's definition, is a formal model of concepts, entity types, properties and relationship types in a domain that creates a shared vocabulary. Its core elements are:

| Element | What it is | Example |
|---|---|---|
| Namespace | Grouping with a unique identifier that keeps same-named elements apart | Separate plant and fleet models |
| Entity type | Blueprint for a category of things | Pump, Centrifugal Pump |
| Entity instance | One identifiable real object of that type | Pump-001 |
| Property | Characteristic defined on the type, valued per instance | Operating Temperature |
| Relationship type | Link between two entity types | Pump hasPart Bearing |
| Relationship instance | One concrete occurrence of that link | Pump-001 hasPart Bearing-001 |

For how this fits next to the rest of the workload, see [Fabric Real-Time Intelligence explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/).

## What are the prerequisites for digital twin builder?

You need a workspace on a Fabric-enabled capacity with contributor or higher permissions, and an admin who has enabled **Digital Twin Builder (preview)** in the tenant settings. Microsoft also states that the tenant can't have **Autoscale Billing for Spark** enabled, because digital twin builder isn't compatible with it.

Then bring your sources into a [lakehouse](https://www.m365.fm/entity/fabric-lakehouse/). This step is not optional: data must sit in a Fabric lakehouse before a digital twin builder item can map it.

## How do you create a digital twin builder item?

In your workspace, select **New item**, search for **Digital Twin Builder (preview)**, name it and select **Create**. Names can contain letters, numbers and underscores, but no spaces or dashes. When it's ready, the item opens on the **semantic canvas**, the main view where you create entity types, map data and add relationship types.

Behind the scenes, the ontology lands in a lakehouse in your workspace root whose name is your item name followed by *dtdm*. It has two layers:

- **Base layer:** delta tables with the ontology definitions and data (under `dbo > Tables`).
- **Domain layer:** normalized views that reflect your entity and relationship types (under `dom > Views`).

Microsoft recommends querying the domain layer, not the base layer.

## How do you map messy data sources to entity types?

You create an entity type, either from a predefined system type or a generic one, then select a source table from the lakehouse and map its columns to properties. Mapping translates columns into shared definitions instead of forcing every source into one rigid schema.

The available system types are Equipment, Material, Sensor, Process, Product, Site and System, each with built-in properties. Entity type names must be 1 to 26 characters, using letters, numbers, hyphens and underscores.

Mapping has two kinds of properties:

1. **Non-time series properties** are static or slow-moving attributes such as an asset ID. They need a **unique identifier** of one or more columns that identifies each record. Map at least one first.
2. **Time series properties** are timestamped measurements. They need a **time series link property**: a column whose values exactly match a property already defined on the entity type.

For time series, Microsoft recommends **incremental processing**, which maps data as it becomes available. You can also filter the source table with operators like Contains or Is not empty. Filters are case sensitive and treat time columns as strings.

The rules that bite later are the actions Microsoft doesn't support. After data is mapped you can't rename the entity type, and you can't delete or rename a modeled property or map a column of a different data type. Decimal precision also isn't perfectly kept on import.

My rule of thumb: write a one-page mapping contract per namespace before anyone opens the canvas. Agree on the entity type names, ID columns and units, and name one owner per namespace. A rename you can't undo costs more than an hour of agreement up front.

## How do you add relationships and keep the twin current?

Relationships come from **contextualization**, which creates semantic relationship types between entity types, such as Equipment hasSensor Sensor. Both mapping and contextualization run as **digital twin builder flows**.

| Flow type | Created when | Runs |
|---|---|---|
| On-demand | Automatically with the item (name ends in *OnDemand*) | When you select **Run** on the Scheduling tab |
| Scheduled | You set up a schedule for a mapping or contextualization | At the regular interval you set |

Flows run mappings first, then contextualization. A failed operation cancels the ones downstream, so a broken mapping means no relationships are built in that run. A scheduled flow whose operations fail several times is disabled automatically. Microsoft recommends several distinct schedules instead of one flow with many operations.

My recommendation: give fast-changing time series their own schedule and keep slow master data such as equipment lists on a separate, less frequent one.

## How do you show live data from the twin?

Connect the ontology to Real-Time Dashboards or Power BI, and use Activator for alerts and actions. The **explorer** inside the item lets you find assets by keyword, open their details and chart time series without building anything.

Microsoft's Real-Time Intelligence tutorial shows the full path: an eventstream feeds bus data into the lakehouse, the twin contextualizes it, a Fabric notebook projects the ontology data to an eventhouse, and KQL queries feed a Real-Time Dashboard. Learn also lists Fabric data agents, machine learning models, deployment pipelines and public APIs as ways to use the twin.

If your question is more about business definitions for reports and agents than about physical assets, compare it with the ontology in [Fabric IQ](https://www.m365.fm/community/u/mirko-p/blog/fabric-iq-and-planning-in-microsoft-fabric-explained/), a separate preview item. Microsoft doesn't position one as the replacement for the other, and the Fabric IQ overview doesn't list digital twin builder among its items.

## Sources

- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/digital-twin-builder/overview
- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/digital-twin-builder/tutorial-1-set-up-resources
- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/digital-twin-builder/tutorial-rti-0-introduction
- https://learn.microsoft.com/en-ca/Fabric/real-time-intelligence/digital-twin-builder/concept-modeling
- https://learn.microsoft.com/en-ca/Fabric/real-time-intelligence/digital-twin-builder/concept-mapping
- https://learn.microsoft.com/en-ca/Fabric/real-time-intelligence/digital-twin-builder/concept-flows
- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/digital-twin-builder/resources-glossary
- https://learn.microsoft.com/en-au/fabric/iq/overview
