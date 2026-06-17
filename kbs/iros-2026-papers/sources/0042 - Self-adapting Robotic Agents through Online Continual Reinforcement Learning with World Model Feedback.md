---
doc_type: source
venue: IROS 2026
paper_index: 42
---

# 0042. Self-adapting Robotic Agents through Online Continual Reinforcement Learning with World Model Feedback

## Provenance

- arXiv: http://arxiv.org/abs/2603.04029v1
- PDF: https://arxiv.org/pdf/2603.04029v1
- Authors: Fabian Domberg, Georg Schildbach
- Local PDF: not downloaded

## Linked summary

- [[summaries/0042 - Self-adapting Robotic Agents through Online Continual Reinforcement Learning with World Model Feedback]]

## Concepts

- [[concepts/adapting-robotic-agents|Adapting Robotic Agents]]
- [[concepts/adapting-robotic-agents-through|Adapting Robotic Agents Through]]
- [[concepts/agents-through-online|Agents Through Online]]
- [[concepts/agents-through-online-continual|Agents Through Online Continual]]

## Abstract

As learning-based robotic controllers are typically trained offline and deployed with fixed
parameters, their ability to cope with unforeseen changes during operation is limited. Biologically
inspired, this work presents a framework for online Continual Reinforcement Learning that enables
automated adaptation during deployment. Building on DreamerV3, a model-based Reinforcement Learning
algorithm, the proposed method leverages world model prediction residuals to detect
out-of-distribution events and automatically trigger finetuning. Adaptation progress is monitored
using both task-level performance signals and internal training metrics, allowing convergence to be
assessed without external supervision and domain knowledge. The approach is validated on a variety
of contemporary continuous control problems, including a quadruped robot in high-fidelity
simulation, and a real-world model vehicle. Relevant metrics and their interpretation are presented
and discussed, as well as resulting trade-offs described. The results sketch out how autonomous
robotic agents could once move beyond static training regimes toward adaptive systems capable of
self-reflection and -improvement during operation, just like their biological counterparts.

