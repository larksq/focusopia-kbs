---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2020
focusopia_cluster_tags:
  - focusopia/cluster/motionvla-geometric-motion-2020
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/motionvla-geometric-motion-2020
---

# MotionVLA Geometric Motion

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-bbed7eaca7bc",
  "source_nickname": "MotionVLA Geometric Motion",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T01:41:14.167Z",
  "batch_id": "manual-2026-06-10-abfc86cfa4a8",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: MotionVLA: Injecting Geometric Motion into Vision-Language-Action Model.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "MotionVLA: Injecting Geometric Motion into Vision-Language-Action Model",
  "url": "https://arxiv.org/abs/2606.08288",
  "canonical_url": "https://arxiv.org/abs/2606.08288",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Shanglin Yuan, Weiheng Zhao, Xianda Guo, Wei Sui, Li Yu, Wenyu Liu, Xinggang Wang",
  "site_name": "arXiv",
  "published_at": "2026-06-06T18:20:02Z",
  "updated_at": "",
  "observed_at": "2026-06-10T01:41:14.167Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: MotionVLA: Injecting Geometric Motion into Vision-Language-Action Model
Authors: Shanglin Yuan, Weiheng Zhao, Xianda Guo, Wei Sui, Li Yu, Wenyu Liu, Xinggang Wang
arXiv: 2606.08288
URL: https://arxiv.org/abs/2606.08288
Abstract:
Vision-language-action (VLA) models increasingly condition robot policies on history

## Metadata Text
Manual source: MotionVLA: Injecting Geometric Motion into Vision-Language-Action Model
Topic: Robot VLA, simulations, and physical general intelligence
Author: Shanglin Yuan, Weiheng Zhao, Xianda Guo, Wei Sui, Li Yu, Wenyu Liu, Xinggang Wang
Site: arXiv

## Source Text
Title: MotionVLA: Injecting Geometric Motion into Vision-Language-Action Model
Authors: Shanglin Yuan, Weiheng Zhao, Xianda Guo, Wei Sui, Li Yu, Wenyu Liu, Xinggang Wang
arXiv: 2606.08288
URL: https://arxiv.org/abs/2606.08288
Abstract:
Vision-language-action (VLA) models increasingly condition robot policies on history, depth, or 4D features to resolve ambiguity in long-horizon manipulation. However, more spatiotemporal evidence is not necessarily better: when the injected evidence is not motion-consistent, it can introduce geometric drift, fragmented temporal cues, and unstable action generation. This raises a simple question: should a VLA remember past frames, or remember the motion that connects them? We introduce MotionVLA, a motion-history interface that converts a short past-only video window into compact, time-continuous trajectory-field tokens. Instead of treating history as a sparse set of ndependently lifted frames, MotionVLA represents recent observations as physically coherent motion evidence. Current visual tokens query this history to retrieve task-relevant motion information, which is then recoupled into the VLA stream under trajectory-grounded supervision. Experiments across simulation benchmarks and preliminary real-robot rollouts show that MotionVLA improves long-horizon manipulation while producing smoother and more direct executions. These results suggest that effective VLA memory is not just about providing more 4D context, but about exposing motion-consistent evidence that is usable for control.
