---
doc_type: short
full_text: sources/probeact-failure-recovery.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1970
focusopia_cluster_tags:
  - focusopia/cluster/probeact-failure-recovery-1970
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/probeact-failure-recovery-1970
---

# ProbeAct Failure Recovery

## Overview

**ProbeAct** is a training-free runtime intervention for [[concepts/vision-language-action-models|vision-language-action (VLA) models]] that detects and recovers from grasping and placement failures without changing model weights or collecting additional demonstrations. The paper argues that while VLA policies can perform well in-distribution, they often break under perturbations such as lighting changes, camera viewpoint shifts, and small initial-state variations.

## Core idea

ProbeAct acts as a **plug-and-play safety net** around a pretrained VLA policy. It combines three runtime components:

1. **Hidden-state probing** to infer task-relevant object positions from intermediate VLA features.
2. **Failure-state detection** based on object-agnostic kinematic signals and gripper internal state.
3. **Hierarchical Control Barrier Function (CBF) filtering** to softly constrain actions near repeated-failure regions while preserving baseline behavior.

## Main contributions

### 1) Multi-target hidden-state probe

ProbeAct uses a lightweight probe over intermediate VLA features to predict the 3D positions of relevant objects. For scenes with multiple objects, it applies [[concepts/object-tracking|Hungarian-matched identity tracking]] so the probe can maintain object identity across the scene.

This gives the system a task-aware estimate of the physical scene state, even when the underlying policy is brittle or partially misled by environmental changes.

### 2) Object-agnostic failure detection

The framework identifies grasp, transport, and placement failures using only:

- gripper-internal signals
- end-effector kinematics

This makes the method broadly applicable across manipulation tasks because it does not rely on task-specific object classifiers or extra supervision.

### 3) Hierarchical CBF recovery

When the system detects repeated failure, it encodes those locations as soft safe-set constraints through a hierarchical [[concepts/control-barrier-functions|Control Barrier Function]] filter. The filter minimally adjusts the VLA action rather than replacing it, which helps preserve the original policy’s behavior while steering execution away from unsafe or failure-prone states.

## Findings

On the [[concepts/libero-plus-benchmark|LIBERO-plus benchmark]], ProbeAct improved the success rate of OpenVLA-OFT from **69.6% to 74.1%**. The paper presents this as evidence that the method can improve robustness as a universal intervention layer for both base and fine-tuned VLA policies.

## Why it matters

ProbeAct is notable because it provides a **training-free recovery mechanism** for robotic manipulation. Instead of retraining policies or relying on added demonstrations, it intervenes online at inference time. That makes it attractive for deployment settings where the cost of retraining is high or where failures arise from long-tail perturbations.

The work connects to broader questions in [[concepts/robot-learning-robustness|robot learning robustness]], [[concepts/runtime-intervention|runtime intervention]], and [[concepts/physical-general-intelligence|physical general intelligence]] by showing how a pretrained policy can be augmented with lightweight state estimation and safety constraints.

## Key takeaway

ProbeAct demonstrates that a pretrained VLA policy can be made more robust through a **runtime-only recovery loop** that combines hidden-state probing, failure detection, and CBF-based action correction.

## Related concepts

- [[concepts/vision-language-action-models]]
- [[concepts/control-barrier-functions]]
- [[concepts/object-tracking]]
- [[concepts/runtime-intervention]]
- [[concepts/robot-learning-robustness]]
- [[concepts/physical-general-intelligence]]

## Related Concepts
- [[concepts/runtime-safety-filters]]
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/physical-orchestration]]
- [[concepts/recovery-aware-evaluation]]
- [[concepts/embodied-ai]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/hardware-efficient-robot-inference]]
- [[concepts/portable-robot-inference-runtimes]]
- [[concepts/whole-body-control]]
