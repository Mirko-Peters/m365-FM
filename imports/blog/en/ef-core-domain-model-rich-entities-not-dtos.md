---
title: "EF Core Domain Model: How to Build Rich Entities, Not DTOs"
summary: "EF Core domain model guide: move business rules into entities, map value objects as complex types, use backing fields and return DTO projections."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [entity-framework-core, data-transfer-object, micro-orm, dotnet, csharp, clean-architecture]
video: YqIC4AyOnqg
video_title: "Stop Using Entity Framework Like This   DTO Factories, Micro ORM Mirage and How To Model Real Domain"
video_date: 2026-12-09
keypoints:
  - "A rich EF Core domain model puts business rules in entity methods. An anemic model keeps entities as property bags and moves the rules into services."
  - "Microsoft's .NET architecture guide says an anemic model is not an anti-pattern for simple CRUD services, but can be one for domains with many changing rules."
  - "EF Core reads and writes backing fields by default, so entities can expose read-only collections and private setters without breaking persistence."
  - "Complex types, introduced in EF Core 8, have value semantics and no hidden key. The EF Core docs suggest them over owned entity types for value objects."
  - "For read-only queries, projecting with Select into a DTO loads only the needed columns instead of whole entities."
  - "By default, all changes in one SaveChanges call run in a single transaction, if the database provider supports transactions."
faq:
  - q: "Do I need a parameterless constructor on my EF Core entities?"
    a: "Not necessarily. EF Core can call a constructor whose parameters match mapped properties, and the constructor may be private. It can't set navigation properties through a constructor, so a private parameterless constructor for EF Core plus a public one that enforces your rules is the simplest pattern."
  - q: "Should I use owned entity types or complex types for value objects?"
    a: "For new code on EF Core 8 or later, start with complex types. They are copied by value and have no hidden key. Owned entity types still fit when the data must live in a separate table. Complex types can't do that: they are always stored in the owner's table, either as columns or, since EF Core 10, as a JSON column."
  - q: "Can I use EF Core for writes and Dapper for reads in the same application?"
    a: "Yes. Microsoft's eShopOnContainers ordering service used EF Core behind the domain model and Dapper for its query side, returning ViewModels shaped for the client. The guide also says EF Core or plain ADO.NET work for queries, so the split is a choice, not a requirement."
  - q: "How does EF Core handle two users updating the same order?"
    a: "Configure a concurrency token, for example a [Timestamp] property mapped to a SQL Server rowversion column. If the row changed since it was loaded, SaveChanges throws DbUpdateConcurrencyException and your code decides how to resolve the conflict."
  - q: "Will a rich domain model make my EF Core queries slower?"
    a: "No, the query cost depends on what you load, not on the methods in your classes. Load full aggregates only when you change them, and project into DTOs with Select for screens and API responses."
---

An EF Core domain model is a set of entity classes that carry their own business rules, while EF Core only handles persistence. Instead of table-shaped classes with every rule in services, `Order` gets methods like `AddLine`, value objects map as complex types, collections hide behind backing fields, and callers get DTO projections.

This guide covers modeling. For how LINQ becomes SQL, see [EF Core LINQ to SQL translation: how queries really work](https://www.m365.fm/community/u/mirko-p/blog/ef-core-linq-to-sql-translation-how-it-works/).

## What is an anemic domain model in EF Core?

An anemic domain model is a set of entities that hold data but no behavior, with all logic in service classes. Microsoft's .NET microservices architecture guide calls it "just a procedural style design" and warns that moving all behavior into services leads to "spaghetti code or transaction scripts".

Typical signs:

- Entities have only public get/set properties and no methods.
- The same discount or shipping rule exists in two services or controllers.
- Changing one rule means editing several files.
- Testing a rule needs mocked services instead of one object.

For a simple CRUD service, the guide says an anemic model "is not an anti-pattern". It becomes one when a bounded context has "a lot of ever-changing business rules".

## How do you build a rich EF Core domain model?

A rich entity enforces its invariants through methods; EF Core persists its state through fields and mappings. The aggregate root, here `Order`, is the only entry point for changes to its children.

```csharp
public class Order
{
    private readonly List<OrderLine> _lines = new();

    public int Id { get; private set; }
    public Address ShippingAddress { get; private set; } = null!;
    public IReadOnlyCollection<OrderLine> Lines => _lines;

    private Order() { } // used by EF Core

    public Order(Address shippingAddress) => ShippingAddress = shippingAddress;

    public void AddLine(int productId, int quantity, decimal unitPrice)
    {
        if (quantity <= 0) throw new ArgumentOutOfRangeException(nameof(quantity));
        _lines.Add(new OrderLine(productId, quantity, unitPrice));
    }

    public decimal Total() => _lines.Sum(l => l.Quantity * l.UnitPrice);
}

public class OrderLine
{
    public int Id { get; private set; }
    public int ProductId { get; private set; }
    public int Quantity { get; private set; }
    public decimal UnitPrice { get; private set; }

    private OrderLine() { } // used by EF Core

    internal OrderLine(int productId, int quantity, decimal unitPrice)
    {
        ProductId = productId;
        Quantity = quantity;
        UnitPrice = unitPrice;
    }
}

public record Address
{
    public required string Street { get; init; }
    public required string City { get; init; }
    public required string PostCode { get; init; }
}
```

Callers can't add a line with a quantity of zero or less, and the total is calculated in one place. Microsoft's eShopOnContainers `Order` aggregate used the same pattern: `private set` properties and an `IReadOnlyCollection` over a private list.

## How do backing fields keep entities encapsulated?

A backing field is a private field that EF Core reads and writes instead of the public property. The EF Core docs state: "By default, EF will always read and write to the backing field - assuming one has been properly configured - and will never use the property."

EF Core finds backing fields by convention (`lines`, `_lines`, `_Lines`, `m_lines` or `m_Lines` for `Lines`) or via `HasField`. So `Lines` stays a read-only view while EF Core fills `_lines` on load.

## How do you map value objects with owned types or complex types?

A value object such as an address has no identity and is defined by its values. EF Core offers two mappings, and neither is discovered by convention.

| Option | Since | Identity | Storage | Use it when |
|---|---|---|---|---|
| Complex type (`ComplexProperty`, `[ComplexType]`) | EF Core 8 | None, compared by value | Owner's table; JSON column since EF Core 10 | Default choice for value objects like Address or Money |
| Owned entity type (`OwnsOne`, `OwnsMany`, `[Owned]`) | Before EF Core 8 | Hidden shadow key | Owner's table or a separate table | The data must live in its own table |
| Regular entity | Always | Own key | Own table | The concept has its own lifecycle and is queried on its own |

The owned entities page itself says that for a value object you should "consider using a complex type instead of an owned entity type", because complex types "have value semantics and no hidden key". Since EF Core 10, a complex property can be optional, and complex-type collections can map to a JSON column with `ToJson`. The docs recommend immutable complex types, like the `Address` record, so a change means assigning a new instance.

The mapping stays out of the domain class:

```csharp
modelBuilder.Entity<Order>(b =>
{
    b.ComplexProperty(o => o.ShippingAddress);
    b.HasMany(o => o.Lines).WithOne();
    b.Navigation(o => o.Lines).UsePropertyAccessMode(PropertyAccessMode.Field);
});

modelBuilder.Entity<OrderLine>()
    .Property(l => l.UnitPrice).HasPrecision(18, 2);
```

My rule of thumb: entities speak business language, Fluent API configuration speaks database language. Column names and decimal precision belong in the configuration.

## Should EF Core entities be returned to the UI or API?

No. Load entities to change them; return DTOs to read. The EF Core performance docs show that full entities transfer unneeded columns, and that `Select` tells EF "which columns to project out".

```csharp
public record OrderSummaryDto(int Id, int LineCount, decimal Total);

var orders = await db.Orders
    .Select(o => new OrderSummaryDto(
        o.Id,
        o.Lines.Count(),
        o.Lines.Sum(l => l.Quantity * l.UnitPrice)))
    .ToListAsync();
```

This projection returns no entities, so nothing is change-tracked. Read-only queries that need entities can use `AsNoTracking`. Microsoft's architecture guide adds that explicit DTO classes act as contracts and are "definitely better for public APIs" than dynamic types.

## When is a micro ORM like Dapper the better choice?

A micro ORM fits narrow, read-heavy queries where you want full control over the SQL. Microsoft's eShopOnContainers ordering service used Dapper on the query side: queries don't change data, so they don't need the write side's aggregate rules. The guide notes that EF Core or plain ADO.NET work for queries too.

On the write side, you would give up what EF Core does for you:

- **Unit of work:** all changes in one `SaveChanges` call are applied in a transaction if the provider supports transactions, so an order and its lines save together or not at all.
- **Change tracking:** EF Core detects added, modified and removed children of a loaded aggregate.
- **Concurrency:** a concurrency token such as a `[Timestamp]` property makes `SaveChanges` throw `DbUpdateConcurrencyException` when someone else changed the row.

If you only need hand-written SQL for a few reports, EF Core runs it too: `SqlQuery` returns unmapped types since EF Core 8, and `FromSql` turns parameters into SQL parameters, which protects against SQL injection.

My recommendation: EF Core and a rich model for commands, `Select` projections for most reads, and a micro ORM only for hot queries where profiling shows a need.

## Related

- [Entity Framework Core](https://www.m365.fm/entity/entity-framework-core/)
- [Data transfer object](https://www.m365.fm/entity/data-transfer-object/)
- [Micro ORM](https://www.m365.fm/entity/micro-orm/)

## Sources

- [Owned entity types (Microsoft Learn)](https://learn.microsoft.com/ef/core/modeling/owned-entities)
- [Complex types (Microsoft Learn)](https://learn.microsoft.com/ef/core/modeling/complex-types)
- [Backing fields (Microsoft Learn)](https://learn.microsoft.com/ef/core/modeling/backing-field)
- [Efficient querying (Microsoft Learn)](https://learn.microsoft.com/ef/core/performance/efficient-querying)
- [Using transactions (Microsoft Learn)](https://learn.microsoft.com/ef/core/saving/transactions)
- [Handling concurrency conflicts (Microsoft Learn)](https://learn.microsoft.com/ef/core/saving/concurrency)
- [Entity types with constructors (Microsoft Learn)](https://learn.microsoft.com/ef/core/modeling/constructors)
- [SQL queries (Microsoft Learn)](https://learn.microsoft.com/ef/core/querying/sql-queries)
- [Design a microservice domain model (Microsoft Learn)](https://learn.microsoft.com/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/microservice-domain-model)
- [Implement value objects (Microsoft Learn)](https://learn.microsoft.com/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/implement-value-objects)
- [Implement reads/queries in a CQRS microservice (Microsoft Learn)](https://learn.microsoft.com/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/cqrs-microservice-reads)
