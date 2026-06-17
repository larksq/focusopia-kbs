---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2287
focusopia_cluster_tags:
  - focusopia/cluster/serf-feature-map-2287
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/serf-feature-map-2287
---

# SERF Feature Map

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-44e35f96f0cd",
  "source_nickname": "SERF Feature Map",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:41:31.774Z",
  "batch_id": "manual-2026-06-15-ce1978061244",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: SERF: Spatiotemporal Environment and Robot Feature Map for Long-Horizon Mobile Manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "SERF: Spatiotemporal Environment and Robot Feature Map for Long-Horizon Mobile Manipulation",
  "url": "https://arxiv.org/abs/2606.12956",
  "canonical_url": "https://arxiv.org/abs/2606.12956",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Sunghwan Kim, Byeonghyun Pak, Kehan Long, Yulun Tian, Nikolay Atanasov",
  "site_name": "arXiv",
  "published_at": "2026-06-11T06:29:49Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:41:31.774Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: SERF: Spatiotemporal Environment and Robot Feature Map for Long-Horizon Mobile Manipulation
Authors: Sunghwan Kim, Byeonghyun Pak, Kehan Long, Yulun Tian, Nikolay Atanasov
arXiv: 2606.12956
URL: https://arxiv.org/abs/2606.12956

Abstract:
Long-horizon robot mobile manipulation requires continual reasoning about 

## Metadata Text
Manual source: SERF: Spatiotemporal Environment and Robot Feature Map for Long-Horizon Mobile Manipulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Sunghwan Kim, Byeonghyun Pak, Kehan Long, Yulun Tian, Nikolay Atanasov
Site: arXiv

## Source Text
Title: SERF: Spatiotemporal Environment and Robot Feature Map for Long-Horizon Mobile Manipulation
Authors: Sunghwan Kim, Byeonghyun Pak, Kehan Long, Yulun Tian, Nikolay Atanasov
arXiv: 2606.12956
URL: https://arxiv.org/abs/2606.12956

Abstract:
Long-horizon robot mobile manipulation requires continual reasoning about localization, environment changes, and task progress, all of which are challenging to infer from image observations alone. In this paper, we show that conditioning a mobile manipulation policy on a spatiotemporal feature map improves reasoning over long horizons. The map represents the environment and the articulated robot body as neural points in a shared latent space and is updated online from egocentric observations and proprioceptive state. We update the environment neural points using object-level rigid tracking and the robot neural points using forward kinematics. We use our spatiotemporal environment and robot feature (SERF) map as a state input to a vision-language-action (VLA) model by extracting map tokens from multiple reference frames and spatial scales, providing the policy with both local and global context. We demonstrate SERF on BEHAVIOR-1K, a benchmark for long-horizon mobile manipulation in household environments. Experiments show that the SERF VLA policy outperforms image-only baselines, reaches subgoals faster by following more direct trajectories, improves robustness to scene-configuration shifts, and recovers from object-drop failures.
