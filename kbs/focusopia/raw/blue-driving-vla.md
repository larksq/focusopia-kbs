---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1990
focusopia_cluster_tags:
  - focusopia/cluster/blue-driving-vla-1990
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/blue-driving-vla-1990
---

# BLUE Driving VLA

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-e1c7a5a2a9db",
  "source_nickname": "BLUE Driving VLA",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T01:31:27.918Z",
  "batch_id": "manual-2026-06-10-ba1e154ddf9e",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: BLUE: Toward Better Language Use in Efficient Vision-Language-Action Models for Autonomous Driving.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "BLUE: Toward Better Language Use in Efficient Vision-Language-Action Models for Autonomous Driving",
  "url": "https://arxiv.org/abs/2606.08684",
  "canonical_url": "https://arxiv.org/abs/2606.08684",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "George Ling, Lijin Yang, Hao Yang, Zhongzhan Huang",
  "site_name": "arXiv",
  "published_at": "2026-06-07T15:37:16Z",
  "updated_at": "",
  "observed_at": "2026-06-10T01:31:27.918Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: BLUE: Toward Better Language Use in Efficient Vision-Language-Action Models for Autonomous Driving
Authors: George Ling, Lijin Yang, Hao Yang, Zhongzhan Huang
arXiv: 2606.08684
URL: https://arxiv.org/abs/2606.08684
Abstract:
We present BLUE, a minimal method for better language use in vision-language-action (VLA

## Metadata Text
Manual source: BLUE: Toward Better Language Use in Efficient Vision-Language-Action Models for Autonomous Driving
Topic: Robot VLA, simulations, and physical general intelligence
Author: George Ling, Lijin Yang, Hao Yang, Zhongzhan Huang
Site: arXiv

## Source Text
Title: BLUE: Toward Better Language Use in Efficient Vision-Language-Action Models for Autonomous Driving
Authors: George Ling, Lijin Yang, Hao Yang, Zhongzhan Huang
arXiv: 2606.08684
URL: https://arxiv.org/abs/2606.08684
Abstract:
We present BLUE, a minimal method for better language use in vision-language-action (VLA) models for autonomous driving (AD). Through extensive analysis, we reveal that language matters on only a small fraction of routes, but on those routes it can greatly improve or degrade performance. Generating language at every frame is therefore inefficient, since most computation is spent on frames that do not benefit from language. We further show that pretrained VLA hidden states potentially already encode whether language will benefit a given frame, even though scene complexity and kinematic features alone struggle to predict this. Based on this finding, BLUE trains a lightweight gate on frozen VLA hidden states to decide per frame whether to activate language generation or predict actions directly, without modifying the backbone or requiring additional human annotation. With just a 0.11M-parameter gate, BLUE sets a new state of the art on both benchmarks, achieving 76.2% success rate on Bench2Drive and 36 driving score on Longest6 v2, while delivering 2.54x inference speedup and 8.9% success rate improvement over the backbone. BLUE provides a practical path toward efficient language-augmented AD, showing that VLA models can retain the benefits of language at a fraction of the cost. Our code, data, logs and checkpoints are fully available on https://github.com/George-Ling3/BLUE.
