---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2362
focusopia_cluster_tags:
  - focusopia/cluster/g-mapp-reactive-motion-2362
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/g-mapp-reactive-motion-2362
---

# G-MAPP Reactive Motion

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-00d2df29d5f4",
  "source_nickname": "G-MAPP Reactive Motion",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T03:07:04.800Z",
  "batch_id": "manual-2026-06-15-abe6e6038c7c",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: G-MAPP: GPU-accelerated Multi-Agent Planning and Perception for Reactive Motion Generation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "G-MAPP: GPU-accelerated Multi-Agent Planning and Perception for Reactive Motion Generation",
  "url": "https://arxiv.org/abs/2606.12579",
  "canonical_url": "https://arxiv.org/abs/2606.12579",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Tanmay Bishnoi, Riddhiman Laha, Tobias Löw, Jose Alex Chandy, Luis F. C. Figueredo, Sami Haddadin",
  "site_name": "arXiv",
  "published_at": "2026-06-10T18:28:24Z",
  "updated_at": "",
  "observed_at": "2026-06-15T03:07:04.800Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: G-MAPP: GPU-accelerated Multi-Agent Planning and Perception for Reactive Motion Generation
Authors: Tanmay Bishnoi, Riddhiman Laha, Tobias Löw, Jose Alex Chandy, Luis F. C. Figueredo, Sami Haddadin
arXiv: 2606.12579
URL: https://arxiv.org/abs/2606.12579

Abstract:
Reactive motion generation in unstructured envir

## Metadata Text
Manual source: G-MAPP: GPU-accelerated Multi-Agent Planning and Perception for Reactive Motion Generation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Tanmay Bishnoi, Riddhiman Laha, Tobias Löw, Jose Alex Chandy, Luis F. C. Figueredo, Sami Haddadin
Site: arXiv

## Source Text
Title: G-MAPP: GPU-accelerated Multi-Agent Planning and Perception for Reactive Motion Generation
Authors: Tanmay Bishnoi, Riddhiman Laha, Tobias Löw, Jose Alex Chandy, Luis F. C. Figueredo, Sami Haddadin
arXiv: 2606.12579
URL: https://arxiv.org/abs/2606.12579

Abstract:
Reactive motion generation in unstructured environments remains an open challenge in robotics. Due to the computational complexity of collision-free motion generation, existing methods either generate global trajectories for static scenarios, or employ models that make conservative assumptions about the environment. This paper identifies the primary bottleneck as the runtime performance demand of planning on high-fidelity environments, and the temporal integration between the perception and planning modules. Therefore, we propose a framework that does not compromise on runtime performance and world representations for perception and planning by accelerating world modeling and vector-field based planning using the GPU. This allows us to achieve faster parallel state exploration for quasi-global trajectory planning, and tighter coupling of the perception-action loop in real-time for dynamic cluttered environments with off-the-shelf depth sensors. We quantitatively evaluate the computation-time and success rate differences for the CPU and GPU versions of our planner, and perform qualitative evaluations of our coupled framework using real-world experiments on a 7-DoF Franka Emika robot. Experimental results demonstrate that our GPU-based framework achieves up to a 5x speedup over the CPU version and successfully avoids collisions across both trivial and challenging physical world scenarios.
