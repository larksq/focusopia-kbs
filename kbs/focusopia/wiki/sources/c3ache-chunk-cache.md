---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2113
focusopia_cluster_tags:
  - focusopia/cluster/c3ache-chunk-cache-2113
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/c3ache-chunk-cache-2113
---

# C3ache Chunk Cache

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-009181ac3d75",
  "source_nickname": "C3ache Chunk Cache",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T01:49:01.619Z",
  "batch_id": "manual-2026-06-10-47f9ba560eb9",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: C$^3$ache: Accelerating World Action Models with Cross Inference Chunk Cache.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "C$^3$ache: Accelerating World Action Models with Cross Inference Chunk Cache",
  "url": "https://arxiv.org/abs/2606.08962",
  "canonical_url": "https://arxiv.org/abs/2606.08962",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Weisen Zhao, Lam Nguyen, Zhicong Lu, Yuzhang Shang",
  "site_name": "arXiv",
  "published_at": "2026-06-08T03:01:10Z",
  "updated_at": "",
  "observed_at": "2026-06-10T01:49:01.619Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: C$^3$ache: Accelerating World Action Models with Cross Inference Chunk Cache
Authors: Weisen Zhao, Lam Nguyen, Zhicong Lu, Yuzhang Shang
arXiv: 2606.08962
URL: https://arxiv.org/abs/2606.08962
Abstract:
World Action Models (WAMs) generalize better than standard Vision-Language-Action (VLA) policies to novel moti

## Metadata Text
Manual source: C$^3$ache: Accelerating World Action Models with Cross Inference Chunk Cache
Topic: Robot VLA, simulations, and physical general intelligence
Author: Weisen Zhao, Lam Nguyen, Zhicong Lu, Yuzhang Shang
Site: arXiv

## Source Text
Title: C$^3$ache: Accelerating World Action Models with Cross Inference Chunk Cache
Authors: Weisen Zhao, Lam Nguyen, Zhicong Lu, Yuzhang Shang
arXiv: 2606.08962
URL: https://arxiv.org/abs/2606.08962
Abstract:
World Action Models (WAMs) generalize better than standard Vision-Language-Action (VLA) policies to novel motions and environments, because a video-modeling objective lets them learn from abundant unlabeled video rather than scarce labeled robot demonstrations. This generalization is computationally expensive. To complete a task, a WAM runs over multiple inference chunks, and each chunk requires a costly denoising process. Existing acceleration methods reduce this cost by caching and reusing computation within a single chunk's denoising trajectory. Our empirical analysis reveals a substantial source of redundancy they overlook: redundancy across chunks. When a robot executes a smooth behavior, the residuals computed at a given denoising step are strongly correlated from one chunk to the next. We introduce C$^3$ache, a training-free method that caches and reuses these residuals across inference chunks at the same denoising step. Experiments on benchmarks with a Fast-WAM backbone show that C$^3$ache achieves up to a $2.5\times$ speedup in total wall-clock inference time, with negligible degradation in task success rate.
