---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2381
focusopia_cluster_tags:
  - focusopia/cluster/weaver-world-model-2381
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/weaver-world-model-2381
---

# WEAVER World Model

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-460dd0b076a6",
  "source_nickname": "WEAVER World Model",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robot VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-15",
  "phase": "monitor",
  "generated_at": "2026-06-15T02:00:54.551Z",
  "batch_id": "manual-2026-06-15-2f0741f9042b",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robot VLA, simulations, and physical general intelligence: $\\texttt{WEAVER}$, Better, Faster, Longer: An Effective World Model for Robotic Manipulation.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "$\\texttt{WEAVER}$, Better, Faster, Longer: An Effective World Model for Robotic Manipulation",
  "url": "https://arxiv.org/abs/2606.13672",
  "canonical_url": "https://arxiv.org/abs/2606.13672",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robot VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Arnav Kumar Jain, Yilin Wu, Jesse Farebrother, Gokul Swamy, Andrea Bajcsy",
  "site_name": "arXiv",
  "published_at": "2026-06-11T17:59:15Z",
  "updated_at": "",
  "observed_at": "2026-06-15T02:00:54.551Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: $\texttt{WEAVER}$, Better, Faster, Longer: An Effective World Model for Robotic Manipulation
Authors: Arnav Kumar Jain, Yilin Wu, Jesse Farebrother, Gokul Swamy, Andrea Bajcsy
arXiv: 2606.13672
URL: https://arxiv.org/abs/2606.13672

Abstract:
The potential impacts of world models (WMs, i.e., learned simulators) 

## Metadata Text
Manual source: $\texttt{WEAVER}$, Better, Faster, Longer: An Effective World Model for Robotic Manipulation
Topic: Robot VLA, simulations, and physical general intelligence
Author: Arnav Kumar Jain, Yilin Wu, Jesse Farebrother, Gokul Swamy, Andrea Bajcsy
Site: arXiv

## Source Text
Title: $\texttt{WEAVER}$, Better, Faster, Longer: An Effective World Model for Robotic Manipulation
Authors: Arnav Kumar Jain, Yilin Wu, Jesse Farebrother, Gokul Swamy, Andrea Bajcsy
arXiv: 2606.13672
URL: https://arxiv.org/abs/2606.13672

Abstract:
The potential impacts of world models (WMs, i.e., learned simulators) on robotics are far-reaching -- policy evaluation, policy improvement, and test-time planning -- all with limited real-world interaction. To unlock these downstream capabilities, a WM needs to jointly satisfy three desiderata: $\textit{(i)}$ fidelity (i.e., producing simulated trajectories that correlate with reality), $\textit{(ii)}$ consistency (i.e., producing simulated trajectories that are coherent over long horizons), and $\textit{(iii)}$ efficiency (i.e., producing simulated trajectories quickly). We propose $\texttt{WEAVER}$ (World Estimation Across Views for Embodied Reasoning): a WM architecture that simultaneously achieves all three desiderata, providing state-of-the-art results on robotic manipulation tasks. $\texttt{WEAVER}$ is a multi-view WM trained to predict future latents and reward values via a flow-matching loss. We distill the key design decisions across model architecture, memory, and prediction objectives required to unlock the kinds of long-horizon dynamic manipulation tasks that have confounded prior world modeling approaches. We apply $\texttt{WEAVER}$ in robotic hardware, demonstrating its effectiveness at policy evaluation ($ρ$=0.870 correlation with real-world success rate), policy improvement (real-world success rate improvement of $38\%$ on top of the $π_{0.5}$ robot foundation model), and test-time planning (real-world success rate improvement of $14\%$ with a $5-10\times$ speedup over prior WMs). $\texttt{WEAVER}$ also demonstrates better performance than prior WMs when evaluated on out-of-distribution scenarios. Code, models, and videos at: https://arnavkj1995.github.io/WEAVER/ .
