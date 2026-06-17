---
sources: [summaries/torl-vla-tactile-rl.md]
brief: A critic design that avoids rewarding actions after human intervention.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2064
focusopia_cluster_tags:
  - focusopia/cluster/intervention-censored-credit-assignment-2064
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/intervention-censored-credit-assignment-2064
---

# Intervention-Censored Credit Assignment

## Definition
Intervention-censored credit assignment is a learning strategy that prevents a policy from receiving credit for outcomes that were actually caused or repaired by human intervention rather than by the policy’s own actions. It is useful in interactive control settings where exploratory behavior and human corrections are mixed together during training.

## Why it matters
In standard reinforcement learning, a successful outcome after a human takes over can be mistakenly attributed to the agent’s earlier actions. That creates noisy or misleading value estimates and can encourage unsafe or ineffective behavior. Intervention-censored credit assignment addresses this by censoring the credit signal around intervention points, so the critic does not treat post-intervention success as evidence that the preceding policy-generated actions were responsible.

## How it appears in TORL-VLA
In [[summaries/torl-vla-tactile-rl]], the authors introduce an **intervention-censored critic** as part of a tactile-guided online reinforcement learning framework for contact-rich manipulation. The setting combines:

- policy-generated exploratory actions,
- human intervention during difficult physical interaction,
- and success outcomes that may occur only after correction.

The critic is designed to avoid assigning success credit to the pre-intervention policy actions when a human intervention materially changed the trajectory. This is especially important for long-horizon manipulation tasks where contact dynamics are fragile and the agent may need correction mid-execution.

## Core idea
The concept can be summarized as:

1. detect or mark intervention boundaries,
2. exclude censored segments from credit assignment,
3. attribute value only to actions that genuinely contributed to success.

This yields a more reliable learning signal for online refinement.

## Benefits
- Reduces false credit for bad or irrelevant actions
- Improves critic accuracy in mixed human-agent data
- Stabilizes online RL when intervention is common
- Better supports safe learning in contact-rich robotics

## Related concepts
- [[concepts/online-reinforcement-learning]]
- [[concepts/credit-assignment]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/robotic-manipulation]]
- [[concepts/tactile-sensing]]
- [[concepts/vision-language-action-models]]

## Source context
This concept is introduced in the context of **TORL-VLA: Tactile Guided Online Reinforcement Learning for Contact-Rich Manipulation**, where it helps the system learn from real-robot interaction without overvaluing actions that only appear successful because of human correction.