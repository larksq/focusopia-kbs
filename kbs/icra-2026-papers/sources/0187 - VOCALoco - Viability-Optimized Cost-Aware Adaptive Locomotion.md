---
doc_type: source
venue: ICRA 2026
paper_index: 187
---

# 0187. VOCALoco: Viability-Optimized Cost-Aware Adaptive Locomotion

## Provenance

- arXiv: http://arxiv.org/abs/2510.23997v1
- PDF: https://arxiv.org/pdf/2510.23997v1
- Authors: Stanley Wu, Mohamad H. Danesh, Simon Li, Hanna Yurchyk, Amin Abyaneh, Anas El Houssaini, David Meger, Hsiu-Chin Lin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0187 - VOCALoco - Viability-Optimized Cost-Aware Adaptive Locomotion]]

## Concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/pre-trained|Pre Trained]]

## Abstract

Recent advancements in legged robot locomotion have facilitated traversal over increasingly complex
terrains. Despite this progress, many existing approaches rely on end-to-end deep reinforcement
learning (DRL), which poses limitations in terms of safety and interpretability, especially when
generalizing to novel terrains. To overcome these challenges, we introduce VOCALoco, a modular
skill-selection framework that dynamically adapts locomotion strategies based on perceptual input.
Given a set of pre-trained locomotion policies, VOCALoco evaluates their viability and
energy-consumption by predicting both the safety of execution and the anticipated cost of transport
over a fixed planning horizon. This joint assessment enables the selection of policies that are both
safe and energy-efficient, given the observed local terrain. We evaluate our approach on staircase
locomotion tasks, demonstrating its performance in both simulated and real-world scenarios using a
quadrupedal robot. Empirical results show that VOCALoco achieves improved robustness and safety
during stair ascent and descent compared to a conventional end-to-end DRL policy

