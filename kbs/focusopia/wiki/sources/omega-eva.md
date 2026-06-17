---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2145
focusopia_cluster_tags:
  - focusopia/cluster/omega-eva-2145
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/omega-eva-2145
---

# Omega EVA

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-dab956d23d7a",
  "source_nickname": "Omega EVA",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T02:05:05.977Z",
  "batch_id": "manual-2026-06-10-1dcd18b396f4",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: $ω$-EVA: Envision, Verify, and Act with Latent Interactive World Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "$ω$-EVA: Envision, Verify, and Act with Latent Interactive World Models",
  "url": "https://arxiv.org/abs/2606.09457",
  "canonical_url": "https://arxiv.org/abs/2606.09457",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Zhenguo Sun, Yu Sun, Hande Huang, Alois Knoll",
  "site_name": "arXiv",
  "published_at": "2026-06-08T13:12:56Z",
  "updated_at": "",
  "observed_at": "2026-06-10T02:05:05.977Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: $ω$-EVA: Envision, Verify, and Act with Latent Interactive World Models
Authors: Zhenguo Sun, Yu Sun, Hande Huang, Alois Knoll
arXiv: 2606.09457
URL: https://arxiv.org/abs/2606.09457
Abstract:
Embodied policies typically map current observations directly to actions, leaving candidate-action consequences implicit

## Metadata Text
Manual source: $ω$-EVA: Envision, Verify, and Act with Latent Interactive World Models
Topic: Robot VLA, simulations, and physical general intelligence
Author: Zhenguo Sun, Yu Sun, Hande Huang, Alois Knoll
Site: arXiv

## Source Text
Title: $ω$-EVA: Envision, Verify, and Act with Latent Interactive World Models
Authors: Zhenguo Sun, Yu Sun, Hande Huang, Alois Knoll
arXiv: 2606.09457
URL: https://arxiv.org/abs/2606.09457
Abstract:
Embodied policies typically map current observations directly to actions, leaving candidate-action consequences implicit. World models provide predictive supervision, representations, or external simulation, but rarely let a policy inspect the imagined consequence of its own proposal before acting. We introduce $ω$-EVA, a latent interactive world model that realizes an Envision--Verify--Act loop for embodied action generation. Its three-stage framework learns action-conditioned latent dynamics, trains a language-conditioned flow policy on dynamics-aware visual representations, and feeds the policy's proposal back through the world model. A tri-branch refiner jointly reasons over the current state, proposal-conditioned future, and proposed action to produce the final action chunk. Because consequence reasoning remains in latent feature space, $ω$-EVA avoids generating future videos at inference. Evaluations across diverse single-arm, bimanual, long-horizon, and perturbed simulation settings show that the complete interaction pipeline consistently improves the proposal policy, while latent diagnostics indicate meaningful action-conditioned future structure. With approximately 1.2B parameters and no additional robot-data pretraining, $ω$-EVA demonstrates a compact and competitive performance--scale--data trade-off, making the world model an active action-feedback module rather than a passive predictor.
