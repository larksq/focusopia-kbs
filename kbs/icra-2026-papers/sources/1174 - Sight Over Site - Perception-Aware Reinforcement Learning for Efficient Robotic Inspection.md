---
doc_type: source
venue: ICRA 2026
paper_index: 1174
---

# 1174. Sight Over Site: Perception-Aware Reinforcement Learning for Efficient Robotic Inspection

## Provenance

- arXiv: http://arxiv.org/abs/2509.17877v1
- PDF: https://arxiv.org/pdf/2509.17877v1
- Authors: Richard Kuhlmann, Jakob Wolfram, Boyang Sun, Jiaxu Xing, Davide Scaramuzza, Marc Pollefeys, Cesar Cadena
- Local PDF: not downloaded

## Linked summary

- [[summaries/1174 - Sight Over Site - Perception-Aware Reinforcement Learning for Efficient Robotic Inspection]]

## Concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/robotic-applications|Robotic Applications]]

## Abstract

Autonomous inspection is a central problem in robotics, with applications ranging from industrial
monitoring to search-and-rescue. Traditionally, inspection has often been reduced to navigation
tasks, where the objective is to reach a predefined location while avoiding obstacles. However, this
formulation captures only part of the real inspection problem. In real-world environments, the
inspection targets may become visible well before their exact coordinates are reached, making
further movement both redundant and inefficient. What matters more for inspection is not simply
arriving at the target's position, but positioning the robot at a viewpoint from which the target
becomes observable. In this work, we revisit inspection from a perception-aware perspective. We
propose an end-to-end reinforcement learning framework that explicitly incorporates target
visibility as the primary objective, enabling the robot to find the shortest trajectory that
guarantees visual contact with the target without relying on a map. The learned policy leverages
both perceptual and proprioceptive sensing and is trained entirely in simulation, before being
deployed to a real-world robot. We further develop an algorithm to compute ground-truth shortest
inspection paths, which provides a reference for evaluation. Through extensive experiments, we show
that our method outperforms existing classical and learning-based navigation approaches, yielding
more efficient inspection trajectories in both simulated and real-world settings. The project is
avialable at https://sight-over-site.github.io/

