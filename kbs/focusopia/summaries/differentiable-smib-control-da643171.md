---
source_original_title: "Knowledge Integration in Differentiable Models: A Comparative Study of Data-Driven, Soft-Constrained, and Hard-Constrained Paradigms for Identification and Control of the Single Machine Infinite Bus System"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "differentiable-smib-control-da643171"
source_nickname: "Differentiable SMIB Control"
doc_type: short
full_text: sources/differentiable-smib-control-da643171.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Differentiable SMIB Control

## Overview
This paper compares three ways of integrating domain knowledge into differentiable models for dynamical systems: [[concepts/data-driven-models|data-driven]] Neural ODEs (NODEs), [[concepts/physics-informed-learning|soft-constrained]] Physics-Informed Neural Networks (PINNs), and [[concepts/differentiable-programming|hard-constrained]] Differentiable Programming (DP).

The benchmark is the Single Machine Infinite Bus power system, and the evaluation goes beyond prediction to include [[concepts/system-identification|parameter identification]] and [[concepts/control-synthesis|Linear Quadratic Regulator (LQR) control synthesis]].

## Main Findings
- **Knowledge representation shapes generalization.** NODEs learn the system operator and extrapolate more robustly, while PINNs learn a solution map and tend to generalize only within the training horizon.
- **Hard constraints improve optimization.** DP reduces learning to a low-dimensional physical parameter space, which leads to faster and more reliable convergence than soft-constrained methods.
- **Model fidelity affects downstream control.** DP produces controllers close to those obtained from ground-truth system parameters.
- **Data-driven models can still support control.** NODEs recover control-relevant Jacobians with about **3–4% relative error** and produce LQR gains within **0.36%** of the true solution.

## Practical Contribution
The paper proposes a decision framework for choosing among data-driven, soft-constrained, and hard-constrained strategies when building neural models for dynamical systems. The key tradeoff is between flexibility, physical fidelity, and downstream control performance.

## Why it matters
Although the paper is centered on control rather than symbolic reasoning, it is relevant to broader questions about [[concepts/knowledge-integration|knowledge integration]]: how explicit structure, inductive bias, and constrained representations affect learning, generalization, and task transfer.

## Metadata
- **Authors:** Shinhoo Kang, Sangwook Kim, Sehyun Yun
- **Published:** 2026-02-10
- **Updated:** 2026-04-11
- **Source:** arXiv
- **Topic:** Program synthesis, symbolic reasoning, and ARC-style problem solving

## Related Concepts
- [[concepts/knowledge-integration]]
- [[concepts/differentiable-programming]]
- [[concepts/physics-informed-learning]]
- [[concepts/control-barrier-functions]]
