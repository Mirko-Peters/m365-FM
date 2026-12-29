---
title: "Modular monolith vs microservices: which to choose for .NET"
summary: "Modular monolith vs microservices: start with a modular monolith in .NET and extract a service only for a concrete scaling, isolation or ownership need."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [modular-monolith, microservices, dotnet, asp-net-core, application-insights, clean-architecture]
video: X97ESZdBq08
video_title: "Is Your Microservice Architecture a Ticking Time Bomb for Speed"
video_date: 2026-12-05
keypoints:
  - "My recommendation: start a new .NET system as a modular monolith and extract a service only when a module has a proven scaling, isolation or release need."
  - "A modular monolith is one deployable application that is divided into modules with explicit boundaries, usually by business capability."
  - "Microservices are small, independent services that are deployed independently and own their own data."
  - "Microsoft warns that long chains of synchronous HTTP calls between microservices hurt both performance and scalability."
  - "You can't make a single ACID transaction across microservices, so cross-service processes need eventual consistency."
  - "Distributed transactions in modern .NET need .NET 7 or later, run only on Windows and are off by default."
  - "Two services that constantly call each other or must be deployed together may belong in one service."
faq:
  - q: "Is a modular monolith the same as a traditional monolith?"
    a: "Both are deployed as one unit, but a modular monolith enforces boundaries inside the code. Each module owns its business rules and data, and other modules use only its public interface. Without those rules, you have an ordinary monolith with tidy folder names."
  - q: "Can a modular monolith scale horizontally on Azure?"
    a: "Yes. You run several instances of the whole application behind a load balancer, for example on Azure App Service. The limit is granularity: you duplicate the entire application, even if only one module is busy. If that waste becomes significant, the busy module is a candidate for extraction."
  - q: "Can you mix a modular monolith and microservices?"
    a: "Yes, and in my view it is often a sensible end state. Keep the core business flow in one deployable and run only the parts with a proven need as separate services. Microsoft also notes that logical boundaries don't have to map one-to-one to physical deployment."
  - q: "Does each module in a modular monolith need its own database?"
    a: "No. My recommendation is one database with a separate schema per module, and no module reading another module's tables. That keeps local transactions available and makes a later extraction easier, because you already know which data belongs to which module."
  - q: "Does switching from HTTP to gRPC fix slow microservices?"
    a: "Not if the design is the problem. Microsoft suggests evaluating efficient protocols such as gRPC, but a faster protocol doesn't shorten a long call chain. Remove unnecessary calls first, then make the remaining ones cheaper."
---

Modular monolith vs microservices: my recommendation for most .NET teams is to start with a modular monolith, which gives you one deployment, in-process calls and local transactions. Choose microservices when a part of the system needs independent scaling, isolation or releases today and your team can operate a distributed system.

## What is the difference between a modular monolith and microservices?

A [modular monolith](https://www.m365.fm/entity/modular-monolith/) is one deployable application divided into modules with clear internal boundaries. [Microservices](https://www.m365.fm/entity/microservices/) put those boundaries on the network: each service is deployed independently and owns its data.

| Criterion | Modular monolith | Microservices |
|---|---|---|
| Deployment | One unit | One per service |
| Calls between parts | In-process method calls | HTTP, gRPC or messaging |
| Scaling | The whole application is duplicated | Each service on its own |
| Data consistency | Local ACID transactions are possible | Eventual consistency across services |
| Fault isolation | Limited: a crash can take down everything | Better, if callers handle faults correctly |
| Operations | One pipeline, one process to debug | Correlated logging, tracing, versioning per service |
| Changing a boundary | A refactoring in one codebase | A contract and data migration between services |

The "Changing a boundary" row and "One pipeline, one process to debug" are my assessment. The rest follows Microsoft's guidance.

A bad boundary in a monolith costs you a refactoring. The same mistake between two services also costs you an API version, a data move and coordinated releases.

## When should you choose a modular monolith vs microservices?

My rule: choose microservices only when you can name the problem that physical separation solves now.

The table shows my recommendations. The "Basis" column shows where Microsoft's guidance supports the reasoning.

| Your situation | Better fit | Basis |
|---|---|---|
| New product, domain boundaries still moving | Modular monolith | My judgment |
| One small team owns the whole application | Modular monolith | My judgment |
| Business flow needs all-or-nothing database writes | Modular monolith | Microsoft: no ACID across services |
| One part has a very different load profile | Extract that part | Microsoft: independent scaling |
| One part has stricter security requirements | Consider extracting that part | Microsoft: possible reason to split |
| Several stable teams block each other's releases | Microservices along team and domain lines | Microsoft: one team per service |
| No mature CI/CD, tracing or on-call practice | Modular monolith until that is in place | Microsoft: needs mature DevOps |

Microsoft's .NET guidance says that in some cases the costs of microservices outweigh the benefits, and that you might start with a monolithic application and later separate some features. It also warns: "If you can't deliver independent feature slices of the application, separating it only adds complexity."

The Microsoft pages I checked give no team-size number. My rule of thumb: count teams that need to release independently, not developers.

## Why are microservices slower than a monolith?

A call between microservices crosses the network and involves serialization, while a call between modules stays in the same process. One extra call may be acceptable. A long chain often isn't.

Microsoft's architecture guide describes the pattern: if service A calls B, which calls C, the added latency can become a problem. With synchronous HTTP, the original request gets no response until all internal calls have finished. If one of those calls is blocked, the whole request waits.

To check whether this affects you:

1. Open Application Map in [Application Insights](https://www.m365.fm/entity/application-insights/). It shows the calls between components, and you can filter connectors by call count, average call duration and error rate.
2. Look for connectors with a high call count compared with the number of user requests.
3. Open a slow request as an end-to-end trace and count the sequential calls.
4. Remove calls before you tune them: combine requests, keep a local read copy of the data, or move work that can wait to a queue. [Service Bus queues and topics](https://www.m365.fm/community/u/mirko-p/blog/azure-service-bus-queues-vs-topics/) cover the last case.

If two services still talk constantly, the boundary may be wrong. Microsoft's boundary checklist says chatty calls might be a symptom that the functions belong in the same service.

## How do transactions work in a modular monolith vs microservices?

In a modular monolith, one database transaction can cover several modules that share a database. Across microservices that each own their data, it can't, so you need eventual consistency.

With EF Core on a provider that supports transactions, all changes in one `SaveChanges` call succeed or fail together. If each module has its own `DbContext`, they can share a transaction on a relational database, as long as they share both the `DbConnection` and the `DbTransaction`.

Distributed transactions are a poor workaround. Support in `System.Transactions` came with .NET 7, for Windows only. `TransactionManager.ImplicitDistributedTransactions` is `false` by default, so an escalation throws a `NotSupportedException`. A service in a Linux container can't use this at all.

The usual replacement is the saga pattern: a sequence of local transactions, with compensating transactions to undo earlier steps after a failure. Your team has to design and test every compensation. If order and payment status must always change together, I would keep them in one process.

## How do you structure a modular monolith in .NET?

Split by business capability, such as orders, pricing and billing, and let the compiler and your tests protect the boundaries. This is the structure I recommend:

- **One project per module, plus a small contracts project.** Mark implementation types `internal`. Other modules reference only the contracts.
- **One `DbContext` and one schema per module.** Never join across module schemas. Ask the owning module instead.
- **Business rules inside the module.** [Rich EF Core entities](https://www.m365.fm/community/u/mirko-p/blog/ef-core-domain-model-rich-entities-not-dtos/) keep rules from leaking into shared service classes.
- **Architecture tests in CI.** Fail the pull request when a module references another module's internals.
- **One host.** A single ASP.NET Core application registers all modules.

One shortcut query into another module's tables can make a later extraction more expensive.

## When should you move from a modular monolith to microservices, or back?

Move a module into its own service when it has a measurable need to run separately. Merge microservices back when they can't change, deploy or respond without each other.

**My signs for extraction:** the module needs far more instances than the rest, needs separate access controls, or has a team that is regularly held up by the shared release. Move one module at a time. The Strangler Fig pattern lets consumers keep the same interface while you replace the functionality behind it.

**My signs for merging:** two services are nearly always released together, one request bounces between them, or you constantly combine their data. Microsoft's .NET guide says that running into this aggregation problem often "might be a reason to merge microservices".

My practical test: take your last five features and note the services, contracts and pipelines each one touched. If the same two services appear together almost every time, try merging that pair first.

## Sources

- [Common web application architectures (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures)
- [Microservices architecture style (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices)
- [Identify microservice boundaries (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries)
- [Microservices assessment and readiness (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/microservices-assessment)
- [Challenges and solutions for distributed data management (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/distributed-data-management)
- [Data sovereignty per microservice (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/data-sovereignty-per-microservice)
- [Logical versus physical architecture (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/logical-versus-physical-architecture)
- [Designing a microservice-oriented application (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/multi-container-microservice-net-applications/microservice-application-design)
- [Design patterns for microservices (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/microservices/design/patterns)
- [Using transactions in EF Core (Microsoft Learn)](https://learn.microsoft.com/ef/core/saving/transactions)
- [TransactionManager.ImplicitDistributedTransactions (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/api/system.transactions.transactionmanager.implicitdistributedtransactions?view=net-9.0)
- [Application Map in Application Insights (Microsoft Learn)](https://learn.microsoft.com/azure/azure-monitor/app/app-map)
