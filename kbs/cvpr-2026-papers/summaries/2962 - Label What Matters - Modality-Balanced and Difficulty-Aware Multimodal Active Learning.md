---
doc_type: short
full_text: sources/2962 - Label What Matters - Modality-Balanced and Difficulty-Aware Multimodal Active Learning.md
---

# 2962. Label What Matters: Modality-Balanced and Difficulty-Aware Multimodal Active Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Label What Matters: Modality-Balanced and Difficulty-Aware Multimodal Active Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Label_What_Matters_Modality-Balanced_and_Difficulty-Aware_Multimodal_Active_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Label_What_Matters_Modality-Balanced_and_Difficulty-Aware_Multimodal_Active_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal learning integrates complementary information from different modalities such as image,
text, and audio to improve model performance, but its success relies on large-scale labeled data,
which is costly to obtain. Active learning (AL) mitigates this challenge by selectively annotating
informative samples. In multimodal settings, many approaches implicitly assume that modality
importance is stable across rounds and keep selection rules fixed at the fusion stage, which leaves
them insensitive to the dynamic nature of multimodal learning, where the relative value of
modalities and the difficulty of instances shift as training proceeds. To address this issue, we
propose RL-MBA, a reinforcement-learning framework for modality-balanced, difficulty-aware
multimodal active learning. RL-MBA models sample selection as a Markov Decision Process, where the
policy adapts to modality contributions, uncertainty, and diversity, and the reward encourages
accuracy gains and balance. Two key components drive this adaptability: (1) Adaptive Modality
Contribution Balancing (AMCB), which dynamically adjusts modality weights via reinforcement
feedback, and (2) Evidential Fusion for Difficulty-Aware Policy Adjustment (EFDA), which estimates
sample difficulty via uncertainty-based evidential fusion to prioritize informative samples.
Experiments on Food101, KineticsSound, and VGGSound demonstrate that RL-MBA consistently outperforms
strong baselines, improving both classification accuracy and modality fairness under limited
labeling budgets.

## Key concepts

- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2962 - Label What Matters - Modality-Balanced and Difficulty-Aware Multimodal Active Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Yuqiao, Wang, Xu, Liang, Tengfei, Hao, Yiqing, Jin, Yi, Yu, Hui

