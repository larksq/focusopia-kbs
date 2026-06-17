---
doc_type: short
full_text: sources/3281 - Why Not Hyperparameter-Friendly Optimisation? A Monotonic Adaptive Norm Rescaling Approach For Long-Tailed Recognition.md
---

# 3281. Why Not Hyperparameter-Friendly Optimisation? A Monotonic Adaptive Norm Rescaling Approach For Long-Tailed Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Why Not Hyperparameter-Friendly Optimisation? A Monotonic Adaptive Norm Rescaling Approach For Long-Tailed Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Why_Not_Hyperparameter-Friendly_Optimisation_A_Monotonic_Adaptive_Norm_Rescaling_Approach_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Why_Not_Hyperparameter-Friendly_Optimisation_A_Monotonic_Adaptive_Norm_Rescaling_Approach_CVPR_2026_paper.pdf

## Abstract-backed summary

Long-tailed recognition poses a significant challenge for deep learning. The two-stage decoupling
paradigm, which separates representation learning from classifier retraining, offers a promising
solution. During the classifier retraining stage, adaptive norm rescaling is a popular technique. It
adjusts the per-class weight norms via parameter regularization, which inevitably introduces
hyperparameters. However, many studies report that long-tailed recognition is sensitive to these
hyperparameters, as their setup significantly impacts performance. In this paper, we first provide a
class-conditional distribution perspective to support norm rescaling methods. Furthermore, we
propose a simple but effective approach called Self-Adaptive Monotonic Normalization (SAMN). SAMN
avoids the need for parameter regularization. It directly enforces monotonicity on per-class weight
norms using the Pool Adjacent Violators Algorithm, making the method hyperparameter-friendly. SAMN
is a universal strategy that integrates seamlessly with other methods for enhanced performance.
Experiments on benchmark datasets demonstrate that our method significantly boosts long-tailed
recognition performance, often achieving state-of-the-art results. Codes are available at
https://github.com/Zhangshuojackpot/SAMN.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/3281 - Why Not Hyperparameter-Friendly Optimisation? A Monotonic Adaptive Norm Rescaling Approach For Long-Tailed Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shuo, Li, Chenqi, Zhu, Tingting

