---
doc_type: short
full_text: sources/0728 - Platform-Agnostic Reinforcement Learning Framework for Safe Exploration of Cluttered Environments with Graph Attention.md
---

# 0728. Platform-Agnostic Reinforcement Learning Framework for Safe Exploration of Cluttered Environments with Graph Attention

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Platform-Agnostic Reinforcement Learning Framework for Safe Exploration of Cluttered Environments with Graph Attention
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.15358v1
- PDF: https://arxiv.org/pdf/2511.15358v1

## Abstract-backed summary

Autonomous exploration of obstacle-rich spaces requires strategies that ensure efficiency while
guaranteeing safety against collisions with obstacles. This paper investigates a novel
platform-agnostic reinforcement learning framework that integrates a graph neural network-based
policy for next-waypoint selection, with a safety filter ensuring safe mobility. Specifically, the
neural network is trained using reinforcement learning through the Proximal Policy Optimization
(PPO) algorithm to maximize exploration efficiency while minimizing safety filter interventions.
Henceforth, when the policy proposes an infeasible action, the safety filter overrides it with the
closest feasible alternative, ensuring consistent system behavior. In addition, this paper
introduces a reward function shaped by a potential field that accounts for both the agent's
proximity to unexplored regions and the expected information gain from reaching them. The proposed
framework combines the adaptability of reinforcement learning-based exploration policies with the
reliability provided by explicit safety mechanisms. This feature plays a key role in enabling the
deployment of learning-based policies on robotic platforms operating in real-world environments.
Extensive evaluations in both simulations and experiments performed in a lab environment demonstrate
that the approach achieves efficient and safe exploration in cluttered spaces.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/environments-requires|Environments Requires]]
- [[concepts/neural-network|Neural Network]]

## Source note

- [[sources/0728 - Platform-Agnostic Reinforcement Learning Framework for Safe Exploration of Cluttered Environments with Graph Attention]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Gabriele Calzolari, Vidya Sumathy, Christoforos Kanellakis, George Nikolakopoulos

