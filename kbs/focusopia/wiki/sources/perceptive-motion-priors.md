---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2147
focusopia_cluster_tags:
  - focusopia/cluster/perceptive-motion-priors-2147
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/perceptive-motion-priors-2147
---

# Perceptive Motion Priors

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-edeef9ee14cd",
  "source_nickname": "Perceptive Motion Priors",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T07:09:20.384Z",
  "batch_id": "manual-2026-06-10-6cdf29a359d4",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Perceptive Behavior Foundation Model: Adapting Human Motion Priors to Robot-Centric Terrain.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Perceptive Behavior Foundation Model: Adapting Human Motion Priors to Robot-Centric Terrain",
  "url": "https://arxiv.org/abs/2606.08059",
  "canonical_url": "https://arxiv.org/abs/2606.08059",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Zifan Wang, Yizhao Li, Teli Ma, Qiang Zhang, Yudong Fan, Hao Xu, Shuo Yang, Junwei Liang",
  "site_name": "arXiv",
  "published_at": "2026-06-06T08:46:44Z",
  "updated_at": "",
  "observed_at": "2026-06-10T07:09:20.384Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Perceptive Behavior Foundation Model: Adapting Human Motion Priors to Robot-Centric Terrain
Authors: Zifan Wang, Yizhao Li, Teli Ma, Qiang Zhang, Yudong Fan, Hao Xu, Shuo Yang, Junwei Liang
arXiv: 2606.08059
URL: https://arxiv.org/abs/2606.08059
Abstract:
Humanoid behavior foundation models aim to acquire reusab

## Metadata Text
Manual source: Perceptive Behavior Foundation Model: Adapting Human Motion Priors to Robot-Centric Terrain
Topic: Robot VLA, simulations, and physical general intelligence
Author: Zifan Wang, Yizhao Li, Teli Ma, Qiang Zhang, Yudong Fan, Hao Xu, Shuo Yang, Junwei Liang
Site: arXiv

## Source Text
Title: Perceptive Behavior Foundation Model: Adapting Human Motion Priors to Robot-Centric Terrain
Authors: Zifan Wang, Yizhao Li, Teli Ma, Qiang Zhang, Yudong Fan, Hao Xu, Shuo Yang, Junwei Liang
arXiv: 2606.08059
URL: https://arxiv.org/abs/2606.08059
Abstract:
Humanoid behavior foundation models aim to acquire reusable whole-body control policies from broad human motion priors, enabling a single controller to produce diverse and expressive behaviors. However, existing motion-centric foundation policies largely assume that the reference motion is already physically compatible with the robot's surroundings. This assumption breaks when the demonstrator, operator, and robot inhabit different environments: a human motion may specify the intended behavior, but not the footholds, clearance, body height, or contact timing required by the robot's local terrain. We introduce \emph{Perceptive Behavior Foundation Model} (Perceptive BFM), a terrain-aware humanoid control framework that grounds human motion priors in robot-centric perception. The model preserves raw kinematic motion references as the behavioral interface, while using local terrain observations to adapt contacts, posture, and timing. To provide scalable terrain supervision, we develop \emph{terrain-conformal reference synthesis} (TCRS), which converts locomotion-oriented human motion clips into terrain-consistent references through contact-aware foothold construction, foot-geometry-aware swing optimization, support-aware root reconstruction, collision repair, and multi-point inverse kinematics. We then train a blind adapted-reference teacher and transfer its terrain-conformal behavior to a deployed raw-reference student through target-frame action alignment. The student is an identity-gated Transformer tracker whose terrain features enter through residual pathways initialized to preserve the motion-tracking prior and trained to produce local corrections only when needed.
