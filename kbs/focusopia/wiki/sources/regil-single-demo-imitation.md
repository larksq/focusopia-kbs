---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2151
focusopia_cluster_tags:
  - focusopia/cluster/regil-single-demo-imitation-2151
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/regil-single-demo-imitation-2151
---

# ReGIL Single-Demo Imitation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-064c70e34768",
  "source_nickname": "ReGIL Single-Demo Imitation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T01:52:38.967Z",
  "batch_id": "manual-2026-06-10-a35f6495228f",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: ReGIL: Retrieval-Guided Imitation Learning from a Single Demonstration.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "ReGIL: Retrieval-Guided Imitation Learning from a Single Demonstration",
  "url": "https://arxiv.org/abs/2606.09381",
  "canonical_url": "https://arxiv.org/abs/2606.09381",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Yuying Zhang, Francesco Verdoja, Wenyan Yang, Ville Kyrki",
  "site_name": "arXiv",
  "published_at": "2026-06-08T11:57:17Z",
  "updated_at": "",
  "observed_at": "2026-06-10T01:52:38.967Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: ReGIL: Retrieval-Guided Imitation Learning from a Single Demonstration
Authors: Yuying Zhang, Francesco Verdoja, Wenyan Yang, Ville Kyrki
arXiv: 2606.09381
URL: https://arxiv.org/abs/2606.09381
Abstract:
Learning robot manipulation policies with deep neural networks from a single demonstration remains highly cha

## Metadata Text
Manual source: ReGIL: Retrieval-Guided Imitation Learning from a Single Demonstration
Topic: Robot VLA, simulations, and physical general intelligence
Author: Yuying Zhang, Francesco Verdoja, Wenyan Yang, Ville Kyrki
Site: arXiv

## Source Text
Title: ReGIL: Retrieval-Guided Imitation Learning from a Single Demonstration
Authors: Yuying Zhang, Francesco Verdoja, Wenyan Yang, Ville Kyrki
arXiv: 2606.09381
URL: https://arxiv.org/abs/2606.09381
Abstract:
Learning robot manipulation policies with deep neural networks from a single demonstration remains highly challenging, as even small deviations from the demonstrated trajectory can quickly compound into failure, while collecting substantial online interaction data is costly. We propose ReGIL, a retrieval-guided imitation learning framework that treats a single demonstration as an external memory. ReGIL repeatedly queries this static memory throughout training to simultaneously guide exploration, generate the regularization buffer, and construct rewards. Specifically, it computes rewards through local temporal alignment between the current trajectory and the retrieved segment, providing step-wise and informative feedback for policy improvement. We evaluate ReGIL on robotic manipulation tasks from the LIBERO and Meta-World benchmarks under the single demonstration setting. ReGIL outperforms prior baselines in both success rate and training efficiency. In real-robot experiments, using only one demonstration and less than one hour of online training, ReGIL achieves over 75% success rate across three manipulation tasks with randomness in both initial robot pose and target position. These results demonstrate that leveraging the single demonstration as reusable memory can provide more than static supervision for efficient robot learning. More details can be found on our website: https://regil2026.github.io/
