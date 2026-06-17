---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2122
focusopia_cluster_tags:
  - focusopia/cluster/deep-koopman-control-2122
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/deep-koopman-control-2122
---

# Deep Koopman Control

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-34b23b2e56fd",
  "source_nickname": "Deep Koopman Control",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T05:26:54.581Z",
  "batch_id": "manual-2026-06-10-63a0fd6ae2ba",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Learning Predictive Control with Deep Koopman Operators for Autonomous Vehicle Motion Planning.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Learning Predictive Control with Deep Koopman Operators for Autonomous Vehicle Motion Planning",
  "url": "https://arxiv.org/abs/2606.08136",
  "canonical_url": "https://arxiv.org/abs/2606.08136",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Xinglong Zhang, Yongqian Xiao, Haotian Cao, Xing Zhou, Xin Yin, Xin Xu",
  "site_name": "arXiv",
  "published_at": "2026-06-06T12:26:21Z",
  "updated_at": "",
  "observed_at": "2026-06-10T05:26:54.581Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Learning Predictive Control with Deep Koopman Operators for Autonomous Vehicle Motion Planning
Authors: Xinglong Zhang, Yongqian Xiao, Haotian Cao, Xing Zhou, Xin Yin, Xin Xu
arXiv: 2606.08136
URL: https://arxiv.org/abs/2606.08136
Abstract:
Model Predictive Control (MPC) is widely used for autonomous-vehicle (AV

## Metadata Text
Manual source: Learning Predictive Control with Deep Koopman Operators for Autonomous Vehicle Motion Planning
Topic: Robot VLA, simulations, and physical general intelligence
Author: Xinglong Zhang, Yongqian Xiao, Haotian Cao, Xing Zhou, Xin Yin, Xin Xu
Site: arXiv

## Source Text
Title: Learning Predictive Control with Deep Koopman Operators for Autonomous Vehicle Motion Planning
Authors: Xinglong Zhang, Yongqian Xiao, Haotian Cao, Xing Zhou, Xin Yin, Xin Xu
arXiv: 2606.08136
URL: https://arxiv.org/abs/2606.08136
Abstract:
Model Predictive Control (MPC) is widely used for autonomous-vehicle (AV) motion planning, but its real-time applicability is often limited by the need for accurate models and online solution of nonlinear, nonconvex optimization problems in dynamic road environments. Actor-critic reinforcement learning offers a promising alternative for online policy generation, yet its policy-learning process often lacks explicit control-theoretic structure. This article proposes a learning predictive control (LPC) framework with deep Koopman operators for efficient real-time motion planning under nonconvex constraints. To address nonlinear and uncertain vehicle dynamics, a deep-Koopman-based predictor is used to lift the system into an interpretable linear observable space in a data-driven manner. Unlike traditional MPC, which computes open-loop control sequences, the proposed LPC framework yields a closed-loop state-feedback policy within each prediction interval through receding-horizon actor-critic learning. To ensure safety under nonconvex environmental constraints, LPC constructs convex local surrogate representations of obstacles and defines corresponding potential-field functions. These functions and their gradients are directly embedded into the actor-critic structure, enabling efficient, safety-aware policy learning. Extensive simulations and real-world experiments on the HongQi-EHS3 platform demonstrate favorable performance in diverse obstacle-avoidance scenarios in terms of safety, computational efficiency, and driving comfort, compared with benchmark methods such as CBF-MPC and LMPCC.
