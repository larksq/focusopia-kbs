---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1935
focusopia_cluster_tags:
  - focusopia/cluster/embodied-trajectory-coupled-vlas-1935
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/embodied-trajectory-coupled-vlas-1935
---

# Embodied Trajectory-Coupled VLAs

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-58351dae272a",
  "source_nickname": "Embodied Trajectory-Coupled VLAs",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-09",
  "phase": "monitor",
  "generated_at": "2026-06-09T12:12:38.815Z",
  "batch_id": "manual-2026-06-09-67b6969f3614",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: Two Bridges, One Pathway: From VLMs to Generalizable VLAs with Embodied Trajectory-Coupled Data.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Two Bridges, One Pathway: From VLMs to Generalizable VLAs with Embodied Trajectory-Coupled Data",
  "url": "https://arxiv.org/abs/2606.08520",
  "canonical_url": "https://arxiv.org/abs/2606.08520",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Linqi Yin, Shiduo Zhang, Shenling Qiu, Chenxin Li, Zhaoyang Fu, Lei Xiao, Xiang Wang, Chenchen Yang, Zhe Xu, Pengfang Qian, Jingjing Gong, Xipeng Qiu, Xuanjing Huang, Yu-Gang Jiang",
  "site_name": "arXiv",
  "published_at": "2026-06-07T08:57:51Z",
  "updated_at": "",
  "observed_at": "2026-06-09T12:12:38.815Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Two Bridges, One Pathway: From VLMs to Generalizable VLAs with Embodied Trajectory-Coupled Data
Authors: Linqi Yin, Shiduo Zhang, Shenling Qiu, Chenxin Li, Zhaoyang Fu, Lei Xiao, Xiang Wang, Chenchen Yang, Zhe Xu, Pengfang Qian, Jingjing Gong, Xipeng Qiu, Xuanjing Huang, Yu-Gang Jiang
arXiv: https://arxiv.org/ab

## Metadata Text
Manual source: Two Bridges, One Pathway: From VLMs to Generalizable VLAs with Embodied Trajectory-Coupled Data
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Linqi Yin, Shiduo Zhang, Shenling Qiu, Chenxin Li, Zhaoyang Fu, Lei Xiao, Xiang Wang, Chenchen Yang, Zhe Xu, Pengfang Qian, Jingjing Gong, Xipeng Qiu, Xuanjing Huang, Yu-Gang Jiang
Site: arXiv

## Source Text
Title: Two Bridges, One Pathway: From VLMs to Generalizable VLAs with Embodied Trajectory-Coupled Data
Authors: Linqi Yin, Shiduo Zhang, Shenling Qiu, Chenxin Li, Zhaoyang Fu, Lei Xiao, Xiang Wang, Chenchen Yang, Zhe Xu, Pengfang Qian, Jingjing Gong, Xipeng Qiu, Xuanjing Huang, Yu-Gang Jiang
arXiv: https://arxiv.org/abs/2606.08520
Published: 2026-06-07
Selection rationale: Embodied trajectory-coupled data bridges VLM pretraining to VLA control, a concrete data/recipe contribution.
Abstract: Vision-language models (VLMs) are powerful general-purpose reasoners, yet converting them into robot control policies (VLAs) is surprisingly difficult. The root cause is a two-fold gap: VLMs are trained on internet-scale images with language-understanding objectives, while VLAs must perceive robot scenes and predict motor actions. Fine-tuning a VLM directly on robot action data forces the model to cross both gaps at once -- the learning curve is steep and the rich generalizations learned during pretraining tend to degrade rather than transfer. We argue that this gap can be bridged gradually with the right intermediate data. We introduce \emph{embodied trajectory-coupled (ETC) data} -- vision-language supervision derived from the same robot scenes and trajectories used for action learning. Because ETC data shares the visual context of robot operation while retaining familiar language-understanding objectives, it provides a natural stepping stone between VLM pretraining and VLA fine-tuning. Building on this, we design a three-stage training recipe. Distribution Bridging first adapts the VLM to embodied visual-language semantics. Objective Bridging then gradually shifts the model toward action prediction while preserving the acquired representations. Retentive Adaptation finally specializes the policy to the target deployment domain. We further show that mixing task-relevant out-of-distribution ETC data with a small amount of action data enables the model to generalize to novel visual-language conditions without requiring additional robot demonstrations. Simulation and real-robot experiments confirm that this gradual bridging strategy is the key to transferring VLM generalization into robust, deployable robot policies.
