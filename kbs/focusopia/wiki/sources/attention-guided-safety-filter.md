---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2111
focusopia_cluster_tags:
  - focusopia/cluster/attention-guided-safety-filter-2111
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/attention-guided-safety-filter-2111
---

# Attention-Guided Safety Filter

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-83561d3d91e7",
  "source_nickname": "Attention-Guided Safety Filter",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T03:26:36.484Z",
  "batch_id": "manual-2026-06-10-f00c3ab1fe69",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Your Model Already Knows: Attention-Guided Safety Filter for Vision-Language-Action Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Your Model Already Knows: Attention-Guided Safety Filter for Vision-Language-Action Models",
  "url": "https://arxiv.org/abs/2606.09749",
  "canonical_url": "https://arxiv.org/abs/2606.09749",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Seongbin Park, Fan Zhang, Baharan Mirzasoleiman, Shahriar Talebi, Nader Sehatbakhsh",
  "site_name": "arXiv",
  "published_at": "2026-06-08T17:11:16Z",
  "updated_at": "",
  "observed_at": "2026-06-10T03:26:36.484Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Your Model Already Knows: Attention-Guided Safety Filter for Vision-Language-Action Models
Authors: Seongbin Park, Fan Zhang, Baharan Mirzasoleiman, Shahriar Talebi, Nader Sehatbakhsh
arXiv: 2606.09749
URL: https://arxiv.org/abs/2606.09749
Abstract:
Vision-Language-Action (VLA) models have demonstrated impressiv

## Metadata Text
Manual source: Your Model Already Knows: Attention-Guided Safety Filter for Vision-Language-Action Models
Topic: Robot VLA, simulations, and physical general intelligence
Author: Seongbin Park, Fan Zhang, Baharan Mirzasoleiman, Shahriar Talebi, Nader Sehatbakhsh
Site: arXiv

## Source Text
Title: Your Model Already Knows: Attention-Guided Safety Filter for Vision-Language-Action Models
Authors: Seongbin Park, Fan Zhang, Baharan Mirzasoleiman, Shahriar Talebi, Nader Sehatbakhsh
arXiv: 2606.09749
URL: https://arxiv.org/abs/2606.09749
Abstract:
Vision-Language-Action (VLA) models have demonstrated impressive end-to-end performance across a variety of robotic manipulation tasks. However, these policies offer no guarantees against collisions with task-irrelevant objects in the scene. Existing safety filters sidestep this problem by querying a vision-language model (VLM) to identify obstacles and their locations. This, however, is too slow to run in the control loop and can only be invoked at episode initialization, leaving the filter unable to track moving obstacles. We discover that a small number of attention heads within a VLA model reliably localize the object the policy intends to approach. These heads can be exploited within a training-free safety framework that obtains the active target from the attention heads at every step, treats the remainder of the scene as obstacles, and feeds these into a Control Barrier Function (CBF) filter. Together with a lightweight real-time object tracker, this allows for collision avoidance for non-static obstacles. We evaluate our framework on SafeLIBERO, which we extend with moving obstacles. On the original static benchmark, our method performs comparably to an oracle that uses privileged simulator state to identify the target, emulating a VLM-based identification step run once at episode initialization. On the dynamic variant, where the oracle's init-time target assignment becomes stale, our method substantially outperforms it by 43%, on average. Our findings suggest that the perceptual signals needed for real-time safety filtering are already present within VLA policies and can be exploited without additional training or heavy auxiliary models.
