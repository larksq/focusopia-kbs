---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2354
focusopia_cluster_tags:
  - focusopia/cluster/action-pretraining-robot-manipulation-2354
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/action-pretraining-robot-manipulation-2354
---

# Action Pretraining Robot Manipulation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-fb2f560f5ea7",
  "source_nickname": "Action Pretraining Robot Manipulation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T02:48:33.286Z",
  "batch_id": "manual-2026-06-15-bb2fa63df24a",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Action-Effect Memory Pretraining for Robot Manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Action-Effect Memory Pretraining for Robot Manipulation",
  "url": "https://arxiv.org/abs/2606.12499",
  "canonical_url": "https://arxiv.org/abs/2606.12499",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Yijing Zhou, Qiwei Liang, Sitong Zhuang, Jiaxi Li, Xianpeng Wang, Boyang Cai, Yunyang Mo, Renjing Xu",
  "site_name": "arXiv",
  "published_at": "2026-06-10T13:58:14Z",
  "updated_at": "",
  "observed_at": "2026-06-15T02:48:33.286Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Action-Effect Memory Pretraining for Robot Manipulation
Authors: Yijing Zhou, Qiwei Liang, Sitong Zhuang, Jiaxi Li, Xianpeng Wang, Boyang Cai, Yunyang Mo, Renjing Xu
arXiv: 2606.12499
URL: https://arxiv.org/abs/2606.12499

Abstract:
We present AEM, an Action-Effect Memory pretraining framework for robot manipula

## Metadata Text
Manual source: Action-Effect Memory Pretraining for Robot Manipulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Yijing Zhou, Qiwei Liang, Sitong Zhuang, Jiaxi Li, Xianpeng Wang, Boyang Cai, Yunyang Mo, Renjing Xu
Site: arXiv

## Source Text
Title: Action-Effect Memory Pretraining for Robot Manipulation
Authors: Yijing Zhou, Qiwei Liang, Sitong Zhuang, Jiaxi Li, Xianpeng Wang, Boyang Cai, Yunyang Mo, Renjing Xu
arXiv: 2606.12499
URL: https://arxiv.org/abs/2606.12499

Abstract:
We present AEM, an Action-Effect Memory pretraining framework for robot manipulation that learns compact temporal representations from vision-action history. Unlike prior robot representation pretraining methods that mainly focus on single-frame visual encoding, AEM targets the temporal nature of manipulation, where the current observation alone is often insufficient under partial observability. AEM models manipulation as an action-driven interaction process by interleaving visual and action features and applying masked modeling to recover missing content from incomplete histories, thereby learning action-conditioned state evolution. The Mamba-encoded output of the final vision token is used as a compact history representation, serving as the global context for decoding and downstream control. This design preserves a single-vector temporal bottleneck while keeping inference efficient. We evaluate AEM with Diffusion Policy and Flow Policy. AEM consistently improves manipulation performance in both simulation and real-world settings, outperforming baselines across clean scenes, cluttered and random scenes, and non-Markovian tasks. Ablation studies further show that history-aware pretraining surpasses single-frame pretraining and direct frame stacking, while reducing inference latency and computational cost.
