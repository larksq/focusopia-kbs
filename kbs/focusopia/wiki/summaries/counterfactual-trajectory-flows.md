---
doc_type: short
full_text: sources/counterfactual-trajectory-flows.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2171
focusopia_cluster_tags:
  - focusopia/cluster/counterfactual-transport-flows-for-offline-conservative-trajectory-refinement-2171
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/counterfactual-transport-flows-for-offline-conservative-trajectory-refinement-2171
---

# Counterfactual Transport Flows for Offline Conservative Trajectory Refinement

## Overview
This paper proposes **counterfactual transport flows**, a source-conditioned framework for improving trajectories in **offline reinforcement learning** without overstepping the support of logged data. The core idea is to refine a low-feedback candidate trajectory by learning how to transport it toward better nearby trajectories found in latent trajectory space.

## Main idea
Rather than directly optimizing a policy from scratch, the method:

1. Starts with a candidate trajectory that has low task feedback.
2. Retrieves nearby trajectories from offline data that have higher feedback.
3. Forms local preference pairs from these neighbors as weak supervision.
4. Learns conservative, instance-specific refinement directions.
5. Applies a tunable refinement strength at inference time to control how far the original trajectory is moved.

This creates a trade-off between preserving the original behavior and applying stronger improvement, making the approach interpretable and cautious.

## Key contributions
- Introduces **counterfactual transport flows** for offline trajectory refinement.
- Uses **latent trajectory similarity** to find nearby higher-feedback examples.
- Converts offline data into **local preference supervision**.
- Learns **instance-specific refinement directions** rather than a single global update rule.
- Adds a **refinement strength parameter** so the amount of improvement can be controlled at inference time.

## Findings
Experiments on **D4RL benchmarks**, including **AntMaze** and **MuJoCo** tasks, show that the method can improve behavior using historical returns as world feedback. The reported refinement paths are also interpretable at the trajectory level, which helps explain how and why trajectories are changed.

## Why it matters
The work sits at the intersection of [[concepts/offline-reinforcement-learning]], [[concepts/conservative-offline-rl]], and [[concepts/trajectory-refinement]]. It is especially relevant for settings where:

- only logged data is available,
- unsafe extrapolation must be avoided,
- improvement should remain close to observed behavior,
- and trajectory-level explanations are valuable.

## Related concepts
- [[concepts/offline-reinforcement-learning]]
- [[concepts/conservative-offline-rl]]
- [[concepts/trajectory-refinement]]
- [[concepts/d4rl-benchmarks]]
- [[concepts/latent-trajectory-space]]
- [[concepts/preference-learning]]

## Source
- arXiv: 2606.09115
- Title: Counterfactual Transport Flows for Offline Conservative Trajectory Refinement
- Authors: Lena Krieger, Xuan Zhao, Zhuo Cao, Qin Wang, Hanno Scharr, Ira Assent

## Related Concepts
- [[concepts/conservative-trajectory-refinement]]
- [[concepts/trajectory-level-preference-supervision]]
- [[concepts/retrieval-guided-learning]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/verifiable-agent-trajectories]]
- [[concepts/counterfactual-reasoning]]
- [[concepts/sample-efficient-robot-reinforcement-learning]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/agent-native-rl]]
