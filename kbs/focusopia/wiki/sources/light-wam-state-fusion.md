---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2139
focusopia_cluster_tags:
  - focusopia/cluster/light-wam-state-fusion-2139
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/light-wam-state-fusion-2139
---

# Light-WAM State Fusion

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-bebd8afeeb2f",
  "source_nickname": "Light-WAM State Fusion",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T01:43:50.585Z",
  "batch_id": "manual-2026-06-10-90998d5b648b",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Light-WAM: Efficient World Action Models with State-Fusion Action Decoding.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Light-WAM: Efficient World Action Models with State-Fusion Action Decoding",
  "url": "https://arxiv.org/abs/2606.08242",
  "canonical_url": "https://arxiv.org/abs/2606.08242",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Ziang Li, Dongzhou Cheng, Yibin Wang, Shiyue Wang, Xiaoyang Xu, Lingxuan Weng, Juan Wang, Jiaqi Wang",
  "site_name": "arXiv",
  "published_at": "2026-06-06T15:58:12Z",
  "updated_at": "",
  "observed_at": "2026-06-10T01:43:50.585Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Light-WAM: Efficient World Action Models with State-Fusion Action Decoding
Authors: Ziang Li, Dongzhou Cheng, Yibin Wang, Shiyue Wang, Xiaoyang Xu, Lingxuan Weng, Juan Wang, Jiaqi Wang
arXiv: 2606.08242
URL: https://arxiv.org/abs/2606.08242
Abstract:
World Action Models (WAMs) extend robot policy learning by inc

## Metadata Text
Manual source: Light-WAM: Efficient World Action Models with State-Fusion Action Decoding
Topic: Robot VLA, simulations, and physical general intelligence
Author: Ziang Li, Dongzhou Cheng, Yibin Wang, Shiyue Wang, Xiaoyang Xu, Lingxuan Weng, Juan Wang, Jiaqi Wang
Site: arXiv

## Source Text
Title: Light-WAM: Efficient World Action Models with State-Fusion Action Decoding
Authors: Ziang Li, Dongzhou Cheng, Yibin Wang, Shiyue Wang, Xiaoyang Xu, Lingxuan Weng, Juan Wang, Jiaqi Wang
arXiv: 2606.08242
URL: https://arxiv.org/abs/2606.08242
Abstract:
World Action Models (WAMs) extend robot policy learning by incorporating future prediction as an additional training objective, encouraging the policy to encode task-relevant temporal structure in its representations. Current WAMs often rely on large-scale generative architectures that incur high training costs and inference latency, making them difficult to deploy as efficient closed-loop policies. We propose Light-WAM, a lightweight World Action Model for efficient robot manipulation. Specifically, it is built with a compact video backbone and performs future-video supervision in a downsampled latent space, reducing the cost of video co-training while retaining its benefits for representation learning. For action prediction, Light-WAM introduces the StateFusionActionExpert, which reads adapted states from multiple backbone layers, fuses them through learned-query pooling, and directly predicts action chunks in a single forward pass. This design provides an efficient interface between video backbone representations and robot actions, avoiding the need for heavy generative action experts. Experiments demonstrate that Light-WAM maintains strong performance on LIBERO and achieves usable multi-task performance on RoboTwin 2.0, while using only 0.44B trainable parameters. It also achieves 72.03ms inference latency with 4.1GiB peak GPU memory and improved training throughput.
