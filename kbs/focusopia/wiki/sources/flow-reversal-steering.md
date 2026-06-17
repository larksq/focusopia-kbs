---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2359
focusopia_cluster_tags:
  - focusopia/cluster/flow-reversal-steering-2359
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/flow-reversal-steering-2359
---

# Flow Reversal Steering

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-841c97be5cdb",
  "source_nickname": "Flow Reversal Steering",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T03:42:44.445Z",
  "batch_id": "manual-2026-06-15-ecf2f29d8fba",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Improving Robotic Generalist Policies via Flow Reversal Steering.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Improving Robotic Generalist Policies via Flow Reversal Steering",
  "url": "https://arxiv.org/abs/2606.13675",
  "canonical_url": "https://arxiv.org/abs/2606.13675",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Andy Tang, William Chen, Andrew Wagenmaker, Chelsea Finn, Sergey Levine",
  "site_name": "arXiv",
  "published_at": "2026-06-11T17:59:45Z",
  "updated_at": "",
  "observed_at": "2026-06-15T03:42:44.445Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Improving Robotic Generalist Policies via Flow Reversal Steering
Authors: Andy Tang, William Chen, Andrew Wagenmaker, Chelsea Finn, Sergey Levine
arXiv: 2606.13675
URL: https://arxiv.org/abs/2606.13675

Abstract:
Generalist policies can learn a wide range of skills from diverse robot datasets. In order to solve 

## Metadata Text
Manual source: Improving Robotic Generalist Policies via Flow Reversal Steering
Topic: Robot VLA, simulations, and physical general intelligence
Author: Andy Tang, William Chen, Andrew Wagenmaker, Chelsea Finn, Sergey Levine
Site: arXiv

## Source Text
Title: Improving Robotic Generalist Policies via Flow Reversal Steering
Authors: Andy Tang, William Chen, Andrew Wagenmaker, Chelsea Finn, Sergey Levine
arXiv: 2606.13675
URL: https://arxiv.org/abs/2606.13675

Abstract:
Generalist policies can learn a wide range of skills from diverse robot datasets. In order to solve or improve on challenging new tasks, we need a way to infer and invoke the appropriate actions from the policy's rich behavioral prior, especially when directly commanding the policy fails. We focus on flow matching generalists and propose Flow Reversal Steering (FRS): a method that takes suboptimal but ``reasonable'' actions, finds their latent noises by passing them through the flow policy in reverse, and maps them to nearby generalist action modes. We evaluate FRS across many simulated and real-world manipulation settings. First, FRS can turn coarse semantic guidance from humans or vision-language models (VLMs) into corresponding good robot actions, improving zero-shot control. These gains can be distilled with behavioral cloning by training an auxiliary policy to output noises that the generalist maps to good actions -- showing up to 95% absolute task success rate boosts in under a minute of training. Finally, FRS enables policy improvement by bootstrapping reinforcement learning with semantic knowledge, improving on several tasks that standard RL fails to improve on.
