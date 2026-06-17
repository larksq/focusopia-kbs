---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2141
focusopia_cluster_tags:
  - focusopia/cluster/memoryvla-temporal-memory-2141
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/memoryvla-temporal-memory-2141
---

# MemoryVLA++ Temporal Memory

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-a0f95d2b5d0c",
  "source_nickname": "MemoryVLA++ Temporal Memory",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T02:24:07.849Z",
  "batch_id": "manual-2026-06-10-da11e38206c9",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: MemoryVLA++: Temporal Modeling via Memory and Imagination in Vision-Language-Action Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "MemoryVLA++: Temporal Modeling via Memory and Imagination in Vision-Language-Action Models",
  "url": "https://arxiv.org/abs/2606.09827",
  "canonical_url": "https://arxiv.org/abs/2606.09827",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Hao Shi, Weiye Li, Bin Xie, Yulin Wang, Renping Zhou, Tiancai Wang, Xiangyu Zhang, Ping Luo, Gao Huang",
  "site_name": "arXiv",
  "published_at": "2026-06-08T17:59:53Z",
  "updated_at": "",
  "observed_at": "2026-06-10T02:24:07.849Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: MemoryVLA++: Temporal Modeling via Memory and Imagination in Vision-Language-Action Models
Authors: Hao Shi, Weiye Li, Bin Xie, Yulin Wang, Renping Zhou, Tiancai Wang, Xiangyu Zhang, Ping Luo, Gao Huang
arXiv: 2606.09827
URL: https://arxiv.org/abs/2606.09827
Abstract:
Temporal modeling is essential for robotic m

## Metadata Text
Manual source: MemoryVLA++: Temporal Modeling via Memory and Imagination in Vision-Language-Action Models
Topic: Robot VLA, simulations, and physical general intelligence
Author: Hao Shi, Weiye Li, Bin Xie, Yulin Wang, Renping Zhou, Tiancai Wang, Xiangyu Zhang, Ping Luo, Gao Huang
Site: arXiv

## Source Text
Title: MemoryVLA++: Temporal Modeling via Memory and Imagination in Vision-Language-Action Models
Authors: Hao Shi, Weiye Li, Bin Xie, Yulin Wang, Renping Zhou, Tiancai Wang, Xiangyu Zhang, Ping Luo, Gao Huang
arXiv: 2606.09827
URL: https://arxiv.org/abs/2606.09827
Abstract:
Temporal modeling is essential for robotic manipulation, as effective control requires both memory of past interactions and imagination of future states. However, most VLA models rely primarily on the current observation and therefore struggle with long-horizon, temporally dependent tasks. Cognitive science suggests that humans rely on working memory to buffer short-lived context, the hippocampal system to preserve episodic memory of past experience, and internal models to imagine possible future state evolution. Inspired by these mechanisms, we propose MemoryVLA++, a full temporal modeling framework that equips VLA models with memory and imagination for robotic manipulation. A pretrained VLM encodes the current observation into perceptual and cognitive tokens, forming working memory. These tokens query a Perceptual-Cognitive Memory Bank to retrieve relevant historical context. This bank stores low-level details and high-level semantics from past interactions, and is updated through redundancy-aware consolidation. A world model imagines future states in a denoising latent space, and the imagined latents are integrated under memory guidance to form full temporal-aware tokens. The resulting tokens condition a diffusion action expert to predict temporally consistent action sequences. We conduct extensive experiments on 5 simulation benchmarks and 3 categories of real-robot tasks across 3 robots, covering general manipulation, long-horizon temporal tasks, robustness, and generalization. Our method achieves strong performance across Libero, SimplerEnv, Mikasa-Robo, Calvin, Libero-Plus, and diverse real-robot tasks, validating the effectiveness of full temporal modeling with memory and imagination. For example, on real robots, it achieves +9%, +26%, +28% gains on general, memory-dependent, and imagination-dependent tasks. Project Page: https://shihao1895.github.io/MemoryVLA-PP-Web
