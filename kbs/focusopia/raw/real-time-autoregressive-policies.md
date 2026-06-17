---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2285
focusopia_cluster_tags:
  - focusopia/cluster/real-time-autoregressive-policies-2285
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/real-time-autoregressive-policies-2285
---

# Real-Time Autoregressive Policies

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-2eb67cd5c220",
  "source_nickname": "Real-Time Autoregressive Policies",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:06:58.649Z",
  "batch_id": "manual-2026-06-15-fe31aa644696",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Real-Time Execution with Autoregressive Policies.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Real-Time Execution with Autoregressive Policies",
  "url": "https://arxiv.org/abs/2606.13355",
  "canonical_url": "https://arxiv.org/abs/2606.13355",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Sangkyu Lee, Seohyeon Park, Tackgeun You, Avi Caciularu, Idan Szpektor, Hwasup Lim, Youngjae Yu",
  "site_name": "arXiv",
  "published_at": "2026-06-11T13:43:01Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:06:58.649Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Real-Time Execution with Autoregressive Policies
Authors: Sangkyu Lee, Seohyeon Park, Tackgeun You, Avi Caciularu, Idan Szpektor, Hwasup Lim, Youngjae Yu
arXiv: 2606.13355
URL: https://arxiv.org/abs/2606.13355

Abstract:
Real-time execution, enabled by asynchronous inference that ensures both smooth action traje

## Metadata Text
Manual source: Real-Time Execution with Autoregressive Policies
Topic: Robot VLA, simulations, and physical general intelligence
Author: Sangkyu Lee, Seohyeon Park, Tackgeun You, Avi Caciularu, Idan Szpektor, Hwasup Lim, Youngjae Yu
Site: arXiv

## Source Text
Title: Real-Time Execution with Autoregressive Policies
Authors: Sangkyu Lee, Seohyeon Park, Tackgeun You, Avi Caciularu, Idan Szpektor, Hwasup Lim, Youngjae Yu
arXiv: 2606.13355
URL: https://arxiv.org/abs/2606.13355

Abstract:
Real-time execution, enabled by asynchronous inference that ensures both smooth action trajectories and fast reactivity, is critical for realistic deployments of large-scale Vision-Language-Action models. However, recent work on real-time execution primarily focuses on variants of diffusion policies, even though it is more critical for autoregressive policies given their slower rollout speed in synchronous inference. In contrast, we demonstrate that autoregressive policies can achieve real-time execution by adjusting the tokenization horizon and applying constrained decoding, thereby guaranteeing strict latency bounds that enable multi-trajectory decoding to maximize performance. Across simulated and real-world environments, we find that the autoregressive policy consistently outperforms its equivalent-level flow-matching policy counterpart while achieving significantly improved task completion speeds from synchronous inference. Coupled with the inherent advantages of autoregressive policies, such as faster convergence and better generalizability in instruction-following, these results confirm that autoregressive policies can remain a competitive policy type supporting real-time execution.
