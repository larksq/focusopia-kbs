---
doc_type: source
venue: ICRA 2026
paper_index: 222
---

# 0222. Future-Oriented Navigation: Dynamic Obstacle Avoidance with One-Shot Energy-Based Multimodal Motion Prediction

## Provenance

- arXiv: http://arxiv.org/abs/2505.00237v3
- PDF: https://arxiv.org/pdf/2505.00237v3
- Authors: Ze Zhang, Georg Hess, Junjie Hu, Emmanuel Dean, Lennart Svensson, Knut Åkesson
- Local PDF: not downloaded

## Linked summary

- [[summaries/0222 - Future-Oriented Navigation - Dynamic Obstacle Avoidance with One-Shot Energy-Based Multimodal Motion Prediction]]

## Concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/high-resolution|High Resolution]]
- [[concepts/motion-planning|Motion Planning]]

## Abstract

This paper proposes an integrated approach for the safe and efficient control of mobile robots in
dynamic and uncertain environments. The approach consists of two key steps: one-shot multimodal
motion prediction to anticipate motions of dynamic obstacles and model predictive control to
incorporate these predictions into the motion planning process. Motion prediction is driven by an
energy-based neural network that generates high-resolution, multi-step predictions in a single
operation. The prediction outcomes are further utilized to create geometric shapes formulated as
mathematical constraints. Instead of treating each dynamic obstacle individually, predicted
obstacles are grouped by proximity in an unsupervised way to improve performance and efficiency. The
overall collision-free navigation is handled by model predictive control with a specific design for
proactive dynamic obstacle avoidance. The proposed approach allows mobile robots to navigate
effectively in dynamic environments. Its performance is accessed across various scenarios that
represent typical warehouse settings. The results demonstrate that the proposed approach outperforms
other existing dynamic obstacle avoidance methods.

