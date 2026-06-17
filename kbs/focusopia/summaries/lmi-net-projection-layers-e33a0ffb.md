---
source_original_title: "LMI-Net: Linear Matrix Inequality--Constrained Neural Networks via Differentiable Projection Layers"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "lmi-net-projection-layers-e33a0ffb"
source_nickname: "LMI-Net Projection Layers"
doc_type: short
full_text: sources/lmi-net-projection-layers-e33a0ffb.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/penalty-methods-2248
---

# LMI-Net Projection Layers

## Overview
LMI-Net is a modular neural-network layer that enforces **linear matrix inequality (LMI)** constraints by construction. The paper targets settings where learned models must satisfy hard mathematical guarantees, especially in control and certificate synthesis, and argues that soft penalties are often insufficient when feasibility must be preserved under distribution shift.

## Core idea
The method converts the constrained set defined by LMIs into an equivalent representation involving:
- an **affine equality constraint**, and
- the **positive semidefinite cone**.

A differentiable projection layer then solves the constrained projection problem during the forward pass using **Douglas-Rachford splitting**, while the backward pass uses **implicit differentiation** to propagate gradients efficiently.

## Main contributions
- A **differentiable projection layer** for LMI-constrained learning.
- A construction that enforces feasibility **by design**, rather than only encouraging it with penalties.
- Theoretical guarantees that the projection procedure converges to a **feasible point**.
- An approach that bridges **semidefinite-program-based certification** with modern neural-network training.

## Findings
The experiments show that LMI-Net improves feasibility compared with soft-constrained baselines, especially under **distribution shift**, while keeping inference fast. Reported applications include:
- **invariant ellipsoid synthesis**
- **joint controller-and-certificate design** for disturbed linear systems

## Why it matters
This work is relevant to [[concepts/constrained-learning]] and [[concepts/differentiable_optimization]] because it demonstrates how differentiable layers can embed strict mathematical structure into learned models. It also connects to [[concepts/formal-guarantees-in-learning]] by showing how neural systems can preserve safety- and stability-related constraints.

## Takeaway
LMI-Net shows that hard LMI constraints can be integrated into neural networks through a principled projection-based layer, improving reliability without sacrificing practical efficiency.

## Related Concepts
- [[concepts/constrained-learning]]
- [[concepts/differentiable-projection-layers]]
- [[concepts/formal-guarantees-in-learning]]
- [[concepts/control-lyapunov-functions]]
- [[concepts/koopman-lifted-control-models]]
- [[concepts/counterexample-guided-learning]]
- [[concepts/contract-synthesis]]
- [[concepts/representation_bottleneck]]
- [[concepts/llm-guided-symbolic-optimization]]
