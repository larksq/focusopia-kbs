---
doc_type: source
venue: CVPR 2026
paper_index: 1106
---

# 1106. MaskAdapt: Learning Flexible Motion Adaptation via Mask-Invariant Prior for Physics-Based Characters

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_MaskAdapt_Learning_Flexible_Motion_Adaptation_via_Mask-Invariant_Prior_for_Physics-Based_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_MaskAdapt_Learning_Flexible_Motion_Adaptation_via_Mask-Invariant_Prior_for_Physics-Based_CVPR_2026_paper.pdf
- Authors: Park, Soomin, Lee, Eunseong, Bin Lee, Kwang, Lee, Sung-Hee
- Local PDF: not downloaded

## Linked summary

- [[summaries/1106 - MaskAdapt - Learning Flexible Motion Adaptation via Mask-Invariant Prior for Physics-Based Characters]]

## Concepts

- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

We present MaskAdapt, a framework for flexible motion adaptation in physics-based humanoid control.
The framework follows a two-stage residual learning paradigm. In the first stage, we train a
mask-invariant base policy using stochastic body-part masking and a regularization term that
enforces consistent action distributions across masking conditions. This yields a robust motion
prior that remains stable under missing observations, anticipating later adaptation in those
regions. In the second stage, a residual policy is trained atop the frozen base controller to modify
only the targeted body parts while preserving the original behaviors elsewhere. We demonstrate the
versatility of this design through two applications: (i) motion composition, where varying masks
enable multi-part adaptation within a single sequence, and (ii) text-driven partial goal tracking,
where designated body parts follow kinematic targets provided by a pre-trained text-conditioned
autoregressive motion generator. Through experiments, MaskAdapt demonstrates strong robustness and
adaptability, producing diverse behaviors under masked observations and delivering superior targeted
motion adaptation compared to prior work.

