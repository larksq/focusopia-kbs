---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2007
focusopia_cluster_tags:
  - focusopia/cluster/egoprimo-motion-control-2007
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/egoprimo-motion-control-2007
---

# EgoPriMo Motion Control

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-2e88f50b2bfe",
  "source_nickname": "EgoPriMo Motion Control",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "ai-agents-autonomy-and-verification",
  "topic_title": "AI agents, autonomy, and verification",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T07:40:19.846Z",
  "batch_id": "manual-2026-06-10-d89d76590866",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for AI agents, autonomy, and verification: EgoPriMo: Egocentric Motion Generation for Interactive Humanoid Control.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "EgoPriMo: Egocentric Motion Generation for Interactive Humanoid Control",
  "url": "https://arxiv.org/abs/2606.08495",
  "canonical_url": "https://arxiv.org/abs/2606.08495",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "AI agents, autonomy, and verification",
  "source_parser_type": "manual-long-text",
  "author": "Haoyang Ge, Peng Ren, Yukun Shi, Cong Huang, Kun Li, Kai Chen",
  "site_name": "arXiv",
  "published_at": "2026-06-07T07:49:19Z",
  "updated_at": "",
  "observed_at": "2026-06-10T07:40:19.846Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: EgoPriMo: Egocentric Motion Generation for Interactive Humanoid Control
Authors: Haoyang Ge, Peng Ren, Yukun Shi, Cong Huang, Kun Li, Kai Chen
arXiv: 2606.08495
URL: https://arxiv.org/abs/2606.08495
Abstract:
Humanoid robots require whole-body motions that adapt to scene context, task requirements, and user inte

## Metadata Text
Manual source: EgoPriMo: Egocentric Motion Generation for Interactive Humanoid Control
Topic: AI agents, autonomy, and verification
Author: Haoyang Ge, Peng Ren, Yukun Shi, Cong Huang, Kun Li, Kai Chen
Site: arXiv

## Source Text
Title: EgoPriMo: Egocentric Motion Generation for Interactive Humanoid Control
Authors: Haoyang Ge, Peng Ren, Yukun Shi, Cong Huang, Kun Li, Kai Chen
arXiv: 2606.08495
URL: https://arxiv.org/abs/2606.08495
Abstract:
Humanoid robots require whole-body motions that adapt to scene context, task requirements, and user intent. Motion tracking reproduces specified trajectories, and humanoid vision-language-action systems provide semantic interfaces, but neither offers a scalable and interactive prior for broad full-body behavior. We introduce EgoPriMo (Egocentric Motion Prior for Humanoid Robots), a unified framework that learns such priors from egocentric human demonstrations. Given egocentric observations and a text prompt, EgoPriMo reconstructs, generates, and forecasts SMPL-based full-body motion. Language is used as a high-level control signal rather than a complete motion specification. At the core of EgoPriMo is a Triple-stream DiT that jointly models body dynamics, egocentric visual context, and text; task-conditioning masks route different tasks and missing-modality data through the same checkpoint. Experiments on Nymeria and EgoExo4D show that one checkpoint improves egocentric motion generation over UniEgoMotion while supporting reconstruction and forecasting; the generated SMPL motions can also be executed by a Unitree humanoid controller. These results indicate a practical path from scalable egocentric observations to generalizable and interactive humanoid motion priors.
