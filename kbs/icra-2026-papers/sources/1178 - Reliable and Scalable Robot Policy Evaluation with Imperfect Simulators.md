---
doc_type: source
venue: ICRA 2026
paper_index: 1178
---

# 1178. Reliable and Scalable Robot Policy Evaluation with Imperfect Simulators

## Provenance

- arXiv: http://arxiv.org/abs/2510.04354v1
- PDF: https://arxiv.org/pdf/2510.04354v1
- Authors: Apurva Badithela, David Snyder, Lihan Zha, Joseph Mikhail, Matthew O'Kelly, Anushri Dixit, Anirudha Majumdar
- Local PDF: not downloaded

## Linked summary

- [[summaries/1178 - Reliable and Scalable Robot Policy Evaluation with Imperfect Simulators]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Rapid progress in imitation learning, foundation models, and large-scale datasets has led to robot
manipulation policies that generalize to a wide-range of tasks and environments. However, rigorous
evaluation of these policies remains a challenge. Typically in practice, robot policies are often
evaluated on a small number of hardware trials without any statistical assurances. We present
SureSim, a framework to augment large-scale simulation with relatively small-scale real-world
testing to provide reliable inferences on the real-world performance of a policy. Our key idea is to
formalize the problem of combining real and simulation evaluations as a prediction-powered inference
problem, in which a small number of paired real and simulation evaluations are used to rectify bias
in large-scale simulation. We then leverage non-asymptotic mean estimation algorithms to provide
confidence intervals on mean policy performance. Using physics-based simulation, we evaluate both
diffusion policy and multi-task fine-tuned \(π_0\) on a joint distribution of objects and initial
conditions, and find that our approach saves over \(20-25\%\) of hardware evaluation effort to
achieve similar bounds on policy performance.

