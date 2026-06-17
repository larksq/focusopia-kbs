---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2006
focusopia_cluster_tags:
  - focusopia/cluster/echo-memory-action-worlds-2006
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/echo-memory-action-worlds-2006
---

# Echo-Memory Action Worlds

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-9bc403fd64d4",
  "source_nickname": "Echo-Memory Action Worlds",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T05:04:54.664Z",
  "batch_id": "manual-2026-06-10-4ee1309733ae",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Echo-Memory: A Controlled Study of Memory in Action World Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Echo-Memory: A Controlled Study of Memory in Action World Models",
  "url": "https://arxiv.org/abs/2606.09803",
  "canonical_url": "https://arxiv.org/abs/2606.09803",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Wayne King, Zeyue Xue, Yuxuan Bian, Jie Huang, Haoran Li, Yaowei Li, Yaofeng Su, Yuming Li, Haoyu Wang, Shiyi Zhang, Songchun Zhang, Yuwei Niu, Sihan Xu, Junhao Zhuang, Haoyang Huang, Nan Duan",
  "site_name": "arXiv",
  "published_at": "2026-06-08T17:54:10Z",
  "updated_at": "",
  "observed_at": "2026-06-10T05:04:54.664Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Echo-Memory: A Controlled Study of Memory in Action World Models
Authors: Wayne King, Zeyue Xue, Yuxuan Bian, Jie Huang, Haoran Li, Yaowei Li, Yaofeng Su, Yuming Li, Haoyu Wang, Shiyi Zhang, Songchun Zhang, Yuwei Niu, Sihan Xu, Junhao Zhuang, Haoyang Huang, Nan Duan
arXiv: 2606.09803
URL: https://arxiv.org/abs/2

## Metadata Text
Manual source: Echo-Memory: A Controlled Study of Memory in Action World Models
Topic: Robot VLA, simulations, and physical general intelligence
Author: Wayne King, Zeyue Xue, Yuxuan Bian, Jie Huang, Haoran Li, Yaowei Li, Yaofeng Su, Yuming Li, Haoyu Wang, Shiyi Zhang, Songchun Zhang, Yuwei Niu, Sihan Xu, Junhao Zhuang, Haoyang Huang, Nan Duan
Site: arXiv

## Source Text
Title: Echo-Memory: A Controlled Study of Memory in Action World Models
Authors: Wayne King, Zeyue Xue, Yuxuan Bian, Jie Huang, Haoran Li, Yaowei Li, Yaofeng Su, Yuming Li, Haoyu Wang, Shiyi Zhang, Songchun Zhang, Yuwei Niu, Sihan Xu, Junhao Zhuang, Haoyang Huang, Nan Duan
arXiv: 2606.09803
URL: https://arxiv.org/abs/2606.09803
Abstract:
We present \textbf{Echo-Memory}, a controlled study of memory mechanisms in action-conditioned world models. These models generate multi-segment videos from a first frame, text prompt, and camera-action sequence, but their central failure is often memory rather than local image synthesis: after the camera leaves and returns, the scene or salient object may silently change. Existing memory designs are hard to compare because gains are entangled with backbone, training, retrieval, and evaluation differences. Echo-Memory fixes the action-to-video interface and varies only how history is stored and read by the generator. Under a shared video diffusion backbone, optimizer, camera-action representation, sampler, and evaluation pipeline, we compare raw context, compression-based memory, spatial summaries with different read-out paths, and state-space recurrence. This matched matrix separates four otherwise conflated axes: \emph{capacity}, \emph{compression}, \emph{read-out}, and \emph{recurrence}. We also evaluate memory through a three-branch protocol: replay quality, in-domain loop revisit, and open-domain return probes. The branches routinely disagree, showing that replay fidelity is not a sufficient proxy for remembering a world. Three findings follow. Raw context is a strong capacity baseline and improves open-domain return far more than it improves replay metrics. Compactness is not a free substitute for capacity: aggressive spatial and hybrid-compression memories lose the salient evidence needed for return. Finally, block-wise state-space recurrence is the strongest open-domain return mechanism in our matrix, showing that the structure of implicit memory matters as much as the decision to use it. These results provide a compact protocol for studying memory in action world models beyond isolated replay metrics.
