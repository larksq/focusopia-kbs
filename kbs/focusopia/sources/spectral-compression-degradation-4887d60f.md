---
source_original_title: "Predicting LLM Compression Degradation from Spectral Statistics"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "spectral-compression-degradation-4887d60f"
source_nickname: "Spectral Compression Degradation"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1835
focusopia_cluster_tags:
  - focusopia/cluster/spectral-compression-degradation-1835
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/spectral-compression-degradation-1835
---

# Spectral Compression Degradation

## Source Metadata
```json
{
  "topic_slug": "systematic-investing-trading-and-market-analysis",
  "topic_title": "Systematic investing, trading, and market analysis",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 69,
  "title": "Predicting LLM Compression Degradation from Spectral Statistics",
  "url": "http://arxiv.org/abs/2604.18085v1",
  "canonical_url": "http://arxiv.org/abs/2604.18085",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Systematic investing, trading, and market analysis",
  "source_parser_type": "arxiv-atom",
  "author": "Mingxue Xu",
  "site_name": "arXiv",
  "published_at": "2026-04-20T11:01:19.000Z",
  "updated_at": "2026-04-20T11:01:19.000Z",
  "observed_at": "2026-05-07T02:22:30.410Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-04-20T11:01:19.000Z",
    "previousUpdatedAt": "2026-04-20T11:01:19.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Systematic investing, trading, and market analysis. Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes. Matrix-level low-rank compression is a promising way to reduce the cost of la…

## Metadata Text
Predicting LLM Compression Degradation from Spectral Statistics Matrix-level low-rank compression is a promising way to reduce the cost of large language models, but running compression and evaluating the resulting models on language tasks can be prohibitively expensive. Can compression-induced degradation be predicted before committing to this compute? We systematically analyze the Qwen3 and Gemma3 model families across four representative low-rank compression methods: vanilla SVD, two ASVD variants, and SVD-LLM. We find that stable rank and information density, measured in bits per parameter, dominate performance degradation. The interaction term $γ\cdot \barρ_s$, defined as compression ratio times stable rank, is a robust predictor of accuracy degradation, achieving leave-one-out cross-validation Pearson correlations of $0.890$ for attention layers and $0.839$ for MLP layers. We provide theoretical intuition for why this predictor succeeds by connecting it to standard SVD truncation bounds and error composition mechanisms in transformer layers. These findings enable a predict-then-compress workflow: compute $γ\cdot \barρ_s$ from weights, estimate degradation, and invest compute only in desirable configurations. Authors: Mingxue Xu. Collected for the Focusopia topic "Systematic investing, trading, and market analysis". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Systematic investing, trading, and market analysis. Topic summary: Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes.

## Source Text
Predicting LLM Compression Degradation from Spectral Statistics Matrix-level low-rank compression is a promising way to reduce the cost of large language models, but running compression and evaluating the resulting models on language tasks can be prohibitively expensive. Can compression-induced degradation be predicted before committing to this compute? We systematically analyze the Qwen3 and Gemma3 model families across four representative low-rank compression methods: vanilla SVD, two ASVD variants, and SVD-LLM. We find that stable rank and information density, measured in bits per parameter, dominate performance degradation. The interaction term $γ\cdot \barρ_s$, defined as compression ratio times stable rank, is a robust predictor of accuracy degradation, achieving leave-one-out cross-validation Pearson correlations of $0.890$ for attention layers and $0.839$ for MLP layers. We provide theoretical intuition for why this predictor succeeds by connecting it to standard SVD truncation bounds and error composition mechanisms in transformer layers. These findings enable a predict-then-compress workflow: compute $γ\cdot \barρ_s$ from weights, estimate degradation, and invest compute only in desirable configurations. Authors: Mingxue Xu. Collected for the Focusopia topic "Systematic investing, trading, and market analysis". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Systematic investing, trading, and market analysis. Topic summary: Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes.
