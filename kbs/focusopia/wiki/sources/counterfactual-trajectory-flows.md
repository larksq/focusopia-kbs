---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2118
focusopia_cluster_tags:
  - focusopia/cluster/counterfactual-trajectory-flows-2118
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/counterfactual-trajectory-flows-2118
---

# Counterfactual Trajectory Flows

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-3d56283eeeaa",
  "source_nickname": "Counterfactual Trajectory Flows",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T06:28:25.706Z",
  "batch_id": "manual-2026-06-10-09764eb3b0c2",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: Counterfactual Transport Flows for Offline Conservative Trajectory Refinement.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Counterfactual Transport Flows for Offline Conservative Trajectory Refinement",
  "url": "https://arxiv.org/abs/2606.09115",
  "canonical_url": "https://arxiv.org/abs/2606.09115",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Lena Krieger, Xuan Zhao, Zhuo Cao, Qin Wang, Hanno Scharr, Ira Assent",
  "site_name": "arXiv",
  "published_at": "2026-06-08T07:11:03Z",
  "updated_at": "",
  "observed_at": "2026-06-10T06:28:25.706Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: Counterfactual Transport Flows for Offline Conservative Trajectory Refinement
Authors: Lena Krieger, Xuan Zhao, Zhuo Cao, Qin Wang, Hanno Scharr, Ira Assent
arXiv: 2606.09115
URL: https://arxiv.org/abs/2606.09115
Abstract:
Offline reinforcement learning (RL) offers a path to policy improvement from logged data a

## Metadata Text
Manual source: Counterfactual Transport Flows for Offline Conservative Trajectory Refinement
Topic: Robot VLA, simulations, and physical general intelligence
Author: Lena Krieger, Xuan Zhao, Zhuo Cao, Qin Wang, Hanno Scharr, Ira Assent
Site: arXiv

## Source Text
Title: Counterfactual Transport Flows for Offline Conservative Trajectory Refinement
Authors: Lena Krieger, Xuan Zhao, Zhuo Cao, Qin Wang, Hanno Scharr, Ira Assent
arXiv: 2606.09115
URL: https://arxiv.org/abs/2606.09115
Abstract:
Offline reinforcement learning (RL) offers a path to policy improvement from logged data alone, using historical returns or other measurable outcomes as world feedback. A key difficulty is improving observed behavior without extrapolating beyond what the offline data supports. We propose \emph{counterfactual transport flows}, a source-conditioned trajectory refinement framework for offline decision-making guided by world feedback. Given a low-feedback candidate trajectory, we construct local preference pairs from offline data by retrieving nearby trajectories in latent trajectory space with higher task-specific feedback, and use them as weak supervision for conservative refinement. The framework learns instance-specific refinement directions: at inference time, a refinement strength parameter controls how far the candidate trajectory is transported, enabling a trade-off between preserving the original behavior and applying stronger improvement. Experiments on D4RL benchmarks, including AntMaze and MuJoCo tasks, show that our method improves behavior from historical returns as world feedback, while providing interpretable trajectory-level refinement paths.
