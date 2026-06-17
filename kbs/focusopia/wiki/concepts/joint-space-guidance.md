---
sources: [summaries/embodisteer-joint-guidance.md]
brief: Inference-time motion adjustment in joint space to enforce robot constraints.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2318
focusopia_cluster_tags:
  - focusopia/cluster/joint-space-guidance-2318
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/joint-space-guidance-2318
---

# Joint-Space Guidance

## Definition
Joint-space guidance is an inference-time control strategy that adjusts a robot policy in the robot's joint configuration space rather than only in Cartesian end-effector space. Its goal is to preserve the task behavior learned by an embodiment-agnostic policy while steering motions to satisfy robot-specific constraints such as collision avoidance and kinematic feasibility.

## Why It Matters
Many robot policies are trained around abstract end-effector actions so they can transfer across different bodies. That abstraction improves reuse, but it can also make the policy blind to the target robot's physical structure. Joint-space guidance closes that gap by adding embodiment-aware corrections during execution, without requiring retraining.

This idea is central to [[summaries/embodisteer-joint-guidance]], where the EmbodiSteer framework uses joint-space updates to enable [[concepts/cross-embodiment-deployment]] and safer [[concepts/zero-shot-transfer]] for robot visuomotor policies.

## Core Mechanism
In the EmbodiSteer approach, the policy remains Cartesian during learning, but the diffusion sampling process is lifted into joint space at inference time. The guidance loop uses:

- forward kinematics to connect joint configurations to end-effector behavior
- Jacobian-based updates to refine joint motions
- collision-aware penalties or constraints to avoid whole-body interference

After each denoising step, the joint trajectory is adjusted so the robot stays close to the learned action while respecting its physical embodiment.

## Key Properties
- **Training-free**: the base policy does not need retraining for a new robot
- **Embodiment-aware**: corrections depend on the target robot's body and constraints
- **Task-preserving**: guidance aims to retain the learned end-effector intent
- **Safety-oriented**: particularly useful for [[concepts/whole-body-collision-avoidance]] in constrained environments

## Relationship to Other Ideas
Joint-space guidance sits between abstract policy learning and physical execution. It is closely related to:

- [[concepts/embodiment-agnostic-policies]] — the policy is trained without committing to a specific body
- [[concepts/inference-time-guidance]] — corrections happen during sampling/execution rather than training
- [[concepts/physical-general-intelligence]] — robust transfer to many bodies is a step toward broader robot competence
- [[concepts/robot-imitation-learning]] — especially large-scale learning from heterogeneous robots or body-free data

## Example from EmbodiSteer
In the source document, joint-space guidance reduced collisions and improved task success across both simulated and physical robots. This shows that adding body-aware steering at inference time can materially improve deployment robustness, especially when Cartesian-only execution would fail in tight or cluttered spaces.

## Summary
Joint-space guidance is a practical method for making transferable robot policies safer and more reliable on real hardware. By steering motion in joint space at inference time, it lets a policy remain general during training while becoming embodiment-aware during deployment.