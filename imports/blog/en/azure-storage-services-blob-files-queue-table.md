---
title: "Azure Storage Services: Blob vs Files vs Queue vs Table"
summary: "Azure Storage services compared: when to use Blob, Files, Queue or Table storage, which account types support them and the limits that decide the choice."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [azure-storage-account, azure-blob-storage, azure-files, azure-queue-storage, azure-table-storage, azure-storage-redundancy]
video: 4uf42Tt-PtE
video_title: "Azure Storage Accounts Explained: Blob, File, Queue & Table"
video_date: 2026-12-11
keypoints:
  - "An Azure storage account is the container for Azure Storage data services, and each service gets its own endpoint, such as <account>.blob.core.windows.net."
  - "Only the Standard general-purpose v2 account type supports Blob, Files, Queue and Table storage together. Premium account types each support one service."
  - "Blob Storage has three blob types: block blobs for files, append blobs for logging and page blobs for random access, which back Azure VM disks."
  - "Hot, cool, cold and archive access tiers apply only to block blobs. Archive is offline and can take up to 15 hours to rehydrate."
  - "A Queue Storage message can be up to 64 KB, delivery is at least once and Storage queues give no ordering guarantee."
  - "Table Storage is a schemaless NoSQL key/attribute store. An entity can be up to 1 MB with up to 252 properties."
faq:
  - q: "Can I use all four Azure Storage services in a premium storage account?"
    a: "No. Premium block blob accounts support Blob Storage only, premium file share accounts support Azure Files only, and premium page blob accounts support page blobs only. If you need blobs, file shares, queues and tables in one account, use Standard general-purpose v2."
  - q: "Should I still create general-purpose v1 or legacy Blob Storage accounts?"
    a: "No. Microsoft says general-purpose v1 is being retired and advises upgrading existing general-purpose v1 and legacy Blob Storage accounts to general-purpose v2. Classic (ASM) storage accounts were already retired on August 31, 2024."
  - q: "Are folders in Blob Storage real directories?"
    a: "Not by default. Blob Storage uses a flat namespace, and the folder you see is part of the blob name. If you need real directories, enable the hierarchical namespace of Azure Data Lake Storage on the account."
  - q: "Is Azure Table Storage the same as Azure Cosmos DB for Table?"
    a: "They share concepts and an SDK but are different services. Microsoft describes Cosmos DB for Table as the newer option with higher performance and availability, global distribution and automatic secondary indexes, and its entities can be up to 2 MB instead of 1 MB."
  - q: "Is data in all four services encrypted?"
    a: "Yes. Azure Storage encrypts all data written to a storage account before it is persisted and decrypts it on retrieval. You can use Microsoft-managed keys or manage your own keys in Azure Key Vault."
---

Azure Storage services are four data services inside one Azure storage account: Blob Storage for unstructured files, Azure Files for managed file shares, Queue Storage for messages between application components and Table Storage for schemaless structured data. You pick the service by data shape and access pattern, and the storage account type decides which services you can combine.

| Service | Stores | Access | Typical use |
|---|---|---|---|
| Blob Storage | Unstructured objects (text and binary) | HTTPS, SFTP, NFS 3.0 | Images, video, backups, logs, data lakes |
| Azure Files | Files in managed shares | SMB, NFS (premium), HTTPS (REST) | Shared drives, lift-and-shift apps |
| Queue Storage | Messages up to 64 KB | HTTPS | Work items between app components |
| Table Storage | Schemaless entities up to 1 MB | HTTPS (REST, OData) | Key-based lookups, metadata |

Azure managed disks for virtual machines are also part of Azure Storage but sit outside this comparison.

## What is an Azure storage account?

An Azure storage account is the resource that holds your Azure Storage data and gives each service its own endpoint. The account name must be 3 to 24 characters long, contain only numbers and lowercase letters and be unique across Azure, because it becomes part of every URL.

| Service | Standard endpoint |
|---|---|
| Blob Storage | `https://<account>.blob.core.windows.net` |
| Azure Files | `https://<account>.file.core.windows.net` |
| Queue Storage | `https://<account>.queue.core.windows.net` |
| Table Storage | `https://<account>.table.core.windows.net` |

Encryption and redundancy are set per account: Azure Storage encrypts all data written to it, and the redundancy option (LRS, ZRS, GRS, GZRS and read-access variants) controls how many copies exist and where. The [Azure storage account entity page](https://www.m365.fm/entity/azure-storage-account/) collects related topics.

## Which Azure storage account types support which services?

Only Standard general-purpose v2 supports all four services in one account. Premium account types run on SSDs and are each limited to a single service.

| Account type | Supported services | Use it for |
|---|---|---|
| Standard general-purpose v2 | Blob (incl. Data Lake Storage), Files, Queue, Table | Most scenarios, Microsoft's recommended default |
| Premium block blobs | Blob Storage only | High transaction rates, small objects, low latency |
| Premium file shares | Azure Files only | Enterprise file shares, SMB and NFS |
| Premium page blobs | Page blobs only | Random read/write workloads |

My recommendation: start with Standard general-purpose v2 and only create a separate premium account when a single workload has proven latency or IOPS needs.

## What is Azure Blob Storage used for?

Blob Storage is an object store for text and binary data such as images, videos, backups and log files. Clients reach it over HTTPS, SFTP or NFS 3.0.

There are three blob types:

- **Block blobs** for uploading files and media. A block blob can grow to about 190.7 TiB.
- **Append blobs** for operations that only add data at the end, such as logs. The maximum is slightly more than 195 GiB.
- **Page blobs** as collections of 512-byte pages for random read and write. Azure virtual machine disks are backed by page blobs, with a maximum of 8 TiB per page blob.

### How do blob access tiers work?

Access tiers trade storage cost against access cost and apply only to block blobs. Hot is for frequently used data. Cool, cold and archive have minimum storage periods of 30, 90 and 180 days.

Archive is an offline tier: data can take up to 15 hours to rehydrate, and archive can't be the account's default tier. My rule of thumb: don't archive anything a person might need on the same day.

By default, Blob Storage has a flat namespace, so the folders you see are part of the blob name. For analytics workloads that need real directories, read [when to enable the Data Lake Storage hierarchical namespace](https://www.m365.fm/community/u/mirko-p/blog/azure-data-lake-storage-hierarchical-namespace-when-to-enable/).

## When should you use Azure Files instead of Blob Storage?

Use Azure Files when an application or user expects a file system, with paths and a mapped drive. Microsoft positions it for lift-and-shift apps that use native file system APIs and for replacing or supplementing on-premises file servers and NAS devices.

Azure Files offers SMB shares in general-purpose v2 accounts. NFS shares require the premium file shares account type. For the file-server decision in detail, see [what Azure Files is and whether it can replace a file server](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-files-replace-file-server/).

## What is Azure Queue Storage, and when is Service Bus better?

Queue Storage decouples application components: one writes a message, and a worker processes it later. A message can be up to 64 KB (48 KB with Base64 encoding), and a queue can hold millions of messages.

Delivery is at least once, so workers must handle duplicates. Storage queues give no ordering guarantee.

| Need | Queue Storage | Service Bus queue |
|---|---|---|
| Max message size | 64 KB | 256 KB, 1 MB or 100 MB, by tier |
| FIFO ordering | No | Yes, with sessions |
| Max queue size | Up to the account capacity (5 PiB) | 1 GB to 80 GB |
| Delivery | At least once | At least once or at most once |

Microsoft suggests Storage queues when a queue must hold more than 80 GB of messages, when workers need to track processing progress of a message and when you need server-side logs of all queue transactions. My recommendation for larger payloads: store the data in a blob and put only its reference in the message. When you need ordering or transactions, compare [Azure Service Bus queues and topics](https://www.m365.fm/community/u/mirko-p/blog/azure-service-bus-queues-vs-topics/).

## When should you use Azure Table Storage?

Table Storage is a schemaless NoSQL key/attribute store, so entities in one table can have different properties. It fits user data for web apps, address books, device information and other metadata.

Each entity has a partition key, a row key and a timestamp. The row key is unique within a partition. An entity can be up to 1 MB with up to 252 properties. My rule of thumb: design every frequent query around both keys, because together they identify one entity directly.

Microsoft calls Azure Cosmos DB for Table the newer option, with global distribution and automatic secondary indexes. My recommendation: use Table Storage for cheap, simple lookups by key, and move to Cosmos DB for Table once you need secondary indexes or global distribution.

## How do you choose the right Azure Storage service?

Choose by the shape of the data and how it is accessed, as in the overview table at the top. A persistent disk for a single VM belongs on Azure managed disks, not in a storage account service.

A typical app combines several services: images in Blob Storage, thumbnail jobs in a queue and photo metadata in a table, all in one general-purpose v2 account. My rule of thumb: put services in the same account when they share a lifecycle and security boundary, and split accounts when redundancy, network access or performance tier must differ.

## Sources

- [Introduction to Azure Storage](https://learn.microsoft.com/en-us/azure/storage/common/storage-introduction)
- [Storage account overview](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview)
- [Access tiers for blob data](https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview)
- [Understanding block blobs, append blobs, and page blobs](https://learn.microsoft.com/en-us/rest/api/storageservices/understanding-block-blobs--append-blobs--and-page-blobs)
- [Storage queues and Service Bus queues compared](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-azure-and-service-bus-queues-compared-contrasted)
- [Azure Table storage overview](https://learn.microsoft.com/en-us/azure/storage/tables/table-storage-overview)
