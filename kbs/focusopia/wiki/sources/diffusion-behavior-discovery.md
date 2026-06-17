---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2124
focusopia_cluster_tags:
  - focusopia/cluster/diffusion-behavior-discovery-2124
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/diffusion-behavior-discovery-2124
---

# Diffusion Behavior Discovery

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-51afbb7b21cb",
  "source_nickname": "Diffusion Behavior Discovery",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T03:51:59.935Z",
  "batch_id": "manual-2026-06-10-8b214f86ff22",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Guided Discovery of New Behaviors using Diffusion Policies.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Guided Discovery of New Behaviors using Diffusion Policies",
  "url": "https://arxiv.org/abs/2606.08743",
  "canonical_url": "https://arxiv.org/abs/2606.08743",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Dian Yu, Sebastian Sanokowski, Majid Khadiv",
  "site_name": "arXiv",
  "published_at": "2026-06-07T17:24:44Z",
  "updated_at": "",
  "observed_at": "2026-06-10T03:51:59.935Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Guided Discovery of New Behaviors using Diffusion Policies
Authors: Dian Yu, Sebastian Sanokowski, Majid Khadiv
arXiv: 2606.08743
URL: https://arxiv.org/abs/2606.08743
Abstract:
Diffusion models have become a powerful tool for generative modeling in robotics, with diffusion policies excelling at modeling multimo

## Metadata Text
Manual source: Guided Discovery of New Behaviors using Diffusion Policies
Topic: Robot VLA, simulations, and physical general intelligence
Author: Dian Yu, Sebastian Sanokowski, Majid Khadiv
Site: arXiv

## Source Text
Title: Guided Discovery of New Behaviors using Diffusion Policies
Authors: Dian Yu, Sebastian Sanokowski, Majid Khadiv
arXiv: 2606.08743
URL: https://arxiv.org/abs/2606.08743
Abstract:
Diffusion models have become a powerful tool for generative modeling in robotics, with diffusion policies excelling at modeling multimodal action-trajectory distributions. However, when demonstrations are limited, standard sampling often reproduces dominant behaviors while neglecting valid but rare modes, limiting the discovery of novel solutions. Existing approaches, such as guidance methods or combining reinforcement learning with diffusion, either push samples into infeasible regions or struggle to escape local minima, failing to systematically uncover diverse behaviors. To address these challenges, we propose a framework that combines Feynman-Kac correctors with a novel guiding potential that systematically guides diffusion policy samples towards promising yet underrepresented samples. These trajectories are refined using sampling-based trajectory optimization and reincorporated into the training set to retrain the diffusion policy. Our method effectively mines and repairs novel trajectories, enabling the systematic discovery of diverse and executable behaviors. We demonstrate the effectiveness of our framework across a range of manipulation environments, consistently discovering new behaviors.
