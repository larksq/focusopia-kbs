---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2365
focusopia_cluster_tags:
  - focusopia/cluster/iterative-visual-self-correction-2365
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/iterative-visual-self-correction-2365
---

# Iterative Visual Self-Correction

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-36e22c1596f0",
  "source_nickname": "Iterative Visual Self-Correction",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T02:42:12.943Z",
  "batch_id": "manual-2026-06-15-6f82d3151a76",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Iterative Visual Thinking: Teaching Vision-Language Models Spatial Self-Correction through Visual Feedback.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Iterative Visual Thinking: Teaching Vision-Language Models Spatial Self-Correction through Visual Feedback",
  "url": "https://arxiv.org/abs/2606.13156",
  "canonical_url": "https://arxiv.org/abs/2606.13156",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Animesh Tripathy, Aswanth Krishnan",
  "site_name": "arXiv",
  "published_at": "2026-06-11T10:27:29Z",
  "updated_at": "",
  "observed_at": "2026-06-15T02:42:12.943Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Iterative Visual Thinking: Teaching Vision-Language Models Spatial Self-Correction through Visual Feedback
Authors: Animesh Tripathy, Aswanth Krishnan
arXiv: 2606.13156
URL: https://arxiv.org/abs/2606.13156

Abstract:
Vision-language models (VLMs) achieve strong singleshot spatial grounding, yet lack any mechani

## Metadata Text
Manual source: Iterative Visual Thinking: Teaching Vision-Language Models Spatial Self-Correction through Visual Feedback
Topic: Robot VLA, simulations, and physical general intelligence
Author: Animesh Tripathy, Aswanth Krishnan
Site: arXiv

## Source Text
Title: Iterative Visual Thinking: Teaching Vision-Language Models Spatial Self-Correction through Visual Feedback
Authors: Animesh Tripathy, Aswanth Krishnan
arXiv: 2606.13156
URL: https://arxiv.org/abs/2606.13156

Abstract:
Vision-language models (VLMs) achieve strong singleshot spatial grounding, yet lack any mechanism to observe and correct their own predictions. We find that naively prompting a VLM to iterate over rendered visualizations of its predictions causes catastrophic failure: Acc@0.5 on referring expression comprehension collapses from 79.6% to 48.7% (a 31 percentage point drop), revealing a fundamental gap between grounding capability and self-correction ability. We propose Iterative Visual Thinking (IVT), a closed-loop framework in which the model predicts a bounding box, observes the prediction rendered on the image, and iteratively refines through visual feedback. A two-phase training recipe closes the self-correction gap: first, we exploit the base model's own predictions as realistic errors and prompt a teacher VLM to generate corrective reasoning traces, yielding supervised data without human annotation; second, we apply Group Relative Policy Optimization (GRPO) with a simple IoU reward to stabilize multi-step refinement. On a mixed benchmark spanning RefCOCOg, Ref-Adv, and Ref-L4 (505 test samples), SFT warm-up with IVT surpasses the single-shot base model on every metric: Acc@0.5 rises to 82.0% (+2.4pp), Acc@0.7 to 74.1% (+3.2pp), and Acc@0.9 to 48.3% (+2.8pp). GRPO further reduces per-step IoU degradation by 5x, stabilizing the refinement trajectory. All training uses only 2,400 samples on a single GPU, demonstrating that spatial self-correction is a learnable capability that can be instilled at modest scale.
