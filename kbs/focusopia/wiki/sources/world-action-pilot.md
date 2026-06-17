---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2382
focusopia_cluster_tags:
  - focusopia/cluster/world-action-pilot-2382
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/world-action-pilot-2382
---

# World-Action Pilot

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-851e85d21a22",
  "source_nickname": "World-Action Pilot",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T03:50:22.773Z",
  "batch_id": "manual-2026-06-15-8af203ea7760",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: World Pilot: Steering Vision-Language-Action Models with World-Action Priors.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "World Pilot: Steering Vision-Language-Action Models with World-Action Priors",
  "url": "https://arxiv.org/abs/2606.12403",
  "canonical_url": "https://arxiv.org/abs/2606.12403",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Zefu Lin, Rongxu Cui, Junjia Xu, Xiaojuan Jin, Wenling Li, Lue Fan, Zhaoxiang Zhang",
  "site_name": "arXiv",
  "published_at": "2026-06-10T17:59:08Z",
  "updated_at": "",
  "observed_at": "2026-06-15T03:50:22.773Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: World Pilot: Steering Vision-Language-Action Models with World-Action Priors
Authors: Zefu Lin, Rongxu Cui, Junjia Xu, Xiaojuan Jin, Wenling Li, Lue Fan, Zhaoxiang Zhang
arXiv: 2606.12403
URL: https://arxiv.org/abs/2606.12403

Abstract:
Vision-Language-Action (VLA) models inherit semantic grounding from large-sc

## Metadata Text
Manual source: World Pilot: Steering Vision-Language-Action Models with World-Action Priors
Topic: Robot VLA, simulations, and physical general intelligence
Author: Zefu Lin, Rongxu Cui, Junjia Xu, Xiaojuan Jin, Wenling Li, Lue Fan, Zhaoxiang Zhang
Site: arXiv

## Source Text
Title: World Pilot: Steering Vision-Language-Action Models with World-Action Priors
Authors: Zefu Lin, Rongxu Cui, Junjia Xu, Xiaojuan Jin, Wenling Li, Lue Fan, Zhaoxiang Zhang
arXiv: 2606.12403
URL: https://arxiv.org/abs/2606.12403

Abstract:
Vision-Language-Action (VLA) models inherit semantic grounding from large-scale pretraining and perform competently across in-distribution manipulation tasks. This grounding, however, is built on static image-text pairs, whereas manipulation is a continuous, contact-rich process whose dynamics this pretraining cannot capture. We present World Pilot, a VLA framework that augments the policy with priors from a World-Action Model (WAM), routed into the decision chain through two complementary pathways. Latent Steering conditions the perception layer on a scene-evolution latent, and Action Steering supplies an anticipated trajectory as a motion prior to the action generator. Together the two priors equip the VLA with an anticipated view of the scene and a trajectory-level motion hint alongside its semantic conditioning, and the scene-evolution prior remains effective even when supplied by a video-pretrained world model that has not been action-post-trained. World Pilot attains a state-of-the-art Total success rate of 84.7% on the LIBERO-Plus zero-shot OOD benchmark and the highest success rate on every real-robot setting across four manipulation tasks, with the largest margins under shifts in viewpoint, geometry, deformable state, and pose. Project Website: https://world-pilot.github.io/
