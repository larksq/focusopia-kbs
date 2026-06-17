---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2358
focusopia_cluster_tags:
  - focusopia/cluster/embodisteer-joint-guidance-2358
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/embodisteer-joint-guidance-2358
---

# EmbodiSteer Joint Guidance

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-9e0e9e4afbe7",
  "source_nickname": "EmbodiSteer Joint Guidance",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:16:12.814Z",
  "batch_id": "manual-2026-06-15-160bdc01d0b2",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: EmbodiSteer: Steering Embodiment-Agnostic Visuomotor Policies with Joint-Space Guidance for Zero-Shot Cross-Embodiment Deployment.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "EmbodiSteer: Steering Embodiment-Agnostic Visuomotor Policies with Joint-Space Guidance for Zero-Shot Cross-Embodiment Deployment",
  "url": "https://arxiv.org/abs/2606.12965",
  "canonical_url": "https://arxiv.org/abs/2606.12965",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Shihefeng Wang, Kangchen Lv, Mingrui Yu, Xiang Li",
  "site_name": "arXiv",
  "published_at": "2026-06-11T06:49:39Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:16:12.814Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: EmbodiSteer: Steering Embodiment-Agnostic Visuomotor Policies with Joint-Space Guidance for Zero-Shot Cross-Embodiment Deployment
Authors: Shihefeng Wang, Kangchen Lv, Mingrui Yu, Xiang Li
arXiv: 2606.12965
URL: https://arxiv.org/abs/2606.12965

Abstract:
Scalable robot imitation learning relies on large-scale h

## Metadata Text
Manual source: EmbodiSteer: Steering Embodiment-Agnostic Visuomotor Policies with Joint-Space Guidance for Zero-Shot Cross-Embodiment Deployment
Topic: Robot VLA, simulations, and physical general intelligence
Author: Shihefeng Wang, Kangchen Lv, Mingrui Yu, Xiang Li
Site: arXiv

## Source Text
Title: EmbodiSteer: Steering Embodiment-Agnostic Visuomotor Policies with Joint-Space Guidance for Zero-Shot Cross-Embodiment Deployment
Authors: Shihefeng Wang, Kangchen Lv, Mingrui Yu, Xiang Li
arXiv: 2606.12965
URL: https://arxiv.org/abs/2606.12965

Abstract:
Scalable robot imitation learning relies on large-scale heterogeneous data from diverse robots or body-free data, making Cartesian end-effector actions a key interface for embodiment-agnostic policy learning. However, end-effector-only abstraction leaves Cartesian policies unaware of the deployed robot body, making them brittle under robot-specific constraints such as whole-body collision avoidance. To overcome this limitation, we present EmbodiSteer, a training-free framework that steers embodiment-agnostic visuomotor policies toward zero-shot, embodiment-aware deployment. EmbodiSteer keeps policy learning in Cartesian space while efficiently lifting inference-time diffusion sampling into the target robot's joint space via forward kinematics and Jacobian-based updates. With whole-body collision-aware guidance over joint trajectories after each denoising step, the arm can be steered away from collisions while preserving learned end-effector behavior. Compared with Cartesian-only execution, EmbodiSteer reduces collision rate by 46.1% and improves task success rate by 28.5% across 9 simulated robots, and further achieves 90.0% collision rate reduction and 36.7% success rate increase on two physical robots in highly constrained scenarios. Our project page is at https://frankwang67.github.io/EmbodiSteer-Page.
