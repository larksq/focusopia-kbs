---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2033
focusopia_cluster_tags:
  - focusopia/cluster/structured-driving-retrieval-2033
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/structured-driving-retrieval-2033
---

# Structured Driving Retrieval

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-145ee2adacc1",
  "source_nickname": "Structured Driving Retrieval",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T06:00:29.411Z",
  "batch_id": "manual-2026-06-10-1f3e65affc32",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Driving Video Retrieval for Complex Queries with Structured Grounding.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Driving Video Retrieval for Complex Queries with Structured Grounding",
  "url": "https://arxiv.org/abs/2606.09109",
  "canonical_url": "https://arxiv.org/abs/2606.09109",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Manyi Yao, Sparsh Garg, Christian Shelton, Amit Roy-Chowdhury, Abhishek Aich",
  "site_name": "arXiv",
  "published_at": "2026-06-08T07:00:33Z",
  "updated_at": "",
  "observed_at": "2026-06-10T06:00:29.411Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Driving Video Retrieval for Complex Queries with Structured Grounding
Authors: Manyi Yao, Sparsh Garg, Christian Shelton, Amit Roy-Chowdhury, Abhishek Aich
arXiv: 2606.09109
URL: https://arxiv.org/abs/2606.09109
Abstract:
Video retrieval at scale is central to data curation and safety validation in autonomous dr

## Metadata Text
Manual source: Driving Video Retrieval for Complex Queries with Structured Grounding
Topic: Robot VLA, simulations, and physical general intelligence
Author: Manyi Yao, Sparsh Garg, Christian Shelton, Amit Roy-Chowdhury, Abhishek Aich
Site: arXiv

## Source Text
Title: Driving Video Retrieval for Complex Queries with Structured Grounding
Authors: Manyi Yao, Sparsh Garg, Christian Shelton, Amit Roy-Chowdhury, Abhishek Aich
arXiv: 2606.09109
URL: https://arxiv.org/abs/2606.09109
Abstract:
Video retrieval at scale is central to data curation and safety validation in autonomous driving, where users want to find not only scenes but also dynamic events such as cut-ins and hard braking. Existing vision-language and keyword-based retrieval methods often miss these events because the relevant motion may not be explicitly described in text or captured by lexical overlap. Rule-based retrieval can encode such events more directly, but it is brittle: generated or hand-written rules often fail when their assumptions do not match real driving data. We propose STRIVE-D, a data-calibrated retrieval framework for driving videos. It uses weakly labeled in-domain videos to estimate when a query rule is reliable, adapt rules that mismatch observed data, and fuse calibrated rule scores with vision-language and keyword-based retrieval signals. Across three driving benchmarks, including newly released human-annotated event data on DrivingDojo, STRIVE-D delivers up to 84% relative improvement in top-1 accuracy over state-of-the-art methods.
