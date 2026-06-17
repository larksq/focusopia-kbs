---
doc_type: short
full_text: sources/pre-imagined-milestone-recovery.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2197
focusopia_cluster_tags:
  - focusopia/cluster/pre-imagined-milestone-recovery-2197
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/pre-imagined-milestone-recovery-2197
---

# Pre-Imagined Milestone Recovery

## Overview
This document summarizes **Back to the Familiar Future**, a recovery framework for vision-language-action (VLA) policies that helps them recover after deviating from a nominal manipulation trajectory. The central idea is to use a bank of **pre-imagined future visual milestones** as a recovery interface, allowing the policy to steer an off-trajectory state back toward a familiar future state rather than replanning from scratch.

## Main Contribution
The paper proposes **Back to the Familiar Future (B2FF)**, a recovery method that:

1. Generates a **milestone bank** of future visual states before execution, conditioned on the clean initial observation.
2. Uses a **recoverability-aware selector** at failure time to choose the most suitable milestone from that bank.
3. Treats the selected milestone as a **fixed visual goal**, so the VLA policy can map the failed state back toward a familiar future.

This frames recovery as a problem of reaching a known future state instead of directly repairing the action sequence.

## Why It Matters
VLA policies can fail even when the task remains physically feasible. A key challenge is that once the policy deviates, it may enter unfamiliar states where direct replanning becomes unstable. B2FF addresses this by anchoring recovery in visual futures that were already imagined from the start, which improves robustness without fine-tuning the low-level action generator.

## Key Ideas
- **Foresight-driven VLA recovery**: future visual conditioning is used not just for planning, but for recovery.
- **Pre-imagined milestones**: the system creates candidate future states before execution begins.
- **Recoverability-aware selection**: the recovery module chooses a milestone that best supports successful return.
- **Fixed visual goal during recovery**: the chosen milestone becomes the target for reorientation.
- **No low-level retraining required**: the approach improves recovery without modifying the action generator.

## Evaluation Findings
On failure-injected **LIBERO** benchmarks, and under controlled recovery timing aligned with the injected failure, B2FF improves the average success rate of a baseline VLA from **56.3% to 74.0%**. This result suggests that pre-imagined milestones can meaningfully improve recovery performance in manipulation tasks.

## Concept Links
- [[concepts/vla-recovery]]
- [[concepts/future-visual-conditioning]]
- [[concepts/milestone-selection]]
- [[concepts/libero-benchmark]]
- [[concepts/manipulation-failure-recovery]]

## Summary
B2FF shows that a VLA policy can recover more reliably by selecting a familiar, pre-imagined future state and using it as a visual recovery target, rather than trying to replan from an unfamiliar failure state.

## Related Concepts
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/recovery-aware-evaluation]]
- [[concepts/embodied-ai]]
- [[concepts/world-action-models]]
- [[concepts/physical-orchestration]]
- [[concepts/runtime-safety-filters]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/motion-grounding]]
- [[concepts/object-centric-skill-anchoring]]
