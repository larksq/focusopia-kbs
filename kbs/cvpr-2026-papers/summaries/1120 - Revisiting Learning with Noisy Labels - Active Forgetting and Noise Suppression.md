---
doc_type: short
full_text: sources/1120 - Revisiting Learning with Noisy Labels - Active Forgetting and Noise Suppression.md
---

# 1120. Revisiting Learning with Noisy Labels: Active Forgetting and Noise Suppression

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting Learning with Noisy Labels: Active Forgetting and Noise Suppression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sheng_Revisiting_Learning_with_Noisy_Labels_Active_Forgetting_and_Noise_Suppression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sheng_Revisiting_Learning_with_Noisy_Labels_Active_Forgetting_and_Noise_Suppression_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning with noisy labels (LNL) has received growing attention, with most prior work following the
paradigm of clean-sample reliance (e.g., sample selection). However, this reliance also imposes
intrinsic limitations, as overfitting to even a few noisy samples is inevitable, creating a major
bottleneck for further improvement. This limitation motivates us to go beyond mere clean-sample
reliance and explore how to actively forget corrupted knowledge already internalized by models while
suppressing further noise assimilation. To this end, we propose FINE, a fundamentally novel
perspective for LNL that unifies active ForgettIng via machine unlearning (MU) and Noise supprEssion
via negative learning (NL) within a cohesive framework. Specifically, we first reveal two key stages
of noise fitting: early-stage generalized learning and later-stage noise overfitting. To actively
forget early-stage noise accumulation, we introduce an MU-based module that employs a negative
cross-entropy loss to erase corrupted knowledge, while an NL-based module leveraging complementary
labels suppresses later-stage overfitting and mitigates reliance on noisy supervision. These modules
act synergistically as plug-and-play regularizers, seamlessly integrating into existing baselines.
Finally, extensive experiments on both synthetic and real-world noisy benchmarks demonstrate that
our FINE consistently boosts robustness and generalization.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1120 - Revisiting Learning with Noisy Labels - Active Forgetting and Noise Suppression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sheng, Mengmeng, Sun, Zeren, Chen, Tao, Pan, Jinshan, Yao, Yazhou, Shen, Fumin

