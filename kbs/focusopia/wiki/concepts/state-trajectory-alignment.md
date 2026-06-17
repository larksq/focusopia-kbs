---
sources: [summaries/reward-state-alignment.md]
brief: Alignment between training updates and the model’s actual generated states.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2247
focusopia_cluster_tags:
  - focusopia/cluster/verification-2247
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-2216
  - focusopia/cluster/verification-2247
---

# State-Trajectory Alignment

State-trajectory alignment is the idea that training updates should be computed on states that match the model’s **actual generative path**, rather than on artificial or off-trajectory states. In other words, the optimization process should stay close to the states the model really visits while producing an output.

## Why it matters

When a model is trained on states that do not reflect its true generation process, gradient updates can become less informative or even misleading. This is especially important in reinforcement learning setups for reasoning models, where the quality of the sampled states strongly affects what the model learns.

The goal of state-trajectory alignment is to reduce wasted learning signal and make policy optimization more faithful to the real behavior of the model.

## In the source document

The document [[summaries/reward-state-alignment]] identifies **state-trajectory misalignment** as one of two core problems in reinforcement learning for diffusion large language models (dLLMs). It describes the issue as updates being diverted toward artificial, out-of-trajectory states, which reduces the usefulness of gradients.

To address this, the paper introduces **Entropy-Guided Historical Re-enactment (EHR)**, a mechanism that replays authentic trajectories at high-uncertainty steps. This helps ensure that optimization is based on states that are both realistic and informative.

## Key characteristics

- Focuses on the match between training states and real generation states
- Helps keep policy updates on the model’s authentic trajectory
- Reduces learning from synthetic or less relevant states
- Improves the efficiency and relevance of reinforcement learning updates

## Related ideas

- [[concepts/reward-alignment]]
- [[concepts/process-reward-modeling]]
- [[concepts/reinforcement-learning-for-llms]]
- [[concepts/diffusion-llms]]
- [[summaries/reward-state-alignment]]

## Connection to agent verification

State-trajectory alignment is relevant to [[concepts/verification]] and [[concepts/ai-agents-autonomy]] because reliable agent behavior depends on training or evaluation signals that reflect the agent’s actual decision path. If the training states diverge from the true trajectory, verification becomes less meaningful and learned behavior can become brittle.
