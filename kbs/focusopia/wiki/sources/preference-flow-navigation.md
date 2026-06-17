---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2372
focusopia_cluster_tags:
  - focusopia/cluster/preference-flow-navigation-2372
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/preference-flow-navigation-2372
---

# Preference Flow Navigation

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-d47e6589d999",
  "source_nickname": "Preference Flow Navigation",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:57:12.516Z",
  "batch_id": "manual-2026-06-15-8c20c5b910d1",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: From Imitation to Alignment: Human-Preference Flow Policies for Long-Horizon Sidewalk Navigation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "From Imitation to Alignment: Human-Preference Flow Policies for Long-Horizon Sidewalk Navigation",
  "url": "https://arxiv.org/abs/2606.12603",
  "canonical_url": "https://arxiv.org/abs/2606.12603",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Honglin He, Zhizheng Liu, Yukai Ma, Bolei Zhou",
  "site_name": "arXiv",
  "published_at": "2026-06-10T19:01:31Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:57:12.516Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: From Imitation to Alignment: Human-Preference Flow Policies for Long-Horizon Sidewalk Navigation
Authors: Honglin He, Zhizheng Liu, Yukai Ma, Bolei Zhou
arXiv: 2606.12603
URL: https://arxiv.org/abs/2606.12603

Abstract:
Autonomous long-horizon sidewalk navigation is essential for micro-mobility applications such

## Metadata Text
Manual source: From Imitation to Alignment: Human-Preference Flow Policies for Long-Horizon Sidewalk Navigation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Honglin He, Zhizheng Liu, Yukai Ma, Bolei Zhou
Site: arXiv

## Source Text
Title: From Imitation to Alignment: Human-Preference Flow Policies for Long-Horizon Sidewalk Navigation
Authors: Honglin He, Zhizheng Liu, Yukai Ma, Bolei Zhou
arXiv: 2606.12603
URL: https://arxiv.org/abs/2606.12603

Abstract:
Autonomous long-horizon sidewalk navigation is essential for micro-mobility applications such as robotic food delivery and assistive electronic wheelchairs. Unlike autonomous driving on the road, long-horizon sidewalk navigation requires precise maneuvering through unpredictable sidewalk terrains and pedestrians, with a lightweight perception stack as minimal as a single monocular RGB camera. While imitation learning (IL) from demonstrations offers a practical solution, the resulting autopilot policy often suffers from compounding errors, a lack of social compliance on sidewalks, and deficiencies in counterfactual reasoning to handle complex situations. To address these challenges, we introduce FlowPilot, a mapless navigation policy that achieves robust and efficient long-horizon navigation performance using only a monocular RGB camera. We first propose to use anchored flow matching as an action representation for policy pre-training on large-scale robot fleet data and to capture the diverse, complex, multimodal distribution of sidewalk navigation behaviors. To bridge the gap between imitation and alignment, we further design a human-in-the-loop preference learning scheme to tune the policy on a small amount of human intervention data. It strengthens the model's counterfactual reasoning and social compliance on sidewalks. We evaluate FlowPilot through extensive simulation and real-world experiments in diverse sidewalk environments. FlowPilot achieves 42% success rate and 66% route completion in simulation, while FlowPilot-HP further improves real-world robustness and social compliance, reducing IR by 40.0% and NIR by 52.1% relative to the base model.
