---
title: "What Is a Vector Database? Meaning, Indexes and Azure Options"
summary: "What is a vector database? A store for embeddings that finds content by meaning, not keywords. How it works and when to use Cosmos DB, Azure SQL or AI Search."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [vector-store, embeddings, vector-search, azure-ai-search, cosmos-db, azure-sql-database]
video: zLvjT3yECHg
video_title: "What is a Vector Database? AI Search Explained in Plain English"
video_date: 2026-10-20
keypoints:
  - "A vector database stores and manages vector embeddings, numeric representations of data in a high-dimensional space, and searches them by similarity."
  - "An embedding is a vector of floating-point numbers where the distance between two embeddings correlates with the semantic similarity of the inputs."
  - "Microsoft distinguishes pure vector databases, which hold embeddings apart from the source data, from integrated ones that store vectors next to the original records."
  - "Approximate nearest neighbor indexes such as HNSW and DiskANN trade a little recall for much faster search on large vector sets."
  - "Azure Cosmos DB for NoSQL enables vector indexing and search by default and offers flat, quantizedFlat and diskANN vector index types."
  - "The vector data type and vector functions are generally available in SQL Server 2025, Azure SQL Database, Azure SQL Managed Instance and SQL database in Fabric."
  - "Vector search in Azure AI Search is available in all regions and on all tiers at no extra charge; embedding generation can still cost model usage."
faq:
  - q: "Is a vector database the same as a vector index?"
    a: "No. A vector index is the data structure, such as HNSW or DiskANN, that makes similarity search fast. A vector database or vector store is the system that stores the embeddings with their metadata, maintains that index and answers queries. Most Azure services build the index for you once you declare a vector field or vector policy."
  - q: "Can I change the embedding model after I have filled a vector database?"
    a: "Only by re-embedding your content. Vectors from different models live in different spaces, so a query vector from a new model can't be compared with stored vectors from the old one. In Azure AI Search, the query-time vectorizer must match the embedding model used to encode your content. Store the model name and version with every vector so you know what to rebuild."
  - q: "How many dimensions can a vector have in Azure Cosmos DB?"
    a: "The container vector policy defaults to 1,536 dimensions. The flat index type supports up to 505 dimensions, while quantizedFlat and diskANN support up to 4,096. Pick the index type before you load data, because an existing vector policy or index setting can't be modified, only dropped and re-added."
  - q: "Do I need a vector database for Microsoft 365 Copilot?"
    a: "No. Microsoft 365 Copilot uses the semantic index, a vectorized index over Microsoft Graph content that Microsoft enables automatically for every tenant without admin setup. You need your own vector database when you build a custom app or agent on Azure that must search your own documents or product data by meaning."
---

A vector database is a database that stores vector embeddings, lists of numbers that represent the meaning of text, images or other data, and finds items by similarity instead of exact matches. A query for "dog" can match a text about a "canine", because the two words sit close together in vector space. In Azure, you get this from Azure AI Search, Azure Cosmos DB, Azure SQL and Azure Database for PostgreSQL.

The practical question comes right after the definition: do you add a separate vector store, or switch on vector search in the database you already run? Below you get the building blocks in plain English first, then the Azure options side by side.

## What is a vector database, in plain English?

A vector database is a store for embeddings plus an index that answers "what is closest to this?" quickly. Microsoft defines it as "a database designed to store and manage vector embeddings, which are mathematical representations of data in a high-dimensional space."

Three terms carry the whole concept:

- **Vector:** an ordered list of numbers. Three numbers can describe a room (floor, wing, room number). Hundreds or thousands of numbers can describe a paragraph.
- **[Embedding](https://www.m365.fm/entity/embeddings/):** a vector produced by a machine learning model so that similar meaning leads to similar numbers. Microsoft puts it this way: the distance between two embeddings "is correlated with semantic similarity between two inputs."
- **[Vector search](https://www.m365.fm/entity/vector-search/):** converting the query into an embedding with the same model and returning the stored vectors closest to it, measured with cosine, dot product or Euclidean distance.

## How is a vector database different from a relational database?

A relational database finds exact values; a vector database finds the nearest meaning. A regular SQL query with `WHERE color = 'red'` only finds the literal string. Keyword search misses the file when a user types "budget report" and the file says "financial summary". A vector database closes that gap.

| | Relational table or keyword search | Vector database |
|---|---|---|
| Stores | Rows, columns, text | Embeddings with metadata or next to the source records |
| Query | Exact match or filter | Similarity to a query embedding |
| "dog" matches "canine" | Not by exact match | Yes, by conceptual similarity |
| Typical use | Orders, customers, stock levels | Similarity search, recommendations, RAG |

A vector database doesn't replace your relational data: order amounts, customer names and stock levels still belong in normal tables. That is why Microsoft also offers integrated options that keep both side by side.

## How does a vector database work?

It works in two phases: ingestion turns content into embeddings and indexes them, and querying turns the question into an embedding and looks up its nearest neighbors.

**Ingestion.** You split documents into chunks, send each chunk to an embedding model such as Azure OpenAI text-embedding-3-small, and store the resulting vector with metadata: source URL, timestamp, category and the model version.

**Indexing.** Comparing a query with every stored vector is exact but slow at scale. Approximate nearest neighbor (ANN) indexes trade a little accuracy, measured as recall, for much faster search. Common algorithms:

- **HNSW** (Hierarchical Navigable Small World) builds a layered graph and moves from a coarse layer to finer ones. Azure AI Search uses it and keeps the graph in memory.
- **IVF** (Inverted File) groups vectors into clusters and only searches the most promising ones.
- **DiskANN**, developed by Microsoft Research, is a graph index that uses SSDs and limited memory. Cosmos DB and the SQL Database Engine use it.

**Querying.** The question is embedded with the same model, the index returns the top k closest vectors, and your app or a language model uses the matching chunks. In retrieval-augmented generation (RAG), those chunks become the grounding context for the answer.

## Which vector database options does Azure offer?

Azure offers both styles Microsoft describes: a *pure* vector store that sits apart from the source data, and an *integrated* vector database where embeddings live next to the original records in a NoSQL or relational database.

| Option | Style | Index | Best fit |
|---|---|---|---|
| Azure AI Search (also the engine under Foundry IQ) | Search index separate from source | HNSW or exhaustive KNN | Document search and RAG over files, with hybrid keyword plus vector queries |
| Azure Cosmos DB for NoSQL | Integrated | flat, quantizedFlat, diskANN | Operational apps whose data already lives in Cosmos DB |
| Azure SQL Database, SQL Server 2025, SQL Managed Instance, SQL database in Fabric | Integrated | DiskANN vector index | Relational data where you want SQL filters and joins plus similarity |
| Azure Database for PostgreSQL flexible server | Integrated | pgvector extension | Teams already on PostgreSQL |

**Azure AI Search.** Vector search is available in all regions and on all tiers at no extra charge, though generating embeddings can incur model charges. Integrated vectorization lets an indexer chunk content with the Text Split skill and embed it with the AzureOpenAIEmbedding skill, and a vectorizer converts text queries at query time. Microsoft recommends running the indexer on a schedule to pick up changed documents. Services created before January 1, 2019 may not support vector workloads. For an agent setup, see [connecting Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

**Azure Cosmos DB for NoSQL.** Vector indexing and search are enabled by default. You define a container vector policy (path, data type, dimensions, distance function) and query with `VectorDistance` plus a `TOP N` clause. Microsoft recommends quantizedFlat up to about 50,000 vectors in scope and diskANN above that. Once enabled on a container, vector search can't be disabled, and it isn't supported on shared-throughput accounts.

**Azure SQL and SQL Server 2025.** The `vector` data type and functions such as `VECTOR_DISTANCE` are generally available. Vector indexes are generally available in Azure SQL Database, SQL database in Fabric and Azure SQL Managed Instance with the Always-up-to-date update policy, and in preview in SQL Server 2025 and in Managed Instance with the SQL Server 2025 update policy. Microsoft suggests exact search for under about 50,000 vectors. If you are new to the service, start with [what Azure SQL Database is](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-sql-database-beginners-guide/).

## When do you need a separate vector database?

You need a separate store when your content is unstructured, spread across many sources, and searched mostly as documents. Otherwise, vector search inside your existing database is usually simpler.

My rule of thumb:

1. **PDFs, Office files and web pages for a chatbot or agent:** Azure AI Search. You get chunking, embedding and hybrid queries in one place.
2. **App data already in Cosmos DB or Azure SQL:** keep the vectors next to the rows. You avoid a sync pipeline and can filter by tenant, price or status in the same query.
3. **Fewer than about 50,000 vectors after filters:** exact search is often enough, so don't tune ANN indexes before you have to.

## What are the common mistakes with vector databases?

Most problems come from data hygiene, not from the index.

- **Mixing embedding models.** Vectors from two models can't be compared. Store the model name and version with every vector and re-embed everything when you switch.
- **Re-embedding the whole corpus on every change.** Process only new or changed documents. Embedding calls consume model quota, and Azure OpenAI token-per-minute limits apply per model and subscription.
- **Missing metadata.** Without the source reference and timestamp, you can't show citations, trace a wrong answer or delete data for compliance.
- **Ignoring keywords.** Product codes, names and dates match better with keyword search. My recommendation: test hybrid queries before you go vector-only.

The fastest way to understand it is hands-on: create an Azure AI Search service, import 100 of your own documents with the Import data wizard in the Azure portal, and compare its results with a keyword query.

## Sources

- [What is a vector database? (Microsoft Learn, Azure Cosmos DB)](https://learn.microsoft.com/en-us/azure/cosmos-db/vector-database)
- [Vector search overview, Azure AI Search (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/vector-search-overview)
- [Relevance in vector search, HNSW and exhaustive KNN (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/vector-search-ranking)
- [Integrated vectorization in Azure AI Search (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/vector-search-integrated-vectorization)
- [Vector search in Azure Cosmos DB for NoSQL (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/vector-search)
- [Vector search and vector indexes in the SQL Database Engine (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/relational-databases/vectors/vectors-sql-server)
- [Enable and use pgvector in Azure Database for PostgreSQL flexible server (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector)
- [Understand embeddings in Azure OpenAI (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/understand-embeddings)
- [Semantic index for Microsoft 365 Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftsearch/semantic-index-for-copilot)
