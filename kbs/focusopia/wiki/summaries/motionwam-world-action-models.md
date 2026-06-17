---
doc_type: short
full_text: sources/motionwam-world-action-models.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2192
focusopia_cluster_tags:
  - focusopia/cluster/motionwam-towards-foundation-world-action-models-for-real-time-humanoid-loco-man-2192
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/motionwam-towards-foundation-world-action-models-for-real-time-humanoid-loco-man-2192
---

# MotionWAM: Towards Foundation World Action Models for Real-Time Humanoid Loco-Manipulation

## Summary
MotionWAM proposes a real-time [[concepts/world-action-models|world action model]] for humanoid control that extends video-pretrained dynamics priors from tabletop manipulation to whole-body loco-manipulation. The key idea is to condition policy decisions on intermediate denoising features from a video world model, enabling fast action generation from a single egocentric camera while avoiding the latency of iterative video-action denoising.

## Main contribution
The paper replaces the common upper-body / lower-body split used in hierarchical humanoid control with a **unified motion latent**. Instead of treating walking and manipulation as separate action spaces, MotionWAM predicts **whole-body motion tokens** that jointly encode:

- locomotion
- torso motion
- height regulation
- foot interaction
- hand manipulation

This unified design is intended to keep the body’s motion consistent across tasks and to enable behaviors that decoupled policies struggle to produce.

## Why this matters
Traditional [[concepts/humanoid-control]] pipelines often use a high-level manipulation policy plus a low-level locomotion controller. The paper argues that this creates a mismatch between upper-body and lower-body action spaces, with the legs reduced to balance maintenance rather than task-relevant interaction. MotionWAM addresses this by learning a single action space for the whole body, which is better suited for coordinated humanoid behaviors.

## Method overview
MotionWAM uses a **three-stage learning framework**:

1. Adapt a video world model to egocentric visual dynamics.
2. Further adapt it to the target humanoid embodiment.
3. Train the policy to output whole-body motion tokens in real time.

A notable design choice is that the policy is conditioned on **intermediate denoising features** from the world model, rather than waiting for full denoising completion. This is the mechanism that makes real-time inference feasible.

## Reported results
On nine real-world Unitree G1 tasks, the system:

- runs in real time
- outperforms [[concepts/vision-language-action-models|Vision-Language-Action]] baselines fine-tuned on the same demonstrations by more than 30% in overall success rate
- enables task-driven foot interaction that decoupled upper-lower policies cannot achieve

## Key ideas
- [[concepts/video-world-models]] can serve as a strong prior for control beyond tabletop manipulation.
- Conditioning on intermediate denoising features can reduce latency enough for real-time humanoid operation.
- Whole-body humanoid behavior is better modeled as a single coordinated motion space than as separate upper-body and lower-body subsystems.
- Egocentric perception can support autonomous loco-manipulation when paired with a sufficiently expressive motion latent.

## Implications
The paper suggests a path toward foundation-level [[concepts/robot-control]] systems that combine locomotion and manipulation in one model. If the approach generalizes, it could narrow the gap between video-pretrained simulation-style policies and practical human-like whole-body robot control.

## Related themes
- [[concepts/humanoid-loco-manipulation]]
- [[concepts/whole-body-control]]
- [[concepts/real-time-robot-policy-learning]]
- [[concepts/egocentric-robot-learning]]
- [[concepts/robot-vla-simulations-and-physical-general-intelligence]]

## Related Concepts
- [[concepts/world-action-models]]
- [[concepts/staged-vlm-to-vla-bridging]]
- [[concepts/video-foundation-models]]
- [[concepts/physical-orchestration]]
- [[concepts/egocentric-vision]]
- [[concepts/hardware-efficient-robot-inference]]
- [[concepts/motion-grounding]]
- [[concepts/humanoid-robot-benchmarking]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/embodied-ai]]
