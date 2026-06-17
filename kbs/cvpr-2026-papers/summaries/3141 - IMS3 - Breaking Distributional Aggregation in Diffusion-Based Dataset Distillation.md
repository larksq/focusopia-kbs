---
doc_type: short
full_text: sources/3141 - IMS3 - Breaking Distributional Aggregation in Diffusion-Based Dataset Distillation.md
---

# 3141. IMS3: Breaking Distributional Aggregation in Diffusion-Based Dataset Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** IMS3: Breaking Distributional Aggregation in Diffusion-Based Dataset Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_IMS3_Breaking_Distributional_Aggregation_in_Diffusion-Based_Dataset_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_IMS3_Breaking_Distributional_Aggregation_in_Diffusion-Based_Dataset_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

Dataset Distillation aims to synthesize compact datasets that can approximate the training efficacy
of large-scale real datasets, offering an efficient solution to the increasing computational demands
of modern deep learning. Recently, diffusion-based dataset distillation methods have shown great
promise by leveraging the strong generative capacity of diffusion models to produce diverse and
structurally consistent samples. However, a fundamental goal misalignment persists: diffusion models
are optimized for generative likelihood rather than discriminative utility, resulting in
over-concentration in high-density regions and inadequate coverage of boundary samples crucial for
classification. To address this issue, we propose two complementary strategies. Inversion-Matching
(IM) introduces an inversion-guided fine-tuning process that aligns denoising trajectories with
their inversion counterparts, broadening distributional coverage and enhancing diversity. Selective
Subgroup Sampling( S^3 ) is a training-free sampling mechanism that improves inter-class
separability by selecting synthetic subsets that are both representative and distinctive. Extensive
experiments demonstrate that our approach significantly enhances the discriminative quality and
generalization of distilled datasets, achieving state-of-the-art performance among diffusion-based
methods.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/3141 - IMS3 - Breaking Distributional Aggregation in Diffusion-Based Dataset Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Chenru, Chen, Yunyi, Yang, Zijun, Zhou, Joey Tianyi, Zhang, Chi

