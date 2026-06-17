---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1918
focusopia_cluster_tags:
  - focusopia/cluster/so-101-recovery-analysis-1918
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/so-101-recovery-analysis-1918
---

# SO-101 Recovery Analysis

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-c010c4551472",
  "source_nickname": "SO-101 Recovery Analysis",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-09",
  "phase": "monitor",
  "generated_at": "2026-06-09T12:18:16.414Z",
  "batch_id": "manual-2026-06-09-acd7401fc419",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: Benchmarking Vision-Language-Action Models on SO-101: Failure and Recovery Analysis.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Benchmarking Vision-Language-Action Models on SO-101: Failure and Recovery Analysis",
  "url": "https://arxiv.org/abs/2606.08881",
  "canonical_url": "https://arxiv.org/abs/2606.08881",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Yi Yu, Xinchuan Qiu",
  "site_name": "arXiv",
  "published_at": "2026-06-07T23:39:03Z",
  "updated_at": "",
  "observed_at": "2026-06-09T12:18:16.414Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Benchmarking Vision-Language-Action Models on SO-101: Failure and Recovery Analysis
Authors: Yi Yu, Xinchuan Qiu
arXiv: https://arxiv.org/abs/2606.08881
Published: 2026-06-07
Selection rationale: Real-world low-cost VLA benchmark with failure and recovery taxonomy; strong verification and deployment relevance.
A

## Metadata Text
Manual source: Benchmarking Vision-Language-Action Models on SO-101: Failure and Recovery Analysis
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Yi Yu, Xinchuan Qiu
Site: arXiv

## Source Text
Title: Benchmarking Vision-Language-Action Models on SO-101: Failure and Recovery Analysis
Authors: Yi Yu, Xinchuan Qiu
arXiv: https://arxiv.org/abs/2606.08881
Published: 2026-06-07
Selection rationale: Real-world low-cost VLA benchmark with failure and recovery taxonomy; strong verification and deployment relevance.
Abstract: Vision-Language-Action (VLA) models have demonstrated strong generalization in robotic manipulation, yet existing evaluations are primarily conducted in simulation or on expensive robotic platforms, leaving their robustness on affordable real-world robots largely unexplored. We present a standardized real-world benchmark for evaluating representative VLA and imitation learning policies on the low-cost SO-101 robotic platform. The benchmark comprises four representative manipulation tasks together with unified evaluation protocols, enabling systematic comparison under embodiment uncertainty. Using real-world teleoperated demonstrations, we fine-tune and evaluate $π_{0.5}$, SmolVLA, Wall-X, and ACT directly on the physical platform. Beyond conventional task success rates, the benchmark incorporates a structured failure taxonomy, semantic- and execution-level failure decomposition, and recovery-aware evaluation metrics to characterize policy robustness. Experimental results show that stronger pretrained VLA policies generally outperform the imitation learning baseline, although performance remains highly task-dependent under low-cost robotic deployment conditions. Execution instability emerges as the dominant failure source, while recovery capability varies substantially across architectures. These results highlight the importance of failure and recovery analysis beyond binary task success and establish SO-101 as a practical benchmark for evaluating embodied AI systems under realistic low-cost robotic deployment conditions.
