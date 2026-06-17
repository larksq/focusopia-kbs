---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2036
focusopia_cluster_tags:
  - focusopia/cluster/temporal-block-diffusion-vla-2036
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/temporal-block-diffusion-vla-2036
---

# Temporal Block Diffusion VLA

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-0320bc11e71c",
  "source_nickname": "Temporal Block Diffusion VLA",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T01:34:48.790Z",
  "batch_id": "manual-2026-06-10-600a31a5b56e",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: TBD-VLA: Temporal Block Diffusion Vision Language Action Model.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "TBD-VLA: Temporal Block Diffusion Vision Language Action Model",
  "url": "https://arxiv.org/abs/2606.07895",
  "canonical_url": "https://arxiv.org/abs/2606.07895",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Sung-Wook Lee, Xuhui Kang, Yen-Ling Kuo",
  "site_name": "arXiv",
  "published_at": "2026-06-05T23:10:43Z",
  "updated_at": "",
  "observed_at": "2026-06-10T01:34:48.790Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: TBD-VLA: Temporal Block Diffusion Vision Language Action Model
Authors: Sung-Wook Lee, Xuhui Kang, Yen-Ling Kuo
arXiv: 2606.07895
URL: https://arxiv.org/abs/2606.07895
Abstract:
Discrete Vision-Language-Action (VLA) models typically formulate action generation as next-token prediction over discretized action spa

## Metadata Text
Manual source: TBD-VLA: Temporal Block Diffusion Vision Language Action Model
Topic: Robot VLA, simulations, and physical general intelligence
Author: Sung-Wook Lee, Xuhui Kang, Yen-Ling Kuo
Site: arXiv

## Source Text
Title: TBD-VLA: Temporal Block Diffusion Vision Language Action Model
Authors: Sung-Wook Lee, Xuhui Kang, Yen-Ling Kuo
arXiv: 2606.07895
URL: https://arxiv.org/abs/2606.07895
Abstract:
Discrete Vision-Language-Action (VLA) models typically formulate action generation as next-token prediction over discretized action spaces, conditioning each token autoregressively on prior context. While effective, this paradigm incurs high inference latency and largely ignores the temporal structure inherent in action trajectories. Recent efforts introduce parallel decoding to improve efficiency, enabling faster inference, but lack explicit mechanisms for modeling token dependencies. We introduce TBD-VLA, a discrete token-based VLA framework that incorporates block diffusion to enable temporal action generation. We partition action sequences into temporal blocks and perform masked discrete diffusion within each block, while maintaining autoregressive generation across blocks. This design unifies temporal autoregression and parallel action decoding, achieving both strong temporal coherence and improved inference speed. In addition, the explicit temporal modeling enables asynchronous execution of action chunks (e.g., Real-Time Chunking) via temporal in-painting. TBD-VLA significantly outperforms prior VLA approaches in both simulation and real-world manipulation tasks, offering a scalable path toward fast, temporally aware, discrete VLA models. Project webpage: https://tbd-vla.github.io/
