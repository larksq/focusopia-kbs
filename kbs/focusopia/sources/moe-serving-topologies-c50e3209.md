---
source_original_title: "Rethinking Network Topologies for Cost-Effective Mixture-of-Experts LLM Serving"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "moe-serving-topologies-c50e3209"
source_nickname: "MoE Serving Topologies"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1767
focusopia_cluster_tags:
  - focusopia/cluster/moe-serving-topologies-1767
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/moe-serving-topologies-1767
---

# MoE Serving Topologies

## Source Metadata
```json
{
  "topic_slug": "systematic-investing-trading-and-market-analysis",
  "topic_title": "Systematic investing, trading, and market analysis",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 64,
  "title": "Rethinking Network Topologies for Cost-Effective Mixture-of-Experts LLM Serving",
  "url": "http://arxiv.org/abs/2605.00254v1",
  "canonical_url": "http://arxiv.org/abs/2605.00254",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Systematic investing, trading, and market analysis",
  "source_parser_type": "arxiv-atom",
  "author": "Junsun Choi, Sam Son, Sunjin Choi, Hansung Kim, Yakun Sophia Shao, Scott Shenker, Sylvia Ratnasamy, Borivoje Nikolic",
  "site_name": "arXiv",
  "published_at": "2026-04-30T21:35:22.000Z",
  "updated_at": "2026-04-30T21:35:22.000Z",
  "observed_at": "2026-05-07T02:22:30.410Z",
  "local_comparison": {
    "isKnownLocally": false,
    "isNewComparedToLocal": true,
    "previousPublishedAt": null,
    "previousUpdatedAt": null
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Systematic investing, trading, and market analysis. Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes. Mixture-of-experts (MoE) architectures have turned LLM serving into a cluster…

## Metadata Text
Rethinking Network Topologies for Cost-Effective Mixture-of-Experts LLM Serving Mixture-of-experts (MoE) architectures have turned LLM serving into a cluster-scale workload in which communication consumes a considerable portion of LLM serving runtime. This has prompted industry to invest heavily in expensive high-bandwidth scale-up networks. We question whether such costly infrastructure is strictly necessary. We present the first systematic cross-layer analysis of network cost-effectiveness for MoE LLM serving, comparing four representative XPU (e.g., GPU/TPU) topologies (scale-up, scale-out, 3D torus, and 3D full-mesh). We find that lower-cost switchless topologies are more cost-effective than the scale-up topology across all serving scenarios explored, improving cost-effectiveness by 20.6-56.2%. In particular, the 3D full-mesh topology is Pareto-optimal in terms of the performance-cost tradeoff. We also find that current scale-up link bandwidths are over-provisioned: reducing the link bandwidth improves throughput per cost by up to 27%. A forward-looking analysis of upcoming GPU generations indicates that the cost-performance advantage of switchless networks will likely persist. Authors: Junsun Choi, Sam Son, Sunjin Choi, Hansung Kim, Yakun Sophia Shao, Scott Shenker, Sylvia Ratnasamy, Borivoje Nikolic. Collected for the Focusopia topic "Systematic investing, trading, and market analysis". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Systematic investing, trading, and market analysis. Topic summary: Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes.

## Source Text
Rethinking Network Topologies for Cost-Effective Mixture-of-Experts LLM Serving Mixture-of-experts (MoE) architectures have turned LLM serving into a cluster-scale workload in which communication consumes a considerable portion of LLM serving runtime. This has prompted industry to invest heavily in expensive high-bandwidth scale-up networks. We question whether such costly infrastructure is strictly necessary. We present the first systematic cross-layer analysis of network cost-effectiveness for MoE LLM serving, comparing four representative XPU (e.g., GPU/TPU) topologies (scale-up, scale-out, 3D torus, and 3D full-mesh). We find that lower-cost switchless topologies are more cost-effective than the scale-up topology across all serving scenarios explored, improving cost-effectiveness by 20.6-56.2%. In particular, the 3D full-mesh topology is Pareto-optimal in terms of the performance-cost tradeoff. We also find that current scale-up link bandwidths are over-provisioned: reducing the link bandwidth improves throughput per cost by up to 27%. A forward-looking analysis of upcoming GPU generations indicates that the cost-performance advantage of switchless networks will likely persist. Authors: Junsun Choi, Sam Son, Sunjin Choi, Hansung Kim, Yakun Sophia Shao, Scott Shenker, Sylvia Ratnasamy, Borivoje Nikolic. Collected for the Focusopia topic "Systematic investing, trading, and market analysis". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Systematic investing, trading, and market analysis. Topic summary: Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes.
