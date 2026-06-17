---
doc_type: short
full_text: sources/reward-state-alignment.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2249
focusopia_cluster_tags:
  - focusopia/cluster/verifiable-rewards-2249
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/verifiable-rewards-2249
---

# Reward-State Alignment

## Summary

This document presents **Process Aligned Policy Optimization (PAPO)**, a reinforcement learning framework for improving reasoning in **diffusion large language models (dLLMs)**. The core argument is that standard RL training for dLLMs suffers from two forms of misalignment: [[concepts/reward-alignment|process-reward misalignment]] and [[concepts/state-trajectory-alignment|state-trajectory misalignment]]. PAPO is designed to correct both by making updates track the model's authentic generation trajectory more closely.

## Main contribution

PAPO introduces two mechanisms:

- **Step-Aware Process Rewards (SPR)**: converts sparse terminal rewards into dense, step-level credit assignment so that intermediate actions receive more informative supervision.
- **Entropy-Guided Historical Re-enactment (EHR)**: replays real historical trajectories at uncertain steps, reducing wasted gradient updates on artificial or less informative out-of-trajectory states.

Together, these methods aim to align the reward signal and the optimization states with the model's true generative process, improving training efficiency and reasoning quality.

## Key ideas

- RL can strengthen reasoning in dLLMs, but naive reward assignment is too coarse.
- Assigning the same terminal reward to all intermediate steps weakens credit assignment.
- Training on synthetic or off-trajectory states can divert optimization away from useful learning signals.
- Better alignment between trajectory, reward, and update states leads to stronger reasoning performance.

## Findings

The paper reports strong results across four benchmarks:

- **GSM8K**: up to **+4.5%**
- **MATH500**: up to **+4.8%**
- **Countdown**: up to **+42.2%**
- **Sudoku**: up to **+16.1%**

These gains suggest that trajectory-aware RL updates can substantially improve reasoning performance, especially on tasks that benefit from structured stepwise inference.

## Why this matters

This work is relevant to [[concepts/ai-agents-autonomy|AI agents and autonomy]] because it focuses on making optimization better reflect actual model behavior, which is also a core issue in [[concepts/verification|verification]] and reliable agent training. The paper provides a concrete example of how training objectives can be better aligned with the states a model truly visits during generation.

## Related concepts

- [[concepts/reward-alignment]]
- [[concepts/trajectory-alignment]]
- [[concepts/process-reward-modeling]]
- [[concepts/reinforcement-learning-for-llms]]
- [[concepts/diffusion-llms]]

## Related Concepts
- [[concepts/state-trajectory-alignment]]
- [[concepts/agent-native-rl]]
- [[concepts/verifiable-agent-trajectories]]
- [[concepts/turn-level-credit-assignment]]
- [[concepts/environment-grounded-rewards]]
- [[concepts/verifiable-rewards]]
- [[concepts/optimality-conditioned-policy-learning]]
- [[concepts/trajectory-level-preference-supervision]]
