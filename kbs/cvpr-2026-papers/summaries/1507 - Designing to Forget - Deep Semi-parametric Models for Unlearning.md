---
doc_type: short
full_text: sources/1507 - Designing to Forget - Deep Semi-parametric Models for Unlearning.md
---

# 1507. Designing to Forget: Deep Semi-parametric Models for Unlearning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Designing to Forget: Deep Semi-parametric Models for Unlearning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Designing_to_Forget_Deep_Semi-parametric_Models_for_Unlearning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Designing_to_Forget_Deep_Semi-parametric_Models_for_Unlearning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in machine unlearning have focused on developing algorithms to remove specific
training samples from a trained model. In contrast, we observe that not all models are equally easy
to unlearn. Hence, we introduce a family of deep semi-parametric models (SPMs) that exhibit
non-parametric behavior during unlearning. SPMs use a fusion module that aggregates information from
each training sample, enabling explicit test-time deletion of selected samples without altering
model parameters. Empirically, we demonstrate that SPMs achieve competitive task performance to
parametric models in image classification and generation, while being significantly more efficient
for unlearning. Notably, on ImageNet classification, SPMs reduce the prediction gap relative to a
retrained (oracle) baseline by 11% and achieve over 10xfaster unlearning compared to existing
approaches on parametric models.

## Key concepts

- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/safety-alignment|Safety Alignment]]

## Source note

- [[sources/1507 - Designing to Forget - Deep Semi-parametric Models for Unlearning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Amber Yijia, Tai, Yu-Shan, Yeh, Raymond A.

