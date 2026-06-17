---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2150
focusopia_cluster_tags:
  - focusopia/cluster/recovla-reward-compilation-2150
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/recovla-reward-compilation-2150
---

# ReCoVLA Reward Compilation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-4a97140ab5a3",
  "source_nickname": "ReCoVLA Reward Compilation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T03:21:56.149Z",
  "batch_id": "manual-2026-06-10-5fcaabb9e839",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies",
  "url": "https://arxiv.org/abs/2606.09630",
  "canonical_url": "https://arxiv.org/abs/2606.09630",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Haodi Hu, Chung-Ta Huang, Jing Liu, Ye Wang, Kei Suzuki, Matthew Brand, Toshiaki Koike-Akino",
  "site_name": "arXiv",
  "published_at": "2026-06-08T15:29:09Z",
  "updated_at": "",
  "observed_at": "2026-06-10T03:21:56.149Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies
Authors: Haodi Hu, Chung-Ta Huang, Jing Liu, Ye Wang, Kei Suzuki, Matthew Brand, Toshiaki Koike-Akino
arXiv: 2606.09630
URL: https://arxiv.org/abs/2606.09630
Abstract:
Vision-language-action (VLA) policies provide stro

## Metadata Text
Manual source: ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies
Topic: Robot VLA, simulations, and physical general intelligence
Author: Haodi Hu, Chung-Ta Huang, Jing Liu, Ye Wang, Kei Suzuki, Matthew Brand, Toshiaki Koike-Akino
Site: arXiv

## Source Text
Title: ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies
Authors: Haodi Hu, Chung-Ta Huang, Jing Liu, Ye Wang, Kei Suzuki, Matthew Brand, Toshiaki Koike-Akino
arXiv: 2606.09630
URL: https://arxiv.org/abs/2606.09630
Abstract:
Vision-language-action (VLA) policies provide strong priors for language-conditioned manipulation, but remain brittle in off-nominal states requiring targeted recovery. We propose ReCoVLA -- a failure-conditioned residual recovery framework that keeps a pretrained VLA policy frozen, uses an external vision-language model (VLM) to infer the failure mode and recovery stage, and compiles a structured reward from task-relevant components. Rather than using the VLM to generate actions or rewards directly, ReCoVLA uses it as a semantic reward selector: it predicts a recovery descriptor and reward mask for in-simulation residual-policy training, followed by zero-shot sim-to-real deployment of the trained recovery policies. This decouples high-level failure understanding from low-level corrective control to support different VLAs. Experiments across short-horizon, long-horizon, and contact-rich manipulation tasks show that ReCoVLA outperforms the tested baselines on average. In simulation, our reward compiler improves average success from 36.7% for the fine-tuned $π_{0.5}$ baseline to 66.7%. In physical zero-shot sim-to-real experiments, ReCoVLA achieves the best average performance, with 61.7% success.
