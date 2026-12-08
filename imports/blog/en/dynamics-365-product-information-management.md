---
title: "Dynamics 365 Product Information Management: How PIM Works"
summary: "Dynamics 365 product information management keeps one shared product definition in Supply Chain Management and releases it to each legal entity that uses it."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [product-information-management, dynamics-365-supply-chain-management, product-master, product-dimensions, released-product, dataverse]
video: wPoA_sXh-xc
video_title: "Dynamics 365 PIM: Master Your Product Information"
video_date: 2026-10-16
keypoints:
  - "Product information management (PIM) in Dynamics 365 Supply Chain Management holds one shared product definition that every legal entity starts from."
  - "A product is defined by product number, name, and description, plus product type (item or service) and subtype (distinct product or product master)."
  - "Product masters create variants through five product dimensions: color, size, style, configuration, and version. Physical dimensions never create variants."
  - "Three configuration technologies exist: predefined variants, dimension-based, and constraint-based. A product can't be converted to another model after implementation."
  - "A shared product becomes a released product per legal entity, where each legal entity completes its local configuration, such as order settings, attributes, and categories."
  - "Product definitions can be imported from PLM, PDM, or other PIM systems and exported to Dataverse to feed apps such as Dynamics 365 Sales."
faq:
  - q: "Can I add more product dimensions than the five standard ones?"
    a: "Microsoft Learn documents five product dimensions: color, size, style, configuration, and version. It doesn't document adding further product dimensions through setup. If you need more descriptive data, use product or category attributes, which describe a product without creating new variants."
  - q: "Is the version dimension turned on in every environment?"
    a: "No. Since version 10.0.36 the version dimension is on by default for new systems, but not for older systems upgraded to 10.0.36 or later. An admin turns it on under System administration > Setup > License configuration with the Product dimension - Version key, in maintenance mode. It isn't supported in vendor catalogs or Commerce orders."
  - q: "Can several legal entities share one released product instead of maintaining copies?"
    a: "Yes, with cross-company product sharing from version 10.0.43. It needs the Master company data sharing and Cross-company data sharing for products features, and the sharing policies must be created before products exist. Dual-write and Dynamics 365 Commerce aren't supported with it, and BOMs, formulas, and routes aren't shared in the provided templates, so check those limits first."
  - q: "Where do I create a product master?"
    a: "Go to Product information management > Products > Product masters. There you pick the configuration technology and dimension group, create the variants, and then use Release products to make the master available in one or more legal entities."
---

Dynamics 365 product information management (PIM) is the part of Supply Chain Management that keeps one shared product definition for the whole company. You define a product once, with number, name, description, dimensions, and attributes. Then you release it to each legal entity that buys, stocks, sells, or produces it. Each entity adds only its local settings.

The value isn't the data entry screen. It's the split between "what is this product" and "how does this company use it". Get that split right early, and most product data problems in Supply Chain Management never appear.

## What is Dynamics 365 product information management?

Dynamics 365 product information management is a set of processes and pages for managing product definitions centrally across a company's supply chain. Microsoft describes product information as "the backbone of supply chain and retail applications".

According to Microsoft Learn, a product is primarily defined by a product number, name, and description. The full shared definition also covers:

- **Product type:** item or service
- **Product subtype:** distinct product or product master
- **Variant model:** product dimensions, dimension groups, nomenclature and configuration models
- **Units of measure** and their conversions
- **Translations** for all names and descriptions
- **Categories**, product attributes, and category attributes
- **Images and attachments**, such as supplier spec sheets

A newer convenience: hovering over a product number shows a Copilot-powered product summary. It highlights key product details and draws on data from the pages your role uses most.

## What is the difference between a product and a product master?

A distinct product is one fixed item with no choices. A product master is the parent record for a product family. It holds the shared definition and the rules from which distinct **product variants** are generated.

Variants come from product dimensions. Supply Chain Management has five: color, size, style, configuration, and version. You combine them in dimension groups and assign the group to a [product master](https://www.m365.fm/entity/product-master/). A product master needs at least one product dimension before it can have variants.

Microsoft's own example: jeans in three colors and six sizes give 18 possible combinations, but only 9 variants are created because not every size exists in every color. You create only the combinations you actually sell.

Two rules prevent common mistakes:

1. **Physical dimensions don't create variants.** Weight, height, and volume are set on the product master and shared by all variants.
2. **Version is special.** It has no group, because versions are created during the product lifecycle as they're needed. Since version 10.0.36 it's on by default only for new systems. It isn't supported in vendor catalogs or Commerce orders.

## Which configuration technology should you choose?

Choose based on whether you know every combination before the order arrives. Microsoft Learn is explicit: a product can't be converted from one configuration model to another after implementation.

| Configuration technology | How variants are defined | Typical fit | Watch out for |
|---|---|---|---|
| Predefined variants | Fixed combinations of product dimension values, created up front | Apparel, distribution, standard catalogs | Variant count grows with every new color or size |
| Dimension-based configuration | Configuration dimension selects lines in one shared BOM (global BOM) | Manufacturers with controlled options, such as motor or voltage | Variants must be created in the company where the BOM is created |
| Constraint-based configuration | Product configuration model with attributes and constraints (regular expressions or table constraints) | Made-to-order equipment with many interdependent options | Model design effort and testing before go-live |

My rule of thumb: if sales staff can pick from a list, use predefined variants. If the customer's choices change the [bill of materials](https://www.m365.fm/entity/bill-of-materials/) and some combinations are impossible, go constraint-based. Dimension-based sits in between and suits product families that share most of their build.

## What is a released product in Dynamics 365?

A released product is a shared product definition released to a specific legal entity. Microsoft Learn states that you can release products in bulk to one or many legal entities at the same time.

The shared definition answers what the product is. The [released product](https://www.m365.fm/entity/released-product/) answers how one company uses it. Each legal entity completes its own configuration, for example released product details, default order settings, attributes, and categories. Nobody retypes the shared name, description, or dimensions.

| | Shared product | Released product |
|---|---|---|
| Scope | Whole company, all legal entities | One legal entity |
| Answers | What the product is | How this company uses it |
| Typical data | Number, name, description, type, subtype, dimensions, translations | Released product details, default order settings, attributes, categories |
| Created by | Defining the product or product master | Releasing it to the legal entity |

For product masters, the path is **Product information management > Products > Product masters**, then select **Release products**, choose the products and the target companies, and finish the wizard.

Release isn't the end. The **Released product maintenance** workspace shows a **Recently released** list for products released within a configurable time fence and an **Open cases** list for unfinished product change cases. Validation flags products where the required setup for the legal entity isn't complete, with links to pages such as text translations.

If you run many legal entities with the same products, cross-company product sharing (version 10.0.43 or later) lets companies share one released product record. It has real limits: no dual-write, no Commerce, BOMs and routes stay per company, and the sharing policies must exist before products are created.

## How does product data move between Dynamics 365 and other systems?

Product definitions can start in Supply Chain Management or be imported from product lifecycle management (PLM), product data management (PDM), or another PIM system. A large set of data entities supports export and import of product definitions between instances, so one instance can act as the product master for others.

For distribution to other apps, Supply Chain Management exports product definitions to [Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/). From there, apps such as Dynamics 365 Sales use the same product data. PIM owns the definition, and Sales uses it for sales work.

My recommendation: decide on one system of record per attribute before go-live. Engineering data comes from PLM, commercial texts from PIM, and local settings from the released product. Two systems editing the same field is how the "wrong spec sheet" problem comes back.

## What are the most common PIM design mistakes?

Most problems come from decisions made in the first weeks of an implementation:

- **Wrong configuration technology.** It can't be converted later, so test it with real products first.
- **Variants for descriptive data.** Material or brand belong in attributes, not in product dimensions.
- **Release treated as done.** Use the Released product maintenance workspace until local setup is complete.
- **Copies per department.** A product family belongs in one master. The same idea drives [product-process-resource models in production](https://www.m365.fm/community/u/mirko-p/blog/ppr-model-production-single-source-of-truth/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/supply-chain/pim/product-information
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/pim/product-dimensions
- https://learn.microsoft.com/en-us/training/modules/get-started-supply-chain-management-dyn365-supply-chain-mgmt/10-prod-info-mngt
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/pim/tasks/release-dimension-based-product-master
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/pim/share-products-across-companies
