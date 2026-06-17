---
doc_type: short
full_text: sources/real-time-autoregressive-policies.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2411
focusopia_cluster_tags:
  - focusopia/cluster/real-time-execution-with-autoregressive-policies-2411
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/real-time-execution-with-autoregressive-policies-2411
---

# Real-Time Execution with Autoregressive Policies

## Overview
This paper argues that [[concepts/autoregressive-policies|autoregressive policies]] can support [[concepts/real-time-execution|real-time execution]] in Vision-Language-Action systems, not just diffusion-based policies. The core idea is that latency can be made predictable by adjusting the tokenization horizon and using constrained decoding, enabling strict timing guarantees for action rollout.

## Main Contribution
The main contribution is a practical recipe for making autoregressive robot policies real-time capable:

- **Tokenization horizon adjustment** to control rollout granularity and speed
- **Constrained decoding** to enforce strict latency bounds
- **Multi-trajectory decoding** to use the available compute budget efficiently

Together, these methods let an autoregressive policy produce smooth action trajectories while remaining responsive to new observations.

## Key Findings
The authors report that, across both simulated and real-world environments:

- Autoregressive policies can achieve **real-time execution** when inference is made asynchronous and latency-bounded.
- The autoregressive approach **outperforms an equivalent flow-matching policy** in the reported settings.
- It also achieves **better task completion speed** than synchronous inference baselines.
- Autoregressive policies retain their known advantages, including **faster convergence** and **better generalization** for instruction following.

## Why It Matters
Most prior work on real-time execution in robot policies has focused on diffusion-style methods. This paper shifts attention to [[concepts/vision-language-action-models|VLA models]] with autoregressive decoding, showing that the slower rollout speed of autoregressive generation is not necessarily a blocker if the decoding process is carefully constrained.

This makes autoregressive policies a stronger candidate for [[concepts/robotics-deployment|robotics deployment]] where both reactivity and trajectory quality matter.

## Takeaways
- Real-time robot control is not exclusive to diffusion or flow-matching policies.
- Autoregressive generation can be adapted to hard latency budgets.
- Decoding strategy and tokenization design are as important as the base policy architecture.
- A well-engineered autoregressive policy can combine responsiveness, smoothness, and strong instruction following.

## Related Concepts
- [[concepts/latency-bounded-decoding]]
- [[concepts/asynchronous-policy-execution]]
- [[concepts/hardware-efficient-robot-inference]]
- [[concepts/temporal-block-action-generation]]
- [[concepts/test-time-compute-control]]
- [[concepts/reasoning-efficiency]]
- [[concepts/vision-language-models]]
- [[concepts/embodied-ai]]
- [[concepts/autonomy]]
- [[concepts/physical-orchestration]]
- [[concepts/streaming-deployment-harness]]
- [[concepts/world-action-models]]
- [[concepts/autoregressive-policies]]
- [[concepts/real-time-execution]]
- [[concepts/vision-language-action-models]]
- [[concepts/robotics-deployment]]
- [[concepts/constrained-decoding]]