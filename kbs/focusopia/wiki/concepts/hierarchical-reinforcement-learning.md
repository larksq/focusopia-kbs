---
sources: [summaries/curriculum-superbike-racing-rl.md, summaries/end-using-reinforcement-learning.md]
brief: A control strategy that decomposes tasks into layered policies with different roles
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Hierarchical Reinforcement Learning

[[summaries/end-using-reinforcement-learning]]

## Overview
Hierarchical Reinforcement Learning (HRL) is a reinforcement learning approach that breaks a complex task into multiple layers of policies or decision-makers. Instead of learning one monolithic policy that maps observations directly to actions, HRL introduces higher-level policies that choose subgoals and lower-level policies that execute those subgoals.

This structure is especially useful when a task has multiple timescales, long horizons, or a natural decomposition into planning and control. It can improve sample efficiency, stabilize training, and make policies easier to interpret.

## Core idea
In HRL, different layers operate at different abstraction levels:

- **High-level policy**: chooses subgoals, skills, or intermediate plans
- **Low-level policy**: converts those subgoals into concrete actions
- **Temporal abstraction**: higher layers act less frequently than lower layers
- **Subtask decomposition**: each layer handles a narrower problem than the full task

This lets the system separate strategic decision-making from immediate motor control.

## Why it matters
HRL is useful when direct end-to-end control is too hard to learn or too brittle to deploy. It can help with:

- **Long-horizon planning**
- **Sample efficiency**
- **Modularity and reuse of skills**
- **Robustness in partially observed environments**
- **Interpretability of learned behavior**

## Example from [[summaries/end-using-reinforcement-learning]]
The AUV navigation paper uses HRL to split underwater motion planning and execution into two Markov Decision Processes:

- A **high-level policy** runs at **2 Hz** and processes camera frames, sonar, and proprioceptive data to produce spatial subgoals.
- A **low-level policy** runs at **10 Hz** and turns those subgoals into thruster commands.

This setup shows a practical use of HRL for robot navigation, where the agent must combine perception, planning, and actuation under noisy sensing conditions.

## Key training patterns
HRL systems often combine different learning methods at different layers. In the source document:

- The high-level policy is trained with **Reinforcement Learning from Prior Demonstrations (RLPD)**
- The low-level policy uses **Soft Actor-Critic (SAC)** with **Hindsight Experience Replay (HER)**

This illustrates a common HRL pattern: using one algorithm for higher-level decision structure and another for fine-grained control.

## Strengths
- Handles complex tasks by reducing them into manageable pieces
- Supports different time scales for planning and execution
- Can improve learning efficiency in robotics
- Often more robust than a single flat policy

## Limitations
- Requires careful design of the hierarchy and interfaces between levels
- Poorly chosen subgoals can hurt performance
- Generalization can still fail in new environments or unseen configurations
- Training multiple layers can add implementation complexity

## Related concepts
- [[concepts/reinforcement-learning]]
- [[concepts/robot-navigation]]
- [[concepts/sim2real]]
- [[concepts/sample-efficient-learning]]
- [[concepts/end-to-end-control]]

## In practice
HRL is a good fit for robotics, autonomous navigation, and other domains where a task can be naturally divided into planning and execution. It is especially valuable when policies must act over long horizons while still producing reliable low-level control signals.

The AUV example shows that HRL can work well in simulation and achieve performance close to a classical planner, while still benefiting from learned adaptability and noise robustness.

See also: [[summaries/curriculum-superbike-racing-rl]]