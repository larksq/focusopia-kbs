---
source_original_title: "News Harvesting from Google News combining Web Scraping, LLM Metadata Extraction and SCImago Media Rankings enrichment: a case study of IFMIF-DONES"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "google-news-harvesting-2b324d34"
source_nickname: "Google News Harvesting"
doc_type: short
full_text: sources/google-news-harvesting-2b324d34.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Google News Harvesting

This paper presents a multi-stage methodology for building news datasets from Google News by combining web scraping, [[concepts/llm-extraction|LLM-based metadata extraction]], and SCImago Media Rankings enrichment. Using IFMIF-DONES as a case study, the author shows how to collect, validate, and normalize news records at scale while dealing with the practical limits of search-engine-based harvesting.

## Core contribution

The main contribution is a reproducible pipeline for news harvesting that improves coverage beyond proprietary databases by:

- scraping Google News across many region-language combinations
- using LLMs to extract structured metadata from articles
- enriching sources with SCImago Media Rankings
- filtering noise and validating records before analysis

## Key findings

- The pipeline was run across **81 region-language combinations**.
- It produced **1,482 validated records** after a **56% noise reduction**.
- Compared with licensed databases, Google News offered strong complementarity:
  - **MyNews**: 2,280 records
  - **ProQuest Newsstream**: 148 records
  - **76% of Google News records were exclusive** to Google News
- The harvested dataset included source types often missing from proprietary databases, such as:
  - specialized outlets
  - institutional communications
  - social media posts

## Methodological insights

The paper emphasizes that Google News can be a valuable but fragile source for dataset construction. Important challenges include:

- **Temporal instability**: results can change quickly, so collection must be synchronized.
- **Query caps**: Google News returns only **100 results per query**, forcing multi-stage collection strategies.
- **Noise and contamination**: results may include academic PDFs, false positives, and even pornographic pages inserted through black-hat SEO techniques.
- **LLM hallucinations**: LLM extraction works well on structured articles but needs validation because it can generate incorrect metadata.

These issues make the work relevant to [[concepts/data-quality-and-validation|data quality and validation]] and [[concepts/web-scraping|web scraping]] workflows where completeness and reliability matter as much as coverage.

## Implications

The paper argues that Google News can complement licensed news archives, especially for communication research and similar domains where source diversity matters. However, it requires:

- careful filtering
- triangulation across sources
- robust validation rules
- workflow design that accounts for search volatility and platform limits

## Relevance to systematic investing and market analysis

Although the case study is not about markets directly, the paper is relevant to [[concepts/news-data-pipelines|news-data pipelines]] used in systematic research. The same techniques could support:

- alternative news feeds for event-driven analysis
- source credibility scoring
- entity and metadata extraction at scale
- noisy, high-volume information filtering

This makes it useful background for building news-driven research systems in [[concepts/systematic-investing|systematic investing]] and [[concepts/event-driven-trading|event-driven trading]].

## Takeaway

Google News can provide broad, complementary coverage for building news datasets, but only if paired with disciplined scraping, LLM-assisted structuring, and rigorous validation.

## Related Concepts
- [[concepts/news-data-pipelines]]
- [[concepts/data-quality-and-validation]]
- [[concepts/llm-financial-news-analysis]]
- [[concepts/financial-knowledge-augmentation]]
- [[concepts/llm-financial-news-analysis]]
- [[concepts/financial-knowledge-augmentation]]
- [[concepts/out-of-sample-validation]]
