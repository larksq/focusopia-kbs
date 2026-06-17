---
doc_type: source
venue: ICRA 2026
paper_index: 918
---

# 0918. TOCALib: Optimal Control Library with Interpolation for Bimanual Manipulation and Obstacles Avoidance

## Provenance

- arXiv: http://arxiv.org/abs/2504.07708v1
- PDF: https://arxiv.org/pdf/2504.07708v1
- Authors: Yulia Danik, Dmitry Makarov, Aleksandra Arkhipova, Sergei Davidenko, Aleksandr Panov
- Local PDF: not downloaded

## Linked summary

- [[summaries/0918 - TOCALib - Optimal Control Library with Interpolation for Bimanual Manipulation and Obstacles Avoidance]]

## Concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]

## Abstract

The paper presents a new approach for constructing a library of optimal trajectories for two robotic
manipulators, Two-Arm Optimal Control and Avoidance Library (TOCALib). The optimisation takes into
account kinodynamic and other constraints within the FROST framework. The novelty of the method lies
in the consideration of collisions using the DCOL method, which allows obtaining symbolic
expressions for assessing the presence of collisions and using them in gradient-based optimization
control methods. The proposed approach allowed the implementation of complex bimanual manipulations.
In this paper we used Mobile Aloha as an example of TOCALib application. The approach can be
extended to other bimanual robots, as well as to gait control of bipedal robots. It can also be used
to construct training data for machine learning tasks for manipulation.

