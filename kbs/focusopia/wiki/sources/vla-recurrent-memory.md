---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2378
focusopia_cluster_tags:
  - focusopia/cluster/vla-recurrent-memory-2378
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/vla-recurrent-memory-2378
---

# μVLA Recurrent Memory

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-70e8bacdc8fe",
  "source_nickname": "μVLA Recurrent Memory",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T01:53:50.300Z",
  "batch_id": "manual-2026-06-15-46317e3c1902",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: $μ$VLA: On Recurrent Memory for Partially Observable Manipulation in VLA Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "$μ$VLA: On Recurrent Memory for Partially Observable Manipulation in VLA Models",
  "url": "https://arxiv.org/abs/2606.12497",
  "canonical_url": "https://arxiv.org/abs/2606.12497",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Egor Cherepanov, Nikita Kachaev, Daniil Zelezetsky, Aydar Bulatov, Artem Pshenitsyn, Yuri Kuratov, Alexey Skrynnik, Aleksandr I. Panov, Alexey K. Kovalev",
  "site_name": "arXiv",
  "published_at": "2026-06-10T13:26:40Z",
  "updated_at": "",
  "observed_at": "2026-06-15T01:53:50.300Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: $μ$VLA: On Recurrent Memory for Partially Observable Manipulation in VLA Models
Authors: Egor Cherepanov, Nikita Kachaev, Daniil Zelezetsky, Aydar Bulatov, Artem Pshenitsyn, Yuri Kuratov, Alexey Skrynnik, Aleksandr I. Panov, Alexey K. Kovalev
arXiv: 2606.12497
URL: https://arxiv.org/abs/2606.12497

Abstract:
Vis

## Metadata Text
Manual source: $μ$VLA: On Recurrent Memory for Partially Observable Manipulation in VLA Models
Topic: Robot VLA, simulations, and physical general intelligence
Author: Egor Cherepanov, Nikita Kachaev, Daniil Zelezetsky, Aydar Bulatov, Artem Pshenitsyn, Yuri Kuratov, Alexey Skrynnik, Aleksandr I. Panov, Alexey K. Kovalev
Site: arXiv

## Source Text
Title: $μ$VLA: On Recurrent Memory for Partially Observable Manipulation in VLA Models
Authors: Egor Cherepanov, Nikita Kachaev, Daniil Zelezetsky, Aydar Bulatov, Artem Pshenitsyn, Yuri Kuratov, Alexey Skrynnik, Aleksandr I. Panov, Alexey K. Kovalev
arXiv: 2606.12497
URL: https://arxiv.org/abs/2606.12497

Abstract:
Vision-language-action (VLA) models predict chunks of future actions from the current observation, an assumption that fails under partial observability, where decisions depend on information no longer visible. Existing memory-augmented VLAs simultaneously introduce recurrence, retrieval, compression modules, auxiliary objectives, hierarchical memory, or task-specific architectural changes, so the contribution of recurrence itself remains entangled with surrounding machinery. We present a controlled isolation study of recurrence in a strong pretrained VLA backbone. Our formulation augments the transformer with a small set of learnable memory tokens carried across timesteps and updated through self-attention, trained end to end with truncated backpropagation through time, with no auxiliary losses and no architectural changes. We instantiate this as $μ$VLA, a family of OpenVLA-OFT variants parameterized by memory width m, TBPTT length K, and the memory update rule (cross-step gradients or a detached EMA), so that recurrence is the only varying factor. On MIKASA-Robo, $μ$VLA improves average success rate on five training tasks from 0.42 to 0.84 at the strongest setting and reaches 0.23 on held-out tasks with the same memory structure versus 0.07 for the memoryless baseline. On tasks requiring different memory structure, performance remains near baseline. On LIBERO, the strongest recurrent variant achieves 96.2% average success, indicating no regression under full observability. We interpret these results as a calibration of the capability envelope of minimal in-backbone recurrence, identifying the regime in which it is sufficient and the regime where additional memory structure is required. Demos and videos can be found in https://avanturist322.github.io/mu-vla/.
