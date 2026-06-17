---
doc_type: short
full_text: sources/1163 - SemiGDA - Generative Dual-distribution Alignment for Semi-Supervised Medical Image Segmentation.md
---

# 1163. SemiGDA: Generative Dual-distribution Alignment for Semi-Supervised Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SemiGDA: Generative Dual-distribution Alignment for Semi-Supervised Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_SemiGDA_Generative_Dual-distribution_Alignment_for_Semi-Supervised_Medical_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_SemiGDA_Generative_Dual-distribution_Alignment_for_Semi-Supervised_Medical_Image_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Semi-supervised learning addresses label scarcity and high annotation costs in medical image
segmentation by exploiting the latent information in unlabeled data to enhance model performance.
Traditional discriminative segmentation relies on segmentation masks, neglecting feature-level
distribution constraints. This limits robust semantic representation learning and adaptive modeling
of unlabeled data in scenarios with few labels. To address these limitations, we propose SemiGDA, a
novel Generative Dual-distribution Alignment framework for semi-supervised medical image
segmentation. Our SemiGDA overcomes the reliance of discriminative methods on large labeled datasets
by aligning feature and semantic distributions to boost semantic learning and scene adaptability.
Specifically, we propose a Dual-distribution Alignment Module (DAM), which employs two structurally
distinct encoders to model image and mask feature distributions. It enforces their alignment in the
latent space via distributional constraints, establishing structured feature consistency. Moreover,
we design a Consistency-Driven Skip Adapter (CDSA) strategy, which introduces dual skip adapters
(Image and Mask) to fuse multi-scale features via skip connections. Using a consistency loss, CDSA
enhances cross-branch semantic alignment and reinforces fine-grained semantic consistency.
Experimental results on diverse medical datasets show that our method outperforms other
state-of-the-art semi-supervised segmentation methods. Code is released at:
https://github.com/taozh2017/SemiGDA.

## Key concepts

- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1163 - SemiGDA - Generative Dual-distribution Alignment for Semi-Supervised Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Kaiwen, Zhou, Yi, Zhang, Yizhe, Li, Jingxiong, Zhou, Tao

