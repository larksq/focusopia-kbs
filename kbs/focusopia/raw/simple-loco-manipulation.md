---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2030
focusopia_cluster_tags:
  - focusopia/cluster/simple-loco-manipulation-2030
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/simple-loco-manipulation-2030
---

# SIMPLE Loco-Manipulation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-2c2861dbf4a1",
  "source_nickname": "SIMPLE Loco-Manipulation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T02:48:30.470Z",
  "batch_id": "manual-2026-06-10-86d621cefc59",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: SIMPLE: Simulation-Based Policy Learning and Evaluation for Humanoid Loco-manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "SIMPLE: Simulation-Based Policy Learning and Evaluation for Humanoid Loco-manipulation",
  "url": "https://arxiv.org/abs/2606.08278",
  "canonical_url": "https://arxiv.org/abs/2606.08278",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Songlin Wei, Zhenhao Ni, Jie Liu, Zhenyu Zhao, Junjie Ye, Hongyi Jing, Junkai Xia, Xiawei Liu, Michael Leong, Liang Heng, Di Huang, Yue Wang",
  "site_name": "arXiv",
  "published_at": "2026-06-06T17:55:43Z",
  "updated_at": "",
  "observed_at": "2026-06-10T02:48:30.470Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: SIMPLE: Simulation-Based Policy Learning and Evaluation for Humanoid Loco-manipulation
Authors: Songlin Wei, Zhenhao Ni, Jie Liu, Zhenyu Zhao, Junjie Ye, Hongyi Jing, Junkai Xia, Xiawei Liu, Michael Leong, Liang Heng, Di Huang, Yue Wang
arXiv: 2606.08278
URL: https://arxiv.org/abs/2606.08278
Abstract:
Humanoid f

## Metadata Text
Manual source: SIMPLE: Simulation-Based Policy Learning and Evaluation for Humanoid Loco-manipulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Songlin Wei, Zhenhao Ni, Jie Liu, Zhenyu Zhao, Junjie Ye, Hongyi Jing, Junkai Xia, Xiawei Liu, Michael Leong, Liang Heng, Di Huang, Yue Wang
Site: arXiv

## Source Text
Title: SIMPLE: Simulation-Based Policy Learning and Evaluation for Humanoid Loco-manipulation
Authors: Songlin Wei, Zhenhao Ni, Jie Liu, Zhenyu Zhao, Junjie Ye, Hongyi Jing, Junkai Xia, Xiawei Liu, Michael Leong, Liang Heng, Di Huang, Yue Wang
arXiv: 2606.08278
URL: https://arxiv.org/abs/2606.08278
Abstract:
Humanoid foundation models are advancing faster than we can evaluate them. While real-world testing is expensive and difficult to reproduce, existing simulation benchmarks focus primarily on table-top or wheeled robots. A scalable and reproducible benchmark for whole-body humanoid loco-manipulation remains an open problem. To this end, we present SIMPLE, a unified simulation testbed for humanoid policy learning and evaluation. SIMPLE couples the accurate contact-rich dynamics of MuJoCo with the photorealistic rendering of IsaacSim. It provides a large-scale environment comprising 60 diverse whole-body tasks, 50 indoor scenes, and over 1,000 object assets. To facilitate scalable data collection, the framework integrates two data generation pipelines: automated trajectory generation via motion planning and a low-latency VR teleoperation interface. We further integrate and benchmark mainstream humanoid policies at scale in SIMPLE, including lightweight imitation networks, large vision-language-action (VLA) models, and recent world action models (WAMs). Our experiments reveal a strong correlation between policy performance in simulation and the real world. Furthermore, we demonstrate that policies trained on data collected in SIMPLE can be transferred zero-shot to physical humanoid robots under similar settings, providing a robust and reproducible foundation for humanoid robotics research.
