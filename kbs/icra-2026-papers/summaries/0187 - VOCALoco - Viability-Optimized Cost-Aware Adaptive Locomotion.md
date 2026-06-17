---
doc_type: short
full_text: sources/0187 - VOCALoco - Viability-Optimized Cost-Aware Adaptive Locomotion.md
---

# 0187. VOCALoco: Viability-Optimized Cost-Aware Adaptive Locomotion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** VOCALoco: Viability-Optimized Cost-Aware Adaptive Locomotion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.23997v1
- PDF: https://arxiv.org/pdf/2510.23997v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/pre-trained|Pre Trained]]

## Source note

- [[sources/0187 - VOCALoco - Viability-Optimized Cost-Aware Adaptive Locomotion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Stanley Wu, Mohamad H. Danesh, Simon Li, Hanna Yurchyk, Amin Abyaneh, Anas El Houssaini, David Meger, Hsiu-Chin Lin

