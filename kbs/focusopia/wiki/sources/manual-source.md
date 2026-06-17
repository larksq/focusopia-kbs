---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2234
focusopia_cluster_tags:
  - focusopia/cluster/manual-source-2234
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/manual-source-2234
---

# Manual Source

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-370096d4b209",
  "source_nickname": "Manual Source",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T08:17:56.975Z",
  "batch_id": "manual-2026-06-10-f6658d3d3ee6",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Manual source.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Manual source",
  "url": "https://focusopia.local/manual-sources/2d619609839b3c0d",
  "canonical_url": "https://focusopia.local/manual-sources/2d619609839b3c0d",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "",
  "site_name": "arXiv",
  "published_at": "",
  "updated_at": "",
  "observed_at": "2026-06-10T08:17:56.975Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Stream3D-VLM: Online 3D Spatial Understanding with Incremental Geometry Priors
Authors: Hanxun Yu, Xuan Qu, Lei Ke, Boqiang Zhang, Yuxin Wang, Jianke Zhu, Dong Yu
URL: https://arxiv.org/abs/2606.06891

Abstract: Despite advances in 3D scene understanding, existing 3D Large Multimodal Models operate in offline se

## Metadata Text
Manual source: Manual source
Topic: Robot VLA, simulations, and physical general intelligence
Site: arXiv

## Source Text
Title: Stream3D-VLM: Online 3D Spatial Understanding with Incremental Geometry Priors
Authors: Hanxun Yu, Xuan Qu, Lei Ke, Boqiang Zhang, Yuxin Wang, Jianke Zhu, Dong Yu
URL: https://arxiv.org/abs/2606.06891

Abstract: Despite advances in 3D scene understanding, existing 3D Large Multimodal Models operate in offline settings, requiring complete scene observations or predefined video clips. In this paper, we present an online 3D vision-language model that enables real-time spatial understanding from streaming video. Our approach adopts an autoregressive streaming control modeling based on the LLM's next-token prediction objective to learn when to respond, and employs a lightweight Visual-Spatial Feature Integration (VSFI) module to incrementally inject temporally aligned geometry priors into the visual stream. To alleviate long-context decoding overhead, we propose a plug-and-play Geometry-Adaptive Voxel Compression (GAVC) module for efficient visual token compression. To address the scarcity of streaming 3D-language data, we further develop a scalable data generation pipeline that curates over 1M online spatio-temporal 3D QA pairs and establishes a comprehensive benchmark spanning 29 tasks. Extensive experiments show that our approach significantly outperforms both proprietary and open-source models across online and offline 3D spatial understanding, reasoning, and grounding tasks. The project page is available at https://stream3d-vlm.github.io/
