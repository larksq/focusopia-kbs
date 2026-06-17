---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1954
focusopia_cluster_tags:
  - focusopia/cluster/probeact-failure-recovery-1954
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/probeact-failure-recovery-1954
---

# ProbeAct Failure Recovery

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-ac0b83498616",
  "source_nickname": "ProbeAct Failure Recovery",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-06-10",
  "phase": "monitor",
  "generated_at": "2026-06-10T00:59:21.160Z",
  "batch_id": "manual-2026-06-10-8125d878d7df",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: ProbeAct: Probe-Guided Training-Free Failure Recovery in Vision-Language-Action Models.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "ProbeAct: Probe-Guided Training-Free Failure Recovery in Vision-Language-Action Models",
  "url": "https://arxiv.org/abs/2606.09740",
  "canonical_url": "https://arxiv.org/abs/2606.09740",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Fan Zhang, Seongbin Park, Baharan Mirzasoleiman, Shariar Talebi, Nader Sehatbakhsh",
  "site_name": "arXiv",
  "published_at": "2026-06-08T17:04:24Z",
  "updated_at": "",
  "observed_at": "2026-06-10T00:59:21.160Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
Title: ProbeAct: Probe-Guided Training-Free Failure Recovery in Vision-Language-Action Models
Authors: Fan Zhang, Seongbin Park, Baharan Mirzasoleiman, Shariar Talebi, Nader Sehatbakhsh
arXiv: https://arxiv.org/abs/2606.09740
Published: 2026-06-08
Selection rationale: Training-free VLA failure recovery via hidden-state

## Metadata Text
Manual source: ProbeAct: Probe-Guided Training-Free Failure Recovery in Vision-Language-Action Models
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Fan Zhang, Seongbin Park, Baharan Mirzasoleiman, Shariar Talebi, Nader Sehatbakhsh
Site: arXiv

## Source Text
Title: ProbeAct: Probe-Guided Training-Free Failure Recovery in Vision-Language-Action Models
Authors: Fan Zhang, Seongbin Park, Baharan Mirzasoleiman, Shariar Talebi, Nader Sehatbakhsh
arXiv: https://arxiv.org/abs/2606.09740
Published: 2026-06-08
Selection rationale: Training-free VLA failure recovery via hidden-state probing; complements SO-101 benchmark evidence with a concrete runtime intervention.
Abstract: Vision-Language-Action (VLA) models demonstrate strong perfor-1 mance on language-conditioned robotic manipulation within their training dis-2 tribution, yet their generalization capabilities remain fundamentally limited. They3 lack the robustness required to handle perturbations, frequently failing when con-4 fronted with lighting changes, altered camera viewpoints, or small initial-state5 variations. We propose PROBEACT, a training-free runtime intervention frame-6 work that detects and recovers from grasping and placement failures in pre-7 trained VLA policies without modifying their weights or requiring additional8 demonstrations. PROBEACT combines three components: (i) a lightweight multi-9 target hidden-state probe that predicts the 3D positions of task-relevant objects10 from intermediate VLA features, with Hungarian-matched identity tracking for11 multi-object scenes; (ii) an object-agnostic kinematic state machine that detects12 grasp, transport, and placement failures using only gripper-internal signals and13 end-effector kinematics; and (iii) a hierarchical Control Barrier Function (CBF)14 filter that encodes repeated-failure locations as soft safe-set constraints, mini-15 mally correcting VLA actions while preserving baseline behavior. As a plug-and-16 play, training-free intervention loop, PROBEACT is orthogonal to existing train-17 ing pipelines. Evaluated on the LIBERO-plus benchmark, our framework acts as18 a universal safety net, improving the success rate of the OpenVLA-OFT model19 from 69.6% to 74.1%, while demonstrating broad applicability to both base and20 fine-tuned VLA policies.
