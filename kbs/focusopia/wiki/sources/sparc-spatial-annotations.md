---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2376
focusopia_cluster_tags:
  - focusopia/cluster/sparc-spatial-annotations-2376
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/sparc-spatial-annotations-2376
---

# SPARC Spatial Annotations

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-9f25b6e54bac",
  "source_nickname": "SPARC Spatial Annotations",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T02:55:39.589Z",
  "batch_id": "manual-2026-06-15-43929350dd33",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: SPARC: Reliable Spatial Annotations from Robot Demonstrations at Scale.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "SPARC: Reliable Spatial Annotations from Robot Demonstrations at Scale",
  "url": "https://arxiv.org/abs/2606.13497",
  "canonical_url": "https://arxiv.org/abs/2606.13497",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Nils Blank, Paul Mattes, Maximilian Xiling Li, Jakub Suliga, Thomas Roth, Moritz Reuss, Pankhuri Vanjani, Rudolf Lioutikov",
  "site_name": "arXiv",
  "published_at": "2026-06-11T15:46:28Z",
  "updated_at": "",
  "observed_at": "2026-06-15T02:55:39.589Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: SPARC: Reliable Spatial Annotations from Robot Demonstrations at Scale
Authors: Nils Blank, Paul Mattes, Maximilian Xiling Li, Jakub Suliga, Thomas Roth, Moritz Reuss, Pankhuri Vanjani, Rudolf Lioutikov
arXiv: 2606.13497
URL: https://arxiv.org/abs/2606.13497

Abstract:
This work introduces Spatial Annotations fr

## Metadata Text
Manual source: SPARC: Reliable Spatial Annotations from Robot Demonstrations at Scale
Topic: Robot VLA, simulations, and physical general intelligence
Author: Nils Blank, Paul Mattes, Maximilian Xiling Li, Jakub Suliga, Thomas Roth, Moritz Reuss, Pankhuri Vanjani, Rudolf Lioutikov
Site: arXiv

## Source Text
Title: SPARC: Reliable Spatial Annotations from Robot Demonstrations at Scale
Authors: Nils Blank, Paul Mattes, Maximilian Xiling Li, Jakub Suliga, Thomas Roth, Moritz Reuss, Pankhuri Vanjani, Rudolf Lioutikov
arXiv: 2606.13497
URL: https://arxiv.org/abs/2606.13497

Abstract:
This work introduces Spatial Annotations from Robot Demonstrations with Reliability Calibration (SPARC), a risk-aware framework that automatically labels robot demonstrations with structured spatial annotations and assigns each annotation a reliability score. Structured spatial annotations, such as bounding boxes, object trajectories, and manipulation phase labels, benefit a broad range of robotics applications from training grounded robot policies and embodied foundation models to motion planning and hierarchical task composition. Existing automated pipelines generate such annotations at scale but provide no reliable quality signal: detector confidence is poorly calibrated for annotation correctness, forcing a choice between accepting noisy labels or discarding useful samples. In contrast to existing automated pipelines, SPARC leverages the spatio-temporal structure inherent to robot tasks to generate a reliability signal, reducing noisy labels and retaining more useful samples. We further introduce Interaction-Aware Bench (IA-Bench), a benchmark that measures model accuracy in grounding the locations of interacted objects in robot demonstrations. On 1.7k human-annotated demonstrations spanning diverse embodiments and scenarios, SPARC significantly outperforms detection-only baselines in localization accuracy while retaining three times more samples at high-precision operating points. Our experiments demonstrate that models finetuned on our annotations achieve state-of-the-art results on object-grounding and pointing benchmarks among similarly sized models, while remaining competitive on broader spatial-reasoning suites without manually verified or annotated training data. Furthermore, policies trained on SPARC-generated annotations outperform baselines in cluttered, visually ambiguous real-world scenes. Code, data, and models are available at intuitive-robots.github.io/sparc-labeling.
