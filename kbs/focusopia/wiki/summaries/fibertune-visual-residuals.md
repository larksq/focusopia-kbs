---
doc_type: short
full_text: sources/fibertune-visual-residuals.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2181
focusopia_cluster_tags:
  - focusopia/cluster/fibertune-visual-residuals-2181
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/fibertune-visual-residuals-2181
---

# FiberTune Visual Residuals

## Overview
FiberTune is a training-time objective for vision-language-action (VLA) fine-tuning that aims to prevent **residual visual collapse** when policies are trained on action demonstrations. The paper argues that standard action-supervised fine-tuning mainly constrains directions that change predicted actions, while leaving visual structure shared across action-equivalent states under-optimized. FiberTune addresses this by preserving teacher-structured visual residuals without adding inference-time cost.

## Core Idea
The method treats visual representations as having **action fibers**: local regions of states that lead to similar actions. Within these fibers, visual features can collapse if optimization focuses only on action loss. FiberTune explicitly preserves the non-action-predictive visual residual structure by:

- using an **online action probe** to estimate action-predictive feature directions,
- filtering those directions from intermediate visual-token representations,
- aligning the remaining probe-filtered residuals to a **frozen visual teacher**,
- and regularizing the **effective rank** of the residuals.

This combines action learning with representation preservation, linking to [[concepts/vision-language-action-models]], [[concepts/representation-collapse]], and [[concepts/teacher-student-distillation]].

## Main Findings
Under identical training conditions, FiberTune improves over task-loss-only fine-tuning in all six controlled simulation settings reported in the paper, spanning two benchmarks and two architectures (`pi_0.5` and `OpenVLA-OFT`). It also improves performance on a physical SO-101 pick-place task.

Reported examples include:

- **+10.7 percentage points SR(5)** on long-horizon CALVIN ABC-to-D
- Physical SO-101 task success increasing from **72.7% to 78.1%**

The authors report that these gains correlate with stronger probe-filtered residual teacher alignment and higher effective rank, supporting the claim that preserving visual residual structure helps maintain useful perception during action fine-tuning.

## Why It Matters
FiberTune suggests that VLA fine-tuning can lose important visual structure even when action performance improves. By protecting residual visual information tied to action-equivalent states, the method appears to improve both simulation and real-robot generalization. This makes it relevant to research on [[concepts/robot-learning]], [[concepts/generalization-in-robotics]], and [[concepts/physical-general-intelligence]].

## Key Terms
- **Action-supervised fine-tuning**: training a policy from demonstrations using action loss.
- **Action fiber**: a local set of states that induce similar actions.
- **Residual visual collapse**: loss of non-action-specific visual structure in learned representations.
- **Probe-filtered residuals**: visual features after removing action-predictive directions.
- **Effective rank**: a measure of how much usable structure remains in the representation.

## Takeaway
FiberTune argues that preserving structured visual residuals during VLA fine-tuning can improve robustness and performance, especially when moving from simulation to physical robot tasks.

## Related Concepts
- [[concepts/action-fiber-preservation]]
- [[concepts/probe-filtered-representation-alignment]]
- [[concepts/intention-decoupling]]
- [[concepts/staged-vlm-to-vla-bridging]]
- [[concepts/spatial-visual-imitation]]
- [[concepts/distribution-shift-robustness]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/embodied-trajectory-coupled-data]]
