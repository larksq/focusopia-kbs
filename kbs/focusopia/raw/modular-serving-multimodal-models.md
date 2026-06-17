---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2280
focusopia_cluster_tags:
  - focusopia/cluster/modular-serving-multimodal-models-2280
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/modular-serving-multimodal-models-2280
---

# Modular Serving Multimodal Models

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-b194f7b7a19a",
  "source_nickname": "Modular Serving Multimodal Models",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T02:34:32.568Z",
  "batch_id": "manual-2026-06-15-e0b86a184f0f",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: M*: A Modular, Extensible, Serving System for Multimodal Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "M*: A Modular, Extensible, Serving System for Multimodal Models",
  "url": "https://arxiv.org/abs/2606.12688",
  "canonical_url": "https://arxiv.org/abs/2606.12688",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Atindra Jha, Naomi Sagan, Keisuke Kamahori, Irmak Sivgin, Rohan Sanda, Steven Gao, Mark Horowitz, Luke Zettlemoyer, Olivia Hsu, Jure Leskovec, Baris Kasikci, Stephanie Wang",
  "site_name": "arXiv",
  "published_at": "2026-06-10T21:22:22Z",
  "updated_at": "",
  "observed_at": "2026-06-15T02:34:32.568Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: M*: A Modular, Extensible, Serving System for Multimodal Models
Authors: Atindra Jha, Naomi Sagan, Keisuke Kamahori, Irmak Sivgin, Rohan Sanda, Steven Gao, Mark Horowitz, Luke Zettlemoyer, Olivia Hsu, Jure Leskovec, Baris Kasikci, Stephanie Wang
arXiv: 2606.12688
URL: https://arxiv.org/abs/2606.12688

Abstract:


## Metadata Text
Manual source: M*: A Modular, Extensible, Serving System for Multimodal Models
Topic: Robot VLA, simulations, and physical general intelligence
Author: Atindra Jha, Naomi Sagan, Keisuke Kamahori, Irmak Sivgin, Rohan Sanda, Steven Gao, Mark Horowitz, Luke Zettlemoyer, Olivia Hsu, Jure Leskovec, Baris Kasikci, Stephanie Wang
Site: arXiv

## Source Text
Title: M*: A Modular, Extensible, Serving System for Multimodal Models
Authors: Atindra Jha, Naomi Sagan, Keisuke Kamahori, Irmak Sivgin, Rohan Sanda, Steven Gao, Mark Horowitz, Luke Zettlemoyer, Olivia Hsu, Jure Leskovec, Baris Kasikci, Stephanie Wang
arXiv: 2606.12688
URL: https://arxiv.org/abs/2606.12688

Abstract:
We are entering a new era of composite model architectures that integrate diverse components such as vision encoders, language backbones, diffusion and flow heads, audio codecs, action generators, and world-model predictors. Such architectures underpin a broad class of multimodal models, including unified multimodal models, omni models, speech-language models, vision-language-action policies, and world models. However, existing model serving frameworks were built on narrow assumptions about model structure, making them ill-suited to accommodate this new architectural diversity. Here we present M*, a universal serving system for efficient serving of composite AI models. M* represents models as dataflow graphs, processing requests spanning diverse modalities and tasks as traversals over these graphs. The core insight is a modular abstraction that supports arbitrary composition of model components, flexible placement onto a physical cluster, and model-agnostic optimizations within a distributed runtime. We call this abstraction the Walk Graph and show how it can concisely capture composite models from a broad range of families. We instantiate M* on representative models and find that it achieves, on average, 20% lower end-to-end latency than vLLM-Omni for text-to-image workloads on BAGEL, while delivering up to 2.9x lower real-time factor and 2.7x higher throughput for text-to-speech workloads on Qwen3-Omni. M* also outperforms the V-JEPA 2-AC rollout baseline for robotic planning by up to 12.5x. Thus, our work paves the road towards more efficient serving of complex models with minimal developer effort.
