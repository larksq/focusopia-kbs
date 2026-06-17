---
doc_type: short
full_text: sources/end-using-reinforcement-learning.md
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

# Towards End to End Motion Planning and Execution for Autonomous Underwater Vehicles Using Reinforcement Learning

## Overview
This paper investigates whether an Autonomous Underwater Vehicle (AUV) can replace a traditional perception–planning–control stack with an end-to-end [[concepts/reinforcement-learning]] approach. The authors propose a hierarchical reinforcement learning (HRL) system that takes raw sensor inputs and outputs motion actions, aiming to reduce manual engineering while preserving robust navigation performance.

## Core Idea
Instead of using separate modules for mapping, path planning, and control, the method learns two coordinated policies:

- A **high-level policy** that interprets sensory input and proposes spatial subgoals.
- A **low-level policy** that converts those subgoals into thruster commands.

This decomposition turns the navigation problem into two linked Markov Decision Processes, making the overall task more sample-efficient and easier to train than a single monolithic policy.

## Model and Training
The system uses multiple sensor modalities:

- **84 × 84 monocular camera frames**
- **100 × 100 forward-looking imaging sonar**
- **Proprioceptive data**

The policies operate at different rates:

- **High-level policy:** 2 Hz
- **Low-level policy:** 10 Hz

Training methods are split by level:

- The high-level policy is trained with **Reinforcement Learning from Prior Demonstrations (RLPD)** inside a modified **SERL** framework.
- The low-level policy uses **Soft Actor-Critic (SAC)** combined with **Hindsight Experience Replay (HER)**.

## Evaluation Setting
The approach is tested in the **HoloOcean** high-fidelity underwater simulator. The main evaluation focuses on obstacle avoidance, path quality, and robustness under degraded sensing conditions.

## Findings
Key results reported in the abstract include:

- The learned policy can successfully avoid obstacles.
- Trajectory lengths are close to an **RRT\*** planning baseline, within about **4% to 6%**.
- The policy is robust to simulated **sensor noise** and **reduced visibility**.
- The system performs well in familiar environments but shows weaker generalization in **unvisited areas** with **novel obstacle shapes**.

## Significance
The paper supports the idea that sample-efficient, end-to-end deep reinforcement learning can be practical for underwater navigation, especially when paired with hierarchical structure and simulator-based training. It is a useful example of applying [[concepts/hierarchical-reinforcement-learning]], [[concepts/sim2real]], and [[concepts/robot-navigation]] to a physically grounded autonomy problem.

## Takeaways
- End-to-end control can reduce reliance on hand-engineered underwater navigation pipelines.
- Hierarchical decomposition helps bridge raw sensing and motor control.
- Demonstrated robustness is promising, but open-world generalization remains a challenge.
- The work is relevant to broader questions about scalable autonomy in challenging physical environments.


## Related Concepts
- [[concepts/sample-efficient-robot-reinforcement-learning]]
- [[concepts/agent-native-rl]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/distribution-shift-robustness]]
- [[concepts/embodied-ai]]
- [[concepts/motion-grounding]]
- [[concepts/interactive-spatial-reasoning]]
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/robotic-inspection]]
- [[concepts/hardware-efficient-robot-inference]]
