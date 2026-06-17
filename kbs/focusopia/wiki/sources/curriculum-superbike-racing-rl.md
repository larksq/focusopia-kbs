---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2121
focusopia_cluster_tags:
  - focusopia/cluster/curriculum-superbike-racing-rl-2121
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/curriculum-superbike-racing-rl-2121
---

# Curriculum Superbike Racing RL

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-6fda1fce316e",
  "source_nickname": "Curriculum Superbike Racing RL",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T06:11:38.989Z",
  "batch_id": "manual-2026-06-10-7803aee53701",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Self-Paced Curriculum Reinforcement Learning for Autonomous Superbike Racing in Simulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Self-Paced Curriculum Reinforcement Learning for Autonomous Superbike Racing in Simulation",
  "url": "https://arxiv.org/abs/2606.09236",
  "canonical_url": "https://arxiv.org/abs/2606.09236",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Luca Ghisi, Jacopo Essenziale, Carlo D'Eramo, Matteo Luperto",
  "site_name": "arXiv",
  "published_at": "2026-06-08T09:14:12Z",
  "updated_at": "",
  "observed_at": "2026-06-10T06:11:38.989Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Self-Paced Curriculum Reinforcement Learning for Autonomous Superbike Racing in Simulation
Authors: Luca Ghisi, Jacopo Essenziale, Carlo D'Eramo, Matteo Luperto
arXiv: 2606.09236
URL: https://arxiv.org/abs/2606.09236
Abstract:
Autonomous Racing has seen remarkable progress through deep Reinforcement Learning (RL

## Metadata Text
Manual source: Self-Paced Curriculum Reinforcement Learning for Autonomous Superbike Racing in Simulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Luca Ghisi, Jacopo Essenziale, Carlo D'Eramo, Matteo Luperto
Site: arXiv

## Source Text
Title: Self-Paced Curriculum Reinforcement Learning for Autonomous Superbike Racing in Simulation
Authors: Luca Ghisi, Jacopo Essenziale, Carlo D'Eramo, Matteo Luperto
arXiv: 2606.09236
URL: https://arxiv.org/abs/2606.09236
Abstract:
Autonomous Racing has seen remarkable progress through deep Reinforcement Learning (RL), primarily for four-wheeled vehicles. However, motorbikes introduce substantially greater complexity due to the need to manage balance and lean angle, in addition to more reactive steering and throttle control, and a smaller weight. In this work, we present a framework for training an autonomous agent to race a superbike in VRider SBK, a physics-accurate Unity-based motorbike simulator. Our approach integrates Soft Actor-Critic (SAC) with Self-Paced curriculum Deep reinforcement Learning (SPDL), which dynamically generates progressively more challenging tasks based on the agent's performance, without requiring manual curriculum design. The agent's state space comprises proprioceptive features extended with lean-angle history, along with global track features via course points. The reward signal is shaped to encourage progress along the track while penalizing instability-inducing behaviors specific to two-wheeled dynamics. Preliminary experimental results demonstrate that SPDL outperforms SAC alone in training efficiency, lap time, and driving stability across multiple tracks and motorbike models, establishing a first baseline for RL-based autonomous motorbike racing.
