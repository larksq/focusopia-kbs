---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2021
focusopia_cluster_tags:
  - focusopia/cluster/motionwam-world-action-models-2021
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/motionwam-world-action-models-2021
---

# MotionWAM World Action Models

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-4662af7f740d",
  "source_nickname": "MotionWAM World Action Models",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T05:10:48.825Z",
  "batch_id": "manual-2026-06-10-5ba5994001a3",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: MotionWAM: Towards Foundation World Action Models for Real-Time Humanoid Loco-Manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "MotionWAM: Towards Foundation World Action Models for Real-Time Humanoid Loco-Manipulation",
  "url": "https://arxiv.org/abs/2606.09215",
  "canonical_url": "https://arxiv.org/abs/2606.09215",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Jia Zheng, Teli Ma, Yudong Fan, Zifan Wang, Shuo Yang, Junwei Liang",
  "site_name": "arXiv",
  "published_at": "2026-06-08T08:50:14Z",
  "updated_at": "",
  "observed_at": "2026-06-10T05:10:48.825Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: MotionWAM: Towards Foundation World Action Models for Real-Time Humanoid Loco-Manipulation
Authors: Jia Zheng, Teli Ma, Yudong Fan, Zifan Wang, Shuo Yang, Junwei Liang
arXiv: 2606.09215
URL: https://arxiv.org/abs/2606.09215
Abstract:
World Action Models (WAMs) couple a video dynamics prior to the policy and have

## Metadata Text
Manual source: MotionWAM: Towards Foundation World Action Models for Real-Time Humanoid Loco-Manipulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Jia Zheng, Teli Ma, Yudong Fan, Zifan Wang, Shuo Yang, Junwei Liang
Site: arXiv

## Source Text
Title: MotionWAM: Towards Foundation World Action Models for Real-Time Humanoid Loco-Manipulation
Authors: Jia Zheng, Teli Ma, Yudong Fan, Zifan Wang, Shuo Yang, Junwei Liang
arXiv: 2606.09215
URL: https://arxiv.org/abs/2606.09215
Abstract:
World Action Models (WAMs) couple a video dynamics prior to the policy and have shown encouraging results on tabletop manipulation, but iterative denoising over high-dimensional video-action latents leaves them too slow for real-time humanoid loco-manipulation. The problem is compounded by the dominant hierarchical paradigm, in which a high-level manipulation policy controls only the upper body while a low-level controller tracks coarse base commands -- placing upper and lower body in inconsistent action spaces and reducing the legs to balance-preserving locomotion. We present MotionWAM, a real-time WAM that drives autonomous humanoid loco-manipulation from a single egocentric camera by conditioning the policy on the intermediate denoising features of a video world model. MotionWAM replaces the upper-lower split with a unified motion latent and predicts whole-body motion tokens that jointly cover locomotion, torso motion, height regulation, foot interaction, and hand manipulation in a single action space. A three-stage learning framework progressively adapts the video world model to egocentric visual dynamics and to the target humanoid embodiment. On nine real-world Unitree G1 tasks, MotionWAM runs in real time, substantially outperforms Vision-Language-Action (VLA) baselines fine-tuned on the same demonstrations by over 30% in overall success rate, and executes task-driven foot interaction that decoupled upper-lower policies cannot reach. Our results suggest that video-pretrained WAMs can be lifted from tabletop manipulation to coordinated, human-like whole-body humanoid control.
