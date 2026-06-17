---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2109
focusopia_cluster_tags:
  - focusopia/cluster/actprobe-failure-detection-2109
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/actprobe-failure-detection-2109
---

# ActProbe Failure Detection

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-0bf06e8229d0",
  "source_nickname": "ActProbe Failure Detection",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T06:55:43.021Z",
  "batch_id": "manual-2026-06-10-ae9b22e0e4b4",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: ActProbe: Action-Space Probe for Early Failure Detection of Generative Robot Policies.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "ActProbe: Action-Space Probe for Early Failure Detection of Generative Robot Policies",
  "url": "https://arxiv.org/abs/2606.08508",
  "canonical_url": "https://arxiv.org/abs/2606.08508",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Bingjia Huang, Xiangyu Li, Xiang Wang, Liang Mi, Zixu Hao, Weijun Wang, Hao Wu, Kun Li, Yunxin Liu, Ting Cao",
  "site_name": "arXiv",
  "published_at": "2026-06-07T08:18:11Z",
  "updated_at": "",
  "observed_at": "2026-06-10T06:55:43.021Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: ActProbe: Action-Space Probe for Early Failure Detection of Generative Robot Policies
Authors: Bingjia Huang, Xiangyu Li, Xiang Wang, Liang Mi, Zixu Hao, Weijun Wang, Hao Wu, Kun Li, Yunxin Liu, Ting Cao
arXiv: 2606.08508
URL: https://arxiv.org/abs/2606.08508
Abstract:
Generative robot policies fail unpredictabl

## Metadata Text
Manual source: ActProbe: Action-Space Probe for Early Failure Detection of Generative Robot Policies
Topic: Robot VLA, simulations, and physical general intelligence
Author: Bingjia Huang, Xiangyu Li, Xiang Wang, Liang Mi, Zixu Hao, Weijun Wang, Hao Wu, Kun Li, Yunxin Liu, Ting Cao
Site: arXiv

## Source Text
Title: ActProbe: Action-Space Probe for Early Failure Detection of Generative Robot Policies
Authors: Bingjia Huang, Xiangyu Li, Xiang Wang, Liang Mi, Zixu Hao, Weijun Wang, Hao Wu, Kun Li, Yunxin Liu, Ting Cao
arXiv: 2606.08508
URL: https://arxiv.org/abs/2606.08508
Abstract:
Generative robot policies fail unpredictably at deployment: they hesitate at critical moments, drift off-task, or commit to unrecoverable actions. Existing online failure detectors either require white-box access to policy internals or add runtime overhead through resampling and observation-side signals. Our empirical analysis shows that emitted action chunks themselves already carry strong predictive signal for impending failures in generative robot policies. Motivated by this observation, we introduce ActProbe, a lightweight, pure action-space detector that uses two compact signals available from a single forward pass: Temporal Consistency Error (TCE) between consecutive action chunks and Action Chunk Magnitude (ACM) of the current chunk. ActProbe maps these signals to per-step failure probabilities with a task-conditioned LSTM-MLP architecture. Across a diverse suite of generative robot policies and benchmarks, ActProbe raises alerts before failures become visually recognizable, improving the accuracy (F1)-timeliness Pareto frontier of failure detection by an average hypervolume gain of +12.7% over both internal- and external-feature baselines, with a +9.0% early-detection ROC-AUC lead on unseen tasks. ActProbe further transfers to deployment, predicting failures on unseen real-robot pick tasks and accelerating RL fine-tuning (PPO) with 2.9x fewer environment interactions.
