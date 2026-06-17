---
sources: [summaries/world-action-pilot.md, summaries/flow-reversal-steering.md, summaries/embodisteer-joint-guidance.md]
brief: Deployment-time steering that shapes model outputs without retraining
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-2239
---

# Inference-Time Guidance

## Definition
Inference-time guidance is any method that modifies a model’s outputs during deployment rather than changing the model’s training process. The goal is to steer behavior toward a desired constraint, objective, or safety property while preserving the underlying learned policy.

This can happen by conditioning, post-processing, iterative correction, or latent-space steering. In robotics, inference-time guidance often improves control by shaping actions, trajectories, or plans after a policy has already been trained.

## Why It Matters
This pattern is useful when a model already performs the core task well, but its raw outputs need to be adapted to a new context. In robotics, this can mean enforcing physical constraints, avoiding collisions, fitting a new robot body without retraining the policy itself, or invoking the right behavior mode from a broad generalist policy.

Inference-time guidance is especially attractive when:

- retraining is expensive or impractical
- the deployment setting differs from the training setting
- safety or feasibility constraints must be enforced at runtime
- a model has a rich prior but needs better action selection

## How It Works
Commonly, inference-time guidance:

- starts from a learned model or policy
- injects additional guidance signals during generation or control
- shapes the final output toward a task-specific constraint
- avoids expensive retraining or fine-tuning

In robot control, this often appears as post-processing or iterative correction of sampled trajectories, actions, or plans. In some systems, the guidance acts directly in latent space, where the model’s generative structure can be steered toward more appropriate outputs.

## Example from EmbodiSteer
The document [[summaries/embodisteer-joint-guidance]] presents EmbodiSteer as a clear example of inference-time guidance for robotics.

EmbodiSteer:

- keeps visuomotor policy learning in Cartesian space
- lifts inference-time diffusion sampling into the target robot’s joint space
- applies forward kinematics and Jacobian-based updates
- adds whole-body collision-aware guidance after each denoising step

This allows an embodiment-agnostic policy to be steered into a safe, embodiment-aware execution without retraining.

## Example from Flow Reversal Steering
The document [[summaries/flow-reversal-steering]] extends the idea of inference-time guidance to **generalist robotic policies**. Instead of only correcting geometry or collision issues, [[summaries/flow-reversal-steering]] shows how deployment-time steering can help a flow-matching policy select a better action mode from its learned prior.

Flow Reversal Steering (FRS):

- starts from a suboptimal but still reasonable action
- reverses the flow policy to infer the latent noise behind that action
- steers the latent toward nearby generalist action modes
- produces better robot actions without changing the base policy

This is a particularly strong example of inference-time guidance because it uses the model’s own latent structure to recover and redirect plausible behavior rather than replacing it.

FRS also shows that inference-time guidance can be useful beyond direct control correction:

- it can turn coarse semantic guidance from humans or [[concepts/vision-language-models|VLMs]] into better actions
- it can be distilled into a small auxiliary policy via [[concepts/behavioral-cloning|behavioral cloning]]
- it can bootstrap [[concepts/reinforcement-learning|reinforcement learning]] with semantic knowledge when standard RL struggles

## Key Properties
Inference-time guidance is especially valuable when the system needs:

- [[concepts/zero-shot-transfer]] to new environments or hardware
- safety constraints such as [[concepts/whole-body-collision-avoidance]]
- preservation of learned behavior while adapting to deployment conditions
- efficient deployment across heterogeneous embodiments
- steering of a rich policy prior toward the right action mode

## Relationship to Related Ideas
Inference-time guidance sits between pure learned policy execution and full retraining. It is closely related to:

- [[concepts/embodiment-agnostic-policies]]
- [[concepts/cross-embodiment-deployment]]
- [[concepts/robot-imitation-learning]]
- [[concepts/physical-general-intelligence]]
- [[concepts/flow-matching]]
- [[concepts/latent-space-steering]]
- [[concepts/generalist-robot-policies]]

Compared with offline training methods, inference-time guidance trades model simplicity for runtime flexibility. Compared with hard-coded controllers, it preserves more of the learned policy’s expressive power.

## Summary
Inference-time guidance is a deployment-time steering strategy that improves robustness, constraint satisfaction, and action selection without changing the model’s learned parameters. In EmbodiSteer, it enables zero-shot cross-embodiment robot deployment by adapting sampled joint trajectories to the target robot’s physical structure and collision constraints. In [[summaries/flow-reversal-steering]], it is generalized to latent-space steering for generalist policies, showing that a policy can be guided toward better action modes at inference time and then optionally distilled or used to bootstrap reinforcement learning.

See also: [[summaries/world-action-pilot]]