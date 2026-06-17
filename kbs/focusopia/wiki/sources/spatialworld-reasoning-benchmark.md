---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1966
focusopia_cluster_tags:
  - focusopia/cluster/spatialworld-reasoning-benchmark-1966
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/spatialworld-reasoning-benchmark-1966
---

# SpatialWorld Reasoning Benchmark

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-98c481c66aa0",
  "source_nickname": "SpatialWorld Reasoning Benchmark",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T00:54:01.183Z",
  "batch_id": "manual-2026-06-10-e39e52c1b516",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks",
  "url": "https://arxiv.org/abs/2606.09669",
  "canonical_url": "https://arxiv.org/abs/2606.09669",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Hongcheng Gao, Hailong Qu, Jingyi Tang, Jiahao Wang, Zihao Huang, Hengkang Qiao, Shihong Huang, Junming Yang, Yi Li, Hongyixuan Yuan, Wenjie Li, Bohan Zeng, Wenbo Li, Bo Wang, Jianhui Liu, Olive Huang, Haoyang Huang, Wentao Zhang, Guoqing Huang, Nan Duan, Yinpeng Dong",
  "site_name": "arXiv",
  "published_at": "2026-06-08T15:51:51Z",
  "updated_at": "",
  "observed_at": "2026-06-10T00:54:01.183Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks
Authors: Hongcheng Gao, Hailong Qu, Jingyi Tang, Jiahao Wang, Zihao Huang, Hengkang Qiao, Shihong Huang, Junming Yang, Yi Li, Hongyixuan Yuan, Wenjie Li, Bohan Zeng, Wenbo Li, Bo Wang, Jianhui Liu, Olive Huang, Haoy

## Metadata Text
Manual source: SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Hongcheng Gao, Hailong Qu, Jingyi Tang, Jiahao Wang, Zihao Huang, Hengkang Qiao, Shihong Huang, Junming Yang, Yi Li, Hongyixuan Yuan, Wenjie Li, Bohan Zeng, Wenbo Li, Bo Wang, Jianhui Liu, Olive Huang, Haoyang Huang, Wentao Zhang, Guoqing Huang, Nan Duan, Yinpeng Dong
Site: arXiv

## Source Text
Title: SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks
Authors: Hongcheng Gao, Hailong Qu, Jingyi Tang, Jiahao Wang, Zihao Huang, Hengkang Qiao, Shihong Huang, Junming Yang, Yi Li, Hongyixuan Yuan, Wenjie Li, Bohan Zeng, Wenbo Li, Bo Wang, Jianhui Liu, Olive Huang, Haoyang Huang, Wentao Zhang, Guoqing Huang, Nan Duan, Yinpeng Dong
arXiv: https://arxiv.org/abs/2606.09669
Published: 2026-06-08
Selection rationale: Interactive spatial-reasoning benchmark for multimodal agents across real-world task simulators; useful for verification and embodied-agent evaluation.
Abstract: Spatial reasoning is a foundational capability for multimodal large language models (MLLMs) to perceive and operate within the physical world. However, existing benchmarks predominantly rely on passive evaluation (e.g., static VQA) or simulator-specific pipelines, failing to assess general interactive spatial understanding. We introduce SpatialWorld, a unified benchmark designed specifically for evaluating the interactive spatial understanding of multimodal agents in complex real-world tasks. Integrating eight heterogeneous simulation backends under a shared, simulator-agnostic protocol, SpatialWorld features 760 human-annotated tasks across diverse domains (e.g., household routines, travel, social collaboration). Agents must solve tasks under vision-only partial observability, actively gathering egocentric visual evidence and expressing decisions via a unified, text-based action interface native to MLLMs. For reliable evaluation, each task includes a human-validated initial state, a reference trajectory, and a terminal-state verifier. Evaluating 15 advanced agents reveals that robust spatial task solving remains challenging: the strongest model, GPT-5, achieves an average task success rate (TSR) of only 17.4%, while the leading open-source model, Qwen-3.5, reaches 14.1%. Further analysis exposes a clear mismatch between task success and execution efficiency, alongside substantial domain-specific performance variations. These bottlenecks in active exploration and long-horizon planning position SpatialWorld as a rigorous testbed for future spatial agents.
