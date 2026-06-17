---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2283
focusopia_cluster_tags:
  - focusopia/cluster/personadrive-vla-agents-2283
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/personadrive-vla-agents-2283
---

# PersonaDrive VLA Agents

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-1465a55bff71",
  "source_nickname": "PersonaDrive VLA Agents",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:25:33.994Z",
  "batch_id": "manual-2026-06-15-76e24eb9a424",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: PersonaDrive: Human-Style Retrieval-Augmented VLA Agents for Closed-Loop Driving Simulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "PersonaDrive: Human-Style Retrieval-Augmented VLA Agents for Closed-Loop Driving Simulation",
  "url": "https://arxiv.org/abs/2606.12616",
  "canonical_url": "https://arxiv.org/abs/2606.12616",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Mahmoud Srewa, Praneetsai Iddamsetty, Mohammad Abdullah Al Faruque, Salma Elmalaki",
  "site_name": "arXiv",
  "published_at": "2026-06-10T19:16:31Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:25:33.994Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: PersonaDrive: Human-Style Retrieval-Augmented VLA Agents for Closed-Loop Driving Simulation
Authors: Mahmoud Srewa, Praneetsai Iddamsetty, Mohammad Abdullah Al Faruque, Salma Elmalaki
arXiv: 2606.12616
URL: https://arxiv.org/abs/2606.12616

Abstract:
Closed-loop driving simulators typically populate their enviro

## Metadata Text
Manual source: PersonaDrive: Human-Style Retrieval-Augmented VLA Agents for Closed-Loop Driving Simulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Mahmoud Srewa, Praneetsai Iddamsetty, Mohammad Abdullah Al Faruque, Salma Elmalaki
Site: arXiv

## Source Text
Title: PersonaDrive: Human-Style Retrieval-Augmented VLA Agents for Closed-Loop Driving Simulation
Authors: Mahmoud Srewa, Praneetsai Iddamsetty, Mohammad Abdullah Al Faruque, Salma Elmalaki
arXiv: 2606.12616
URL: https://arxiv.org/abs/2606.12616

Abstract:
Closed-loop driving simulators typically populate their environments with non-ego traffic agents that behave largely the same way, produced either by rule-based traffic managers or by learned models trained toward a single behavioral mode. Recent work introduces style variation through post-hoc labels on observational data or LLM-inferred reward weights, but these signals act as proxies for what a style should reward rather than demonstrations of humans explicitly asked to drive in that style. We introduce PersonaDrive, a pipeline that conditions a vision-language-action (VLA) driving agent on retrieved demonstrations from a style-instructed human driving dataset, in which participants drive CARLA leaderboard routes under aggressive, neutral, and conservative instructions on a driver-in-the-loop rig. The pipeline has three stages: (i) offline triplet mining over per-style human driving data using a combined image-text similarity score; (ii) training a lightweight retrieval head that fuses frozen visual features with a small control encoder over per-style databases; and (iii) fine-tuning a single VLA backbone to treat retrieved context points as in-context behavioral demonstrations during waypoint prediction. At inference, the same backbone is conditioned on any style by swapping which per-style database the retrieval head queries, so selecting a style requires no per-style retraining while enabling human-style, style-diverse non-ego agents for closed-loop simulation. On Bench2Drive, PersonaDrive (no style) improves the driving score by 4.6% over SimLingo and 2.5% over HiP-AD, and under style conditioning attains the highest driving score in every style within a roughly 2% band (its weakest style surpassing the strongest baseline, DMW, by 5.4%), while average speed and acceleration rise by 18% and 25% from the conservative to the aggressive instruction.
