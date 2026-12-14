---
title: "Keep a Vector Index Up to Date in Azure AI Search"
summary: "Keep a vector index up to date in Azure AI Search with a scheduled indexer, change and deletion detection, and a clean rebuild when the embedding model changes."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [azure-ai-search, vector-search, embeddings, azure-openai, azure-blob-storage, rag]
video: L8R9da5xy7U
video_title: "Vector Databases   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "An Azure AI Search indexer with integrated vectorization chunks, embeds and indexes changed documents on every scheduled run."
  - "For Azure Storage, indexers detect changed blobs automatically through the built-in LastModified timestamps."
  - "Indexers don't track deletions. You need native blob soft delete or a soft delete metadata column, set up before the first indexer run."
  - "The shortest indexer schedule is 5 minutes and the longest is 1,440 minutes (24 hours)."
  - "The query vectorizer must match the embedding model used to encode your content, so a model change means re-embedding the whole corpus."
  - "The Azure OpenAI Embedding skill accepts up to 8,000 tokens per input and is charged at the Azure OpenAI Standard price."
faq:
  - q: "How often should the indexer run?"
    a: "As often as your users need fresh answers, within the allowed range of 5 minutes to 24 hours. Microsoft recommends a schedule for integrated vectorization so that changed documents and documents missed due to throttling get picked up. If a run is still busy when the next one is due, the next one is postponed."
  - q: "Can I update a single document without rerunning the indexer?"
    a: "Yes, with the push API. Send the document with the mergeOrUpload action, which Microsoft calls the most common action for incremental updates. If your vector fields are not stored, include the vector in the partial update; otherwise, it's dropped on reindexing."
  - q: "Why do deleted files still show up in search results?"
    a: "Because indexers don't track deletions in the data source. Without a deletion detection policy, the search document stays in the index as an orphan. Add native blob soft delete or a soft delete metadata column; if the policy was missing at the first run, build a new index and indexer."
  - q: "Does the enrichment cache save embedding costs?"
    a: "It can reduce reprocessing, because it keeps the output of each skill between runs so only changed skills and documents run again. It is still a preview feature without an SLA, it uses your Azure Storage account, and Microsoft advises against it for the SharePoint indexer. The cache documentation covers skills in general and says nothing specific about embedding skills, so test it with your skillset before you rely on it in production."
---

To keep a vector index up to date in Azure AI Search, let an indexer with integrated vectorization run on a schedule: it picks up new and changed documents, chunks them, calls your embedding model and writes the vectors to the index. Add a deletion detection policy, because indexers don't remove deleted files on their own.

That is the short version of what the video calls "vector ETL": extract changed content, transform it into chunks and embeddings, load the vectors with their metadata. The typical mistakes (orphaned documents and mixed embedding models) show up months later.

## How do you keep a vector index up to date in Azure AI Search?

Use the pull model: an indexer reads the data source, a skillset chunks and embeds the text, and the indexer writes chunks and vectors into the search index. Run it on a schedule and it processes only what changed.

Microsoft calls this integrated vectorization: vector encoding during indexing and during queries. The pipeline has three parts:

- **Data source and indexer:** retrieves raw content, for example from a Blob Storage container, Azure SQL or Cosmos DB, and drives the pipeline.
- **Skillset:** the Text Split skill chunks the text; the Azure OpenAI Embedding skill turns each chunk into a vector. Text Split is free; the embedding skill is charged at the Azure OpenAI Standard price.
- **Index with a vectorizer:** stores the vectors and converts query text into a vector with the same model at search time.

If you push documents from your own code instead, use the `mergeOrUpload` action. Microsoft describes it as the most common action for incremental updates. One trap: if a vector field has `stored` set to false, include the vector in every partial update, even when it didn't change, or it gets dropped.

## How does the indexer detect changed and deleted documents?

Changes are detected automatically for Azure Storage. Deletions are not detected at all unless you configure a policy.

For blobs, indexers track the built-in timestamps, so a blob with a newer `LastModified` value is processed again on the next run. Watch the edge cases Microsoft documents: renaming an ADLS Gen2 directory doesn't update the blob timestamps, so those blobs aren't reindexed. Changing document keys or paths breaks the indexer's tracking information.

For deletions you have two options:

| Option | How it works | Requirements |
|---|---|---|
| Native blob soft delete | The indexer sees soft-deleted blobs and removes the matching search documents | Blob soft delete enabled; blob versioning disabled; document key mapped to a blob property such as `metadata_storage_path`; not supported for Azure Files |
| Soft delete metadata column | You set custom metadata such as `IsDeleted` to `true`; the indexer removes the document; then you delete the file | A `dataDeletionDetectionPolicy` on the data source |

The policy must exist from the very first indexer run. Documents deleted before the policy was in place stay in the index, and Microsoft suggests a new index and indexer in that case. Also set the soft delete retention period much longer than the indexer interval, because the indexer only removes a document if it sees the blob while it is still soft-deleted.

My rule of thumb: decide on deletion detection before you create the indexer, not after the first "why does it still find the old policy?" ticket.

## How often should the indexer run, and what does it cost?

Run it as often as freshness requires, between 5 minutes and 24 hours. Every run calls the embedding model only for new or changed content.

The schedule uses a restricted ISO 8601 duration such as `PT15M` or `PT2H`. If a run is still active when the next one is due, the next execution is postponed until the following scheduled time. For integrated vectorization, Microsoft recommends a schedule (for example, every 5 minutes) so the indexer can pick up calls that the Azure OpenAI endpoint throttled.

Cost comes mostly from embedding calls. Azure OpenAI tokens-per-minute limits apply per model and per subscription, so Microsoft recommends one embedding model per workload (indexing and querying), ideally deployed in different subscriptions, so a large reindex doesn't eat the quota of live searches. The enrichment cache (preview, no SLA, not recommended for production workloads) can store the output of each skill in Azure Storage so that only changed skills and documents run again. Microsoft says caching costs storage but lowers overall enrichment cost, and warns against it for the SharePoint indexer. The documentation doesn't mention embedding skills specifically, so measure the effect before you count on savings.

## What happens when you change the embedding model?

You re-embed everything. Vectors from different models don't share one vector space, and Microsoft states that "the vectorizer you set up must match the embedding model used to encode your content."

The dimensions must match too. If you set `dimensions` on the Azure OpenAI Embedding skill, the vector field must use the same value. `text-embedding-3-small` allows 1 to 1,536 dimensions, `text-embedding-3-large` 1 to 3,072, and `text-embedding-ada-002` is fixed at 1,536. A vector field's dimensions can't be changed after the field is created, so a model with different dimensions needs a new vector field or a new index. Equal dimensions don't make two models compatible either.

My recommendation for a model switch:

1. Create a new index with the new vector field definition and matching vectorizer.
2. Create a second indexer and skillset with the new model and let it rebuild the new index from the source data. Microsoft advises against backfilling through the existing indexer.
3. Point an index alias at the new index. Applications query the alias, so the switch needs no code change. Wait at least 10 seconds after remapping before you delete the old index.

Note that an alias can't be the target of an indexer, so the indexer always writes to the real index name. For more on tuning retrieval after such a change, see [Improve RAG accuracy on Azure](https://www.m365.fm/community/u/mirko-p/blog/improve-rag-accuracy-azure-chunking-retrieval/).

## Which metadata should every vector carry?

Every chunk needs its source reference, the embedding model name and version, and a timestamp. Without them you can't trace an answer back to a file or find what to rebuild after a model change.

| Field | Why it matters |
|---|---|
| Source path or URL | Citations in RAG answers, and the key for deletion |
| Parent document ID | Groups chunks of the same file, used by index projections |
| Embedding model and version | Shows which vectors a model change affects |
| Last modified or indexed time | Lets you check freshness and audit what was searchable when |

Keep these fields filterable so queries can filter by source or date and you can prove which content grounded an answer. If you're still choosing between search modes, [hybrid vs vector vs keyword search in Azure AI Search](https://www.m365.fm/community/u/mirko-p/blog/azure-ai-search-hybrid-search-vs-vector-search/) explains the trade-offs. For background on the terms, see the [vector search](https://www.m365.fm/entity/vector-search/) entry.

## Sources

- https://learn.microsoft.com/azure/search/vector-search-integrated-vectorization
- https://learn.microsoft.com/azure/search/search-howto-reindex
- https://learn.microsoft.com/azure/search/search-howto-index-changed-deleted-blobs
- https://learn.microsoft.com/azure/search/search-howto-schedule-indexers
- https://learn.microsoft.com/azure/search/cognitive-search-incremental-indexing-conceptual
- https://learn.microsoft.com/azure/search/cognitive-search-skill-azure-openai-embedding
- https://learn.microsoft.com/azure/search/search-how-to-alias
- https://learn.microsoft.com/azure/search/vector-search-how-to-migrate-embedding-models
