---
title: "Manufacturing Knowledge Graph: How to Build One in Fabric"
summary: "A manufacturing knowledge graph links products, operations and machines across ERP, MES and historian data. Build one in Fabric in six steps."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [ppr-knowledge-graph, knowledge-graph, fabric-ontology, fabric-iq, product-process-resource, fabric]
video: eoQ0FdRoWwM
video_title: "Why Your Factory AI Fails Without a PPR Knowledge Graph"
video_date: 2026-12-14
keypoints:
  - "A manufacturing knowledge graph stores products, operations, resources and their typed relationships, so software can follow a path from a defect to a machine."
  - "In Microsoft Fabric, the ontology (preview) defines what things mean and how they relate, while graph stores and traverses the connections."
  - "A graph materialized from a Fabric ontology accepts only delta tables from lakehouses or mirrored databases, not eventhouse or semantic model bindings."
  - "Every entity type needs a key, and entities or relationships with more than one backing table can't be projected into the graph."
  - "Fabric ontology rules are natural-language definitions that agents can read; the ontology doesn't run them against data."
  - "The old Fabric ontology experience retires on January 31, 2027, so new factory models should start in the new experience."
faq:
  - q: "Do I need a separate graph database such as Neo4j?"
    a: "Not necessarily. Graph in Microsoft Fabric is a labeled property graph with GQL support, and it uses your existing Fabric capacity units instead of a separate license. A dedicated graph database can still make sense if you already run one or need features that Fabric graph doesn't offer."
  - q: "Can I import an existing manufacturing ontology into Fabric?"
    a: "Yes, if it is available as RDF, Turtle or OWL. Fabric imports these formats into an empty ontology item and can export to RDF or Turtle. You still have to bind the imported entity types to your own tables, because an imported definition contains no factory data."
  - q: "How current is the data in the graph?"
    a: "It is as current as the last refresh. When source rows change, you refresh the materialized graph manually or on a schedule. Refreshes use Fabric capacity, so choose the interval by how quickly someone needs the answer. Use an eventhouse for live machine signals."
  - q: "Can a Fabric data agent answer questions from the ontology?"
    a: "Yes, in preview: you add the ontology as a data source of the agent. Microsoft lists a known issue where the data agent doesn't work with an ontology that uses semantic models for binding, so bind to lakehouse tables if an agent is the goal. Test it with questions whose answers you already know."
  - q: "Who should own a manufacturing knowledge graph?"
    a: "My recommendation is shared ownership with clear lines. A process or production engineer owns the meaning of entity types and relationships, and a data engineer owns the tables, keys and refreshes. ERP and MES owners stay responsible for their source records."
---

A manufacturing knowledge graph is a data model that stores products, operations, machines and materials as connected things instead of separate tables. In Microsoft Fabric, you build one by preparing lakehouse tables with stable keys, defining an ontology (preview) on top, and materializing it as a graph. Start with one quality or traceability question, not the whole plant.

## What is a manufacturing knowledge graph?

A manufacturing knowledge graph represents factory objects as nodes and their typed relationships as edges. An edge has a direction and a meaning: a resource *performs* an operation, and an operation *produces* a unit.

Many models use the product-process-resource (PPR) structure as their core. A 2025 paper by Novák and colleagues describes it as a triadic relationship between products, processes and resources, grounded in VDI 3682, ISA-95 and IEC 62264. For the basics, see the [PPR model for production](https://www.m365.fm/community/u/mirko-p/blog/ppr-model-production-single-source-of-truth/).

A systematic review of 24 manufacturing studies found that "empirical research and industrial application are still missing to a large extent." Its literature search ended in 2020.

## Ontology vs. knowledge graph: what is the difference?

An ontology defines which things exist and how they may relate. A knowledge graph contains the actual things and connections. In Fabric, the ontology declares what connects and why, and the graph stores and traverses those connections.

| Fabric component | Role in the factory model | Status in December 2026 |
|---|---|---|
| Ontology (Fabric IQ) | Defines Unit, Operation and Machine, and binds them to data | Preview |
| Graph | Answers multi-step questions about connections | Generally available, announced at Microsoft Build 2026 |
| Digital twin builder | Separate route for modeling assets and sensors | Preview |

Microsoft announced Fabric IQ as generally available at the same event, but its documentation still labels the ontology item as preview.

If you mainly model equipment and sensors, compare the [digital twin builder setup](https://www.m365.fm/community/u/mirko-p/blog/fabric-digital-twin-builder-ontology-setup/). See also [Fabric IQ explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-iq-and-planning-in-microsoft-fabric-explained/).

## When do you need a manufacturing knowledge graph?

You need a manufacturing knowledge graph when important questions cross several relationships and the path varies. Microsoft recommends graph for impact chains, dependencies and shortest paths, and semantic models for trusted KPIs and interactive visuals.

| Your question | My recommendation |
|---|---|
| What was the scrap rate per line last week? | Semantic model and Power BI |
| Which units used material lot L-204 on a machine with an overdue calibration? | Knowledge graph |
| What caused the defect? | Graph to narrow the candidates, engineers to prove the cause |

My rule: if two or three fixed joins answer the question, write the SQL query and skip the graph.

## What does a manufacturing knowledge graph data model look like?

A practical data model treats the work that actually happened as its own entity type and connects product, process and resource to it. I call this entity *Execution*: one operation, on one unit or lot, on one machine, with a start and an end time.

This is my starting model, not a Microsoft template:

| Origin | Relationship | Target | Typical source |
|---|---|---|---|
| Unit | builtTo | Product revision | ERP or PLM |
| Execution | processed | Unit | MES |
| Execution | followed | Operation | MES and routing |
| Execution | ranOn | Machine | MES |
| Execution | consumed | Material lot | MES or ERP |
| Operation | plannedOn | Machine | ERP routing |

Three decisions matter most:

- **Separate plan and fact.** *plannedOn* comes from the routing, and *ranOn* from execution. If you merge them, the graph explains last month's defect with today's routing.
- **Identify the unit, not just the part number.** A part number names a type. Tracing needs a serial or lot number plus the product revision that applied.
- **Give every relationship a unique name.** Microsoft lists a known issue with duplicate relationship names.

The graph doesn't replace ERP, MES or the [data historian](https://www.m365.fm/entity/data-historian/).

## How do you build a manufacturing knowledge graph in Microsoft Fabric?

Build a manufacturing knowledge graph in six steps, from one question to a tested graph.

1. **Write down one question.** For example: which other units went through the same machine with the same material lot as this rejected unit?
2. **Prepare one table per entity type.** Load the data into lakehouse delta tables. Resolve different machine IDs from ERP and MES here.
3. **Create the ontology.** An admin must enable the tenant settings for ontology items. Then add entity types, bind their properties and set a key, which must be a string or an integer.
4. **Add relationships.** Choose an origin and a target entity type, then select the properties that link them. Turn on **Use mapping table?** if a separate table holds the link.
5. **Materialize the graph.** Select **Home > Manage > Graph**, review the validation, choose entities and select **Materialize**. Microsoft says this can take several minutes to several hours.
6. **Test with known cases.** Check whether the graph returns the paths your engineers found in resolved quality incidents.

In GQL, the graph query language, the example question could look like this (untested sketch):

```gql
MATCH (e1:Execution)-[:processed]->(bad:Unit),
      (e1)-[:ranOn]->(m:Machine),
      (e1)-[:consumed]->(l:MaterialLot),
      (e2:Execution)-[:ranOn]->(m),
      (e2)-[:consumed]->(l),
      (e2)-[:processed]->(other:Unit)
WHERE bad.serialNumber = 'SN-1001'
  AND other.serialNumber <> 'SN-1001'
RETURN DISTINCT other.serialNumber, m.machineName, l.lotNumber
```

By default, Fabric graph lets separate paths in one pattern reuse the same edge, so without the second condition the rejected unit would appear in its own result. If your ontology uses namespaces, the graph adds them as a prefix to the node and edge labels.

## What are the limits of a knowledge graph in Microsoft Fabric?

The most important limit is the data source: a graph materialized from an ontology supports only delta tables from lakehouses or mirrored databases. The ontology itself can also bind to eventhouses, warehouses, SQL databases and semantic models.

- **Sensor data stays outside.** Time series support in the graph is limited. My recommendation: store machine ID, start and end time on *Execution*, then query the signals for that window in the eventhouse.
- **One backing table per entity.** Entities or relationships with multiple backing tables aren't eligible. Merge ERP and MES machine attributes first.
- **Decimal values can disappear.** Graph doesn't support the Decimal type. Microsoft documents null query results for Decimal properties in ontologies generated from semantic models. Use Double for measurements.
- **Column names matter.** Spaces and some special characters trigger column mapping on lakehouse tables, which can stop the graph from loading.
- **Rules aren't enforced.** An ontology rule is a text definition for people and agents. It doesn't check data or trigger actions.
- **The old experience ends.** It retires on January 31, 2027.

## Does a knowledge graph make factory AI reliable?

No, but a knowledge graph makes AI answers easier to check, because an engineer can verify each step of the returned path.

A connection is not a cause. If ten rejected units share a machine, the graph shows a pattern worth testing, not proof. Wrong lot numbers stay wrong.

## Sources

- [What is ontology (preview)? (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview)
- [Fabric IQ overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/overview)
- [Required tenant settings for ontology (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview-tenant-settings)
- [Bind data in ontology (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-bind-data)
- [Create relationship types (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-create-relationship-types)
- [Use graph with ontology (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-ontology-graph)
- [Use business rules in ontology (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-rules)
- [Ontology agent integration (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/ontology/concepts-agent-integration)
- [Troubleshoot ontology (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/ontology/resources-troubleshooting)
- [Graph in Microsoft Fabric overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/graph/overview)
- [Write graph pattern queries (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/graph/write-graph-pattern-queries)
- [GQL quick reference (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/graph/gql-reference-abridged)
- [Microsoft Build 2026: Building agentic apps with Microsoft Fabric and Microsoft Databases (Azure Blog)](https://azure.microsoft.com/en-us/blog/microsoft-build-2026-building-agentic-apps-with-microsoft-fabric-and-microsoft-databases/)
- [Digital twin builder overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/digital-twin-builder/overview)
- [Mitigating Undesired Conditions in Flexible Production with Product-Process-Resource Asset Knowledge Graphs (Novák et al., 2025)](https://arxiv.org/html/2508.06278v2)
- [Knowledge Graphs in Manufacturing and Production: A Systematic Literature Review (Buchgeher et al.)](https://arxiv.org/pdf/2012.09049)
