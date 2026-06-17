---
doc_type: short
full_text: sources/mu0-trace-world-model.md
---

# Mu0 Trace World Model

## Overview
$μ_0$ is a scalable 3D world model for robot learning that predicts **interaction traces** instead of dense pixels or embodiment-specific actions. Its core idea is that physically meaningful motion can be represented as smooth 3D trajectories for salient interaction points—such as objects, tools, hands, and contact regions—making the model more compact, transferable, and easier to scale across embodiments.

## Main Contribution
The paper proposes a **3D trace-based representation** for world modeling and a training pipeline called **TraceExtract** that automatically derives supervision from diverse videos. This allows pretraining without action labels, while still producing representations that can support downstream robot policies.

## Key Ideas
- **Trace-based world modeling**: predicts future 3D motion traces rather than reconstructing full visual scenes.
- **Embodiment-agnostic interface**: traces provide a shared motion abstraction that does not depend on a robot’s specific action space.
- **TraceExtract supervision**: automatically builds training targets from video by selecting keypoints, aligning traces globally, and attaching hierarchical language captions.
- **Modular trace expert**: combines a pretrained vision-language backbone with a trace-specific module that represents each query using **B-spline control points**.
- **Frozen reusable model**: $μ_0$ can be reused with separate action experts for different robot embodiments.

## Findings
- $μ_0$ outperforms baselines on both **2D and 3D trace prediction**.
- It compares favorably against both dedicated trace prediction models and tokenized VLM approaches.
- Even though it is pretrained **without action supervision**, trace-conditioned policies built on top of $μ_0$ can perform competitively with action-pretrained VLA models such as [[concepts/pi_0|π_0]].

## Why It Matters
This work argues that **3D interaction traces** may be a better scaling target for cross-embodiment manipulation than pixel prediction or action-labeled imitation alone. The result is a more transferable foundation for robot learning and a promising path toward [[concepts/robot-vla|Robot VLA]] systems and [[concepts/physical-general-intelligence|physical general intelligence]].

## Related Concepts
- [[concepts/3d-interaction-traces]]
- [[concepts/trace-extracted-supervision]]
- [[concepts/explicit-world-models]]
- [[concepts/embodied-trace-reasoning]]
- [[concepts/unstructured-behavior-autolabeling]]
- [[concepts/cross-embodiment-retargeting]]
- [[concepts/world-action-models]]
- [[concepts/physical-ai]]
- [[concepts/embodied-ai]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/omnimodal-world-models]]
- [[concepts/motion-grounding]]
- [[concepts/world-models]] — predictive models of environment dynamics
- [[concepts/robot-vla]] — vision-language-action policies for robotics
- [[concepts/embodiment-agnostic-representation]] — representations that transfer across robot bodies
- [[concepts/traces-in-robot-learning]] — motion traces as supervision or planning signals
- [[concepts/action-free-pretraining]] — learning useful robot priors without action labels
- [[concepts/physical-general-intelligence]] — scalable learning for manipulation and physical reasoning