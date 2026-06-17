---
source_original_title: "On the Existence of Quadratic Control Lyapunov Functions for Koopman-Operator based Bilinear Systems"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "koopman-bilinear-control-030ddaf9"
source_nickname: "Koopman Bilinear Control"
doc_type: short
full_text: sources/koopman-bilinear-control-030ddaf9.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# Koopman Bilinear Control

## Summary
This paper studies **quadratic Control Lyapunov Functions (CLFs)** for **Koopman-operator based bilinear systems** and shows that this popular control-design choice is often too restrictive to be useful in high dimensions.

The main result is that, under mild conditions, the existence of a quadratic CLF implies that the bilinear system is stabilizable by a **constant input**—meaning the control does not need to vary over time. This is a strong limitation: it suggests that many systems represented in Koopman form may not admit a useful quadratic CLF unless they are already stabilizable in a very simple way.

## Key ideas
- **Koopman-based bilinear models** provide data-driven linear/bilinear representations of nonlinear control systems.
- These lifted representations can become **high-dimensional**, making controller synthesis difficult.
- **Quadratic CLFs** are attractive because they are simple and standard, but the paper argues they are highly restrictive in this setting.
- The authors derive an exact **quadratically constrained quadratic program (QCQP)** characterization of valid quadratic CLFs.
- Because QCQPs are **NP-hard**, they also propose a **convex semidefinite relaxation** that gives a sufficient test for validity.

## Main findings
- For the **single-input case**, the authors prove that a quadratic CLF implies **constant control stabilizability**.
- They also provide empirical evidence that a similar phenomenon often appears in **high-dimensional multi-input systems**.
- Overall, the paper suggests that quadratic CLFs may not scale well as a certificate for control in Koopman-lifted bilinear systems.

## Why it matters
This work is relevant to research on **symbolic reasoning**, **control synthesis**, and **abstraction in high-dimensional state spaces** because it highlights a limit on a widely used functional certificate. In the broader context of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/compositional-reasoning]], it is an example of how a compact mathematical representation can become too constrained to support flexible downstream decision-making.

## Concepts to connect
- [[Koopman operator]]
- [[Bilinear systems]]
- [[Control Lyapunov function]]
- [[Semidefinite relaxation]]
- [[concepts/convex-optimization]]
- [[High-dimensional control]]
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]

## Takeaway
Quadratic CLFs are elegant but often too rigid for Koopman-lifted bilinear systems; the paper characterizes this rigorously and offers a relaxation-based alternative for checking feasibility.

## Related Concepts
- [[concepts/control-lyapunov-functions]]
- [[concepts/koopman-lifted-control-models]]
- [[concepts/representation_bottleneck]]
- [[concepts/contract-synthesis]]
- [[concepts/counterexample-guided-learning]]
- [[concepts/ir-selection]]
- [[concepts/llm-guided-symbolic-optimization]]
