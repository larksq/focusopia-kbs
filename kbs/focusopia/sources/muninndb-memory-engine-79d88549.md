---
source_original_title: "Show HN: MuninnDB – ACT-R decay and Hebbian memory for AI agents"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "muninndb-memory-engine-79d88549"
source_nickname: "MuninnDB Memory Engine"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1772
focusopia_cluster_tags:
  - focusopia/cluster/muninndb-memory-engine-1772
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/muninndb-memory-engine-1772
---

# MuninnDB Memory Engine

## Source Metadata
```json
{
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 7,
  "title": "Show HN: MuninnDB – ACT-R decay and Hebbian memory for AI agents",
  "url": "https://github.com/scrypster/muninndb",
  "canonical_url": "https://github.com/scrypster/muninndb",
  "source_family": "JSON",
  "source_provider": "hn-algolia",
  "source_query": "\"ai agents\" \"memory layers\"",
  "source_parser_type": "hn-algolia-json",
  "author": "mjbonanno",
  "site_name": "github.com",
  "published_at": "2026-03-03T17:53:00Z",
  "updated_at": "2026-03-03T17:53:00Z",
  "observed_at": "2026-05-07T02:19:14.795Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-03-03T17:53:00.000Z",
    "previousUpdatedAt": "2026-03-03T17:53:00.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 2
  }
}
```

## Excerpt
Collected for topic: AI agents, autonomy, and verification. Focus on agentic systems: multi-agent workflows, memory layers, orchestration, and verifier-style oversight to make autonomous systems safer, more reliable, and more useful. Hi HN, After building several AI agent systems, I kept running into the same frustrat…

## Metadata Text
Show HN: MuninnDB – ACT-R decay and Hebbian memory for AI agents Hi HN, After building several AI agent systems, I kept running into the same frustration: memory layers that are either static vector stores or fragile prompt hacks. Retrieval is opaque, forgetting happens at the wrong time, and associations don’t form naturally. So I threw away the two production memory systems I had and built something different. MuninnDB is a purpose-built cognitive memory database where memories (called engrams) are first-class citizens that: - Strengthen with repeated co-activation (Hebbian learning)
- Decay over time using a verbatim ACT-R formula
- Automatically form bidirectional associations
- Track their own Bayesian confidence
- Return a full mathematical “Why” explanation on every retrieval Everything runs as a single static Go binary (embedded Pebble LSM storage + HNSW + BM25). No external services, no Redis&#x2F;Postgres&#x2F;Pinecone, and no LLM in the hot path. One command (muninn init) auto-configures it with Cursor, Claude Desktop, VS Code, and any other MCP-compatible tool. The core call is dead simple: Activate(context) returns ranked results + explainable scoring. Background workers handle learning and decay on every read. GitHub: https:&#x2F;&#x2F;github.com&#x2F;scrypster&#x2F;muninndb 
Website + docs + install (one-liner): https:&#x2F;&#x2F;muninndb.com 
Quick 13-minute demo video: https:&#x2F;&#x2F;www.youtube.com&#x2F;watch?v=b29wl0ehrQI It’s very early (alpha, ~10 days old), but already functional and I’m using it daily. Would love honest feedback or questions from anyone working on agent memory, long-term RAG, or cognitive architectures. Thanks! Author: mjbonanno. HN points: 2. HN comments: 7. Collected for the Focusopia topic "AI agents, autonomy, and verification". Collector provider: hn-algolia. Observed host: github.com. Matched query terms: "ai agents" "memory layers". Topic summary: Focus on agentic systems: multi-agent workflows, memory layers, orchestration, and verifier-style oversight to make autonomous systems safer, more reliable, and more useful.

## Source Text
Show HN: MuninnDB – ACT-R decay and Hebbian memory for AI agents Hi HN, After building several AI agent systems, I kept running into the same frustration: memory layers that are either static vector stores or fragile prompt hacks. Retrieval is opaque, forgetting happens at the wrong time, and associations don’t form naturally. So I threw away the two production memory systems I had and built something different. MuninnDB is a purpose-built cognitive memory database where memories (called engrams) are first-class citizens that: - Strengthen with repeated co-activation (Hebbian learning)
- Decay over time using a verbatim ACT-R formula
- Automatically form bidirectional associations
- Track their own Bayesian confidence
- Return a full mathematical “Why” explanation on every retrieval Everything runs as a single static Go binary (embedded Pebble LSM storage + HNSW + BM25). No external services, no Redis&#x2F;Postgres&#x2F;Pinecone, and no LLM in the hot path. One command (muninn init) auto-configures it with Cursor, Claude Desktop, VS Code, and any other MCP-compatible tool. The core call is dead simple: Activate(context) returns ranked results + explainable scoring. Background workers handle learning and decay on every read. GitHub: https:&#x2F;&#x2F;github.com&#x2F;scrypster&#x2F;muninndb 
Website + docs + install (one-liner): https:&#x2F;&#x2F;muninndb.com 
Quick 13-minute demo video: https:&#x2F;&#x2F;www.youtube.com&#x2F;watch?v=b29wl0ehrQI It’s very early (alpha, ~10 days old), but already functional and I’m using it daily. Would love honest feedback or questions from anyone working on agent memory, long-term RAG, or cognitive architectures. Thanks! Author: mjbonanno. HN points: 2. HN comments: 7. Collected for the Focusopia topic "AI agents, autonomy, and verification". Collector provider: hn-algolia. Observed host: github.com. Matched query terms: "ai agents" "memory layers". Topic summary: Focus on agentic systems: multi-agent workflows, memory layers, orchestration, and verifier-style oversight to make autonomous systems safer, more reliable, and more useful.
