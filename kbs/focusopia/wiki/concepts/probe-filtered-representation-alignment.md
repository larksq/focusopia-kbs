---
sources: [summaries/fibertune-visual-residuals.md]
brief: Aligning representations after removing action-predictive directions
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2076
focusopia_cluster_tags:
  - focusopia/cluster/probe-filtered-representation-alignment-2076
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/probe-filtered-representation-alignment-2076
---

# Probe-Filtered Representation Alignment

## Definition
Probe-filtered representation alignment is a training strategy that first estimates which feature directions are predictive of action, removes those directions from an intermediate representation, and then aligns the remaining residual features to a teacher representation.

In practice, this lets a model learn the action-relevant parts of a policy while preserving the structure of the visual features that are not directly needed to choose an action. The idea is central to [[summaries/fibertune-visual-residuals]] and is closely related to [[concepts/representation-collapse]], [[concepts/teacher-student-distillation]], and [[concepts/vision-language-action-models]].

## Why it exists
In action-supervised fine-tuning, a model can optimize for the correct action while gradually discarding other useful visual structure. This is especially problematic in settings where many nearby states lead to similar actions, such as local action fibers in robot manipulation.

Probe-filtered alignment addresses this by separating two roles in the representation:

- **Action-predictive directions**: features useful for choosing the correct action.
- **Residual visual structure**: features that preserve broader scene information and state distinctions.

By filtering out the first group before alignment, the method focuses the preservation objective on the second group.

## How it works in FiberTune
The FiberTune paper describes this concept as part of a training-time objective with three main steps:

1. **Estimate action directions with an online probe**  
   A probe is trained or updated during fine-tuning to identify feature directions correlated with action prediction.

2. **Filter out probe-predictive components**  
   The intermediate visual-token representation is projected so that action-predictive directions are removed.

3. **Align the residual to a frozen visual teacher**  
   The remaining representation is matched to a teacher network to preserve visual structure, while a rank regularizer encourages the residual space to remain informative.

This creates a compromise between task optimization and representation preservation.

## Key properties
- **Training-time only**: adds no inference-time overhead.
- **Action-aware**: does not try to preserve all features, only those not directly tied to action prediction.
- **Teacher-guided**: uses a frozen visual teacher as the structural target.
- **Collapse-resistant**: aims to prevent the shrinking of diverse visual features into a narrow action-only representation.

## What it preserves
The method is designed to preserve visual information that remains useful across action-equivalent states, such as:

- object layout
- scene geometry
- state distinctions not required for the immediate action choice
- broader perceptual structure supporting generalization

This is important in robotics, where robust policies benefit from retaining rich visual context rather than overfitting to demonstration-specific action cues.

## Why it matters
Probe-filtered representation alignment is useful when action supervision alone is too narrow. It can improve generalization by keeping the representation expressive even as the policy becomes better at choosing actions.

In the FiberTune results, this strategy is associated with stronger teacher alignment, higher effective rank, and improved task performance in simulation and on a physical robot.

## Related concepts
- [[concepts/representation-collapse]]
- [[concepts/teacher-student-distillation]]
- [[concepts/vision-language-action-models]]
- [[concepts/robot-learning]]
- [[concepts/generalization-in-robotics]]
- [[concepts/physical-general-intelligence]]

## Source link
- [[summaries/fibertune-visual-residuals]]
