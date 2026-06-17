---
sources: [summaries/fibertune-visual-residuals.md]
brief: Preserving visual structure along action-equivalent state manifolds
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2043
focusopia_cluster_tags:
  - focusopia/cluster/action-fiber-preservation-2043
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/action-fiber-preservation-2043
---

# Action-Fiber Preservation

## Concept
Action-fiber preservation is the idea that a robot policy should retain meaningful visual structure within regions of state space that produce similar actions. In VLA fine-tuning, this means not letting representations collapse to only what is immediately useful for action prediction. Instead, the model preserves residual visual information that remains consistent across action-equivalent states.

This concept is central to [[summaries/fibertune-visual-residuals]], where FiberTune is introduced as a training-time method for maintaining these residuals during vision-language-action fine-tuning.

## Why It Matters
Standard action-supervised fine-tuning can improve control performance while still damaging internal perception. If optimization only constrains action-changing directions, then visual features shared across nearby, action-equivalent states may become compressed or lost. That collapse can reduce robustness, limit generalization, and weaken transfer from simulation to physical robots.

Action-fiber preservation addresses this by treating those shared states as an important structure to keep intact. In effect, the policy should learn actions without discarding the visual detail that makes those states distinguishable.

## Relation to FiberTune
FiberTune operationalizes this concept by:

- estimating **action-predictive directions** with an online probe
- filtering those directions from intermediate visual-token representations
- aligning the remaining probe-filtered residuals to a **frozen visual teacher**
- regularizing the **effective rank** of the residual residual space

This creates a training objective that preserves visual residual structure while still optimizing policy actions. The result is better retention of teacher-like visual organization along action fibers.

## Key Properties
- **Local, not global**: preservation is focused on neighborhoods of states that share actions.
- **Residual-focused**: it protects what remains after removing action-predictive components.
- **Teacher-guided**: it uses a frozen visual teacher as a reference for stable structure.
- **Training-time only**: it improves representations without inference-time overhead.

## Observable Benefits
In the source document, preserving action fibers is associated with improved performance across simulation benchmarks and a physical SO-101 pick-place task. The reported gains suggest that maintaining residual visual structure can support both accuracy and generalization.

## Related Ideas
- [[concepts/representation-collapse]] — the failure mode this concept tries to avoid
- [[concepts/teacher-student-distillation]] — teacher alignment used to preserve structure
- [[concepts/vision-language-action-models]] — the model family where the issue arises
- [[concepts/robot-learning]] — the broader setting for embodied policy training
- [[concepts/generalization-in-robotics]] — why preserving state structure may improve transfer
- [[concepts/physical-general-intelligence]] — the long-horizon goal motivating robust embodied learning

## Summary
Action-fiber preservation is a representation-learning principle for embodied policies: keep the visual structure of action-equivalent states intact while still learning the right actions. It reframes VLA fine-tuning as a balance between control optimization and preservation of useful perceptual geometry.