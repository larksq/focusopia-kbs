---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2034
focusopia_cluster_tags:
  - focusopia/cluster/synthicl-synthetic-imitation-2034
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/synthicl-synthetic-imitation-2034
---

# SynthICL Synthetic Imitation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-acd3339fdb47",
  "source_nickname": "SynthICL Synthetic Imitation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T02:10:22.667Z",
  "batch_id": "manual-2026-06-10-83333219ec65",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: SynthICL: Scalable In-context Imitation Learning with Synthetic Data.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "SynthICL: Scalable In-context Imitation Learning with Synthetic Data",
  "url": "https://arxiv.org/abs/2606.08154",
  "canonical_url": "https://arxiv.org/abs/2606.08154",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Cheng Qian, Ruomeng Fan, Yifei Ren, Yilong Wang, Edward Johns",
  "site_name": "arXiv",
  "published_at": "2026-06-06T13:09:47Z",
  "updated_at": "",
  "observed_at": "2026-06-10T02:10:22.667Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: SynthICL: Scalable In-context Imitation Learning with Synthetic Data
Authors: Cheng Qian, Ruomeng Fan, Yifei Ren, Yilong Wang, Edward Johns
arXiv: 2606.08154
URL: https://arxiv.org/abs/2606.08154
Abstract:
In-context imitation learning (ICIL) enables robots to learn new tasks from a small number of demonstration

## Metadata Text
Manual source: SynthICL: Scalable In-context Imitation Learning with Synthetic Data
Topic: Robot VLA, simulations, and physical general intelligence
Author: Cheng Qian, Ruomeng Fan, Yifei Ren, Yilong Wang, Edward Johns
Site: arXiv

## Source Text
Title: SynthICL: Scalable In-context Imitation Learning with Synthetic Data
Authors: Cheng Qian, Ruomeng Fan, Yifei Ren, Yilong Wang, Edward Johns
arXiv: 2606.08154
URL: https://arxiv.org/abs/2606.08154
Abstract:
In-context imitation learning (ICIL) enables robots to learn new tasks from a small number of demonstrations by conditioning a pre-trained policy on task-specific examples, without retraining at test time. Despite this promise, training generalizable and scalable in-context imitation policies remains an open challenge. We present SynthICL, a scalable framework that trains ICIL policies entirely from RGB-only synthetic data. Specifically, we build a data generation pipeline to produce high-fidelity ICIL data and train a flow-matching transformer policy on the resulting dataset. SynthICL avoids the need for depth sensing, precise camera calibration, and real-world training data in prior approaches, offering a simpler and more scalable alternative. We further incorporate subgoal prediction by training the model to predict the next subgoal images, enabling more precise and visually grounded control. Evaluated on 16 unseen real-world manipulation tasks, SynthICL achieves an average success rate of 79% with only one demonstration provided at test time and outperforms prior methods. Project page: https://synth-icl.github.io
