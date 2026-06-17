---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2367
focusopia_cluster_tags:
  - focusopia/cluster/maskwam-prompting-2367
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/maskwam-prompting-2367
---

# MaskWAM Prompting

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-595edca2b592",
  "source_nickname": "MaskWAM Prompting",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:37:02.872Z",
  "batch_id": "manual-2026-06-15-c1ad5e03aeb8",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: MaskWAM: Unifying Mask Prompting and Prediction for World-Action Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "MaskWAM: Unifying Mask Prompting and Prediction for World-Action Models",
  "url": "https://arxiv.org/abs/2606.13515",
  "canonical_url": "https://arxiv.org/abs/2606.13515",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Hanyang Yu, Haitao Lin, Jingbo Zhang, Wenyao Zhang, Chenghao Gu, Heng Li, Ping Tan",
  "site_name": "arXiv",
  "published_at": "2026-06-11T16:02:42Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:37:02.872Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: MaskWAM: Unifying Mask Prompting and Prediction for World-Action Models
Authors: Hanyang Yu, Haitao Lin, Jingbo Zhang, Wenyao Zhang, Chenghao Gu, Heng Li, Ping Tan
arXiv: 2606.13515
URL: https://arxiv.org/abs/2606.13515

Abstract:
World Action Models (WAMs) present a promising paradigm for robotic control via vi

## Metadata Text
Manual source: MaskWAM: Unifying Mask Prompting and Prediction for World-Action Models
Topic: Robot VLA, simulations, and physical general intelligence
Author: Hanyang Yu, Haitao Lin, Jingbo Zhang, Wenyao Zhang, Chenghao Gu, Heng Li, Ping Tan
Site: arXiv

## Source Text
Title: MaskWAM: Unifying Mask Prompting and Prediction for World-Action Models
Authors: Hanyang Yu, Haitao Lin, Jingbo Zhang, Wenyao Zhang, Chenghao Gu, Heng Li, Ping Tan
arXiv: 2606.13515
URL: https://arxiv.org/abs/2606.13515

Abstract:
World Action Models (WAMs) present a promising paradigm for robotic control via video prediction. However, current WAMs suffer from fundamental spatial bottlenecks: standard text inputs introduce referential ambiguity in cluttered scenes, while unstructured RGB predictions lack semantic grounding and remain biased by task-irrelevant backgrounds. To overcome these limitations, we introduce MaskWAM, an object-centric world-action model. By jointly integrating masks as both explicit inputs and predictions via a unified Mixture of Transformers (MoT), MaskWAM unlocks robust policy generalization. This design provides two key benefits: (1) predicting future masks yields object-centric semantic supervision that suppresses visual noise, significantly enhancing even standard text-conditioned WAMs; and (2) coupling this predictive supervision with first-frame visual prompts, such as target object masks, establishes a precise spatial anchor that substantially reduces language ambiguity. Crucially, as WAMs are inherently vision-driven architectures, direct mask conditioning yields substantially stronger guidance than text alone, establishing a precise and robust paradigm for manipulating unseen objects. Evaluations on LIBERO, RoboTwin, and real-world tasks demonstrate that MaskWAM significantly outperforms baselines in both language-clear and language-ambiguous tasks.
