---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2278
focusopia_cluster_tags:
  - focusopia/cluster/labvla-lab-grounding-2278
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/labvla-lab-grounding-2278
---

# LabVLA Lab Grounding

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-ccf2e5a4cb5c",
  "source_nickname": "LabVLA Lab Grounding",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:48:18.609Z",
  "batch_id": "manual-2026-06-15-e98f933c3197",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: LabVLA: Grounding Vision-Language-Action Models in Scientific Laboratories.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "LabVLA: Grounding Vision-Language-Action Models in Scientific Laboratories",
  "url": "https://arxiv.org/abs/2606.13578",
  "canonical_url": "https://arxiv.org/abs/2606.13578",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Baochang Ren, Xinjie Liu, Xi Chen, Yanshuo Liu, Chenxi Li, Daqi Gao, Zeqin Su, Jintao Xing, Zirui Xue, Rui Li, Xiangyu Zhao, Shuofei Qiao, Minting Pan, Wangmeng Zuo, Lei Bai, Dongzhan Zhou, Ningyu Zhang, Huajun Chen",
  "site_name": "arXiv",
  "published_at": "2026-06-11T17:03:53Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:48:18.609Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: LabVLA: Grounding Vision-Language-Action Models in Scientific Laboratories
Authors: Baochang Ren, Xinjie Liu, Xi Chen, Yanshuo Liu, Chenxi Li, Daqi Gao, Zeqin Su, Jintao Xing, Zirui Xue, Rui Li, Xiangyu Zhao, Shuofei Qiao, Minting Pan, Wangmeng Zuo, Lei Bai, Dongzhan Zhou, Ningyu Zhang, Huajun Chen
arXiv: 2606.1

## Metadata Text
Manual source: LabVLA: Grounding Vision-Language-Action Models in Scientific Laboratories
Topic: Robot VLA, simulations, and physical general intelligence
Author: Baochang Ren, Xinjie Liu, Xi Chen, Yanshuo Liu, Chenxi Li, Daqi Gao, Zeqin Su, Jintao Xing, Zirui Xue, Rui Li, Xiangyu Zhao, Shuofei Qiao, Minting Pan, Wangmeng Zuo, Lei Bai, Dongzhan Zhou, Ningyu Zhang, Huajun Chen
Site: arXiv

## Source Text
Title: LabVLA: Grounding Vision-Language-Action Models in Scientific Laboratories
Authors: Baochang Ren, Xinjie Liu, Xi Chen, Yanshuo Liu, Chenxi Li, Daqi Gao, Zeqin Su, Jintao Xing, Zirui Xue, Rui Li, Xiangyu Zhao, Shuofei Qiao, Minting Pan, Wangmeng Zuo, Lei Bai, Dongzhan Zhou, Ningyu Zhang, Huajun Chen
arXiv: 2606.13578
URL: https://arxiv.org/abs/2606.13578

Abstract:
Scientific laboratories increasingly rely on AI systems to reason about experiments, but the physical act of doing science remains largely outside their reach. AI can help read literature, generate hypotheses, and plan protocols, yet the execution of those protocols at the bench still requires a human operator. Vision-Language-Action (VLA) models provide one possible interface between written protocols and robot execution, but existing policies are trained mostly on household and tabletop demonstrations and rarely encounter the instruments, transparent liquids, or fixed protocol workflows found in scientific laboratories. Closing this gap requires both laboratory-specific supervision and a unified learning framework that can accommodate the diverse robot embodiments used to execute experimental protocols. We therefore identify data and embodiment as central bottlenecks alongside model design. To address the data side, we build RoboGenesis, a simulation-based workflow and data engine that composes configured laboratory workflows from atomic skills, validates and filters rollouts, and exports structured demonstrations across supported robot profiles. On the policy side, we present LabVLA, trained with a two-stage recipe: FAST action token pretraining first makes the Qwen3-VL-4B-Instruct backbone action aware before any continuous control is learned, and flow matching posttraining then attaches a DiT action expert under knowledge insulation. On the LabUtopia benchmark, LabVLA achieves the highest average success rate among all evaluated baselines under both in-distribution and out-of-distribution settings.
