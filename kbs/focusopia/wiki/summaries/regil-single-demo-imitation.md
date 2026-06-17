---
doc_type: short
full_text: sources/regil-single-demo-imitation.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2200
focusopia_cluster_tags:
  - focusopia/cluster/regil-retrieval-guided-imitation-learning-from-a-single-demonstration-2200
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/regil-retrieval-guided-imitation-learning-from-a-single-demonstration-2200
---

# ReGIL: Retrieval-Guided Imitation Learning from a Single Demonstration

## Overview
ReGIL is a robot manipulation learning framework designed for the extremely data-scarce setting where only a single demonstration is available. Instead of treating the demonstration as a fixed target to imitate once, ReGIL treats it as [[concepts/external-memory]] that can be queried repeatedly during training to guide exploration, regularize learning, and shape rewards.

## Main Idea
The core contribution is a retrieval-guided approach to [[concepts/robot-imitation-learning]]:
- A single demonstration is stored as a reusable memory buffer.
- The current trajectory is repeatedly compared against retrieved segments from that memory.
- Local temporal alignment between the agent’s behavior and the demonstration provides step-wise feedback.
- That feedback is used to improve policy learning more informatively than sparse success/failure rewards.

This turns one example from static supervision into an active training resource.

## Key Contributions
- **Single-demonstration learning**: addresses manipulation learning when collecting more data is costly.
- **Retrieval-guided training loop**: repeatedly consults the demo during policy optimization.
- **Reward construction from alignment**: produces dense, informative rewards based on local temporal similarity.
- **Exploration guidance and regularization**: the same memory supports exploration, buffer generation, and reward shaping.
- **Practical real-robot validation**: shows the method transfers beyond simulation.

## Findings
ReGIL is evaluated on the [[concepts/LIBERO]] and [[concepts/Meta-World]] benchmarks under the single-demonstration setting. It is reported to:
- outperform prior baselines in **success rate**,
- improve **training efficiency**,
- and achieve strong real-robot results with limited online training.

In real-robot experiments, using one demonstration and less than one hour of online training, ReGIL reaches over 75% success across three manipulation tasks, even with randomness in initial robot pose and target position.

## Why It Matters
The paper suggests that a single demonstration can do more than provide a one-time label for imitation. When treated as a retrievable memory, it can support more robust and sample-efficient learning, especially in [[concepts/robot-manipulation]] and other settings where online data collection is expensive.

## Related Themes
- [[concepts/single-demonstration-learning]]
- [[concepts/retrieval-guided-learning]]
- [[concepts/reward-shaping]]
- [[concepts/temporal-alignment]]
- [[concepts/sample-efficient-robot-learning]]
- [[concepts/real-robot-transfer]]

## Source
- Title: ReGIL: Retrieval-Guided Imitation Learning from a Single Demonstration
- Authors: Yuying Zhang, Francesco Verdoja, Wenyan Yang, Ville Kyrki
- Venue: arXiv (2606.09381)
- URL: https://arxiv.org/abs/2606.09381

## Related Concepts
- [[concepts/embodied-ai]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/physical-orchestration]]
- [[concepts/diversified-experience-training]]
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/vision-language-reward-models]]
- [[concepts/temporal-block-action-generation]]
