---
doc_type: short
full_text: sources/0924 - ReasonX - MLLM-Guided Intrinsic Image Decomposition.md
---

# 0924. ReasonX: MLLM-Guided Intrinsic Image Decomposition

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReasonX: MLLM-Guided Intrinsic Image Decomposition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dirik_ReasonX_MLLM-Guided_Intrinsic_Image_Decomposition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dirik_ReasonX_MLLM-Guided_Intrinsic_Image_Decomposition_CVPR_2026_paper.pdf

## Abstract-backed summary

Intrinsic image decomposition aims to separate images into physical components such as albedo,
depth, normals, and illumination. While recent diffusion- and transformer-based models benefit from
paired supervision from synthetic datasets, their generalization to diverse, real-world scenarios
remains challenging. We propose ReasonX, a novel framework that leverages a multimodal large
language model (MLLM) as a perceptual judge providing relative intrinsic comparisons, and uses these
comparisons as GRPO rewards for fine-tuning intrinsic decomposition models on unlabeled, in-the-wild
images. Unlike RL methods for generative models, our framework aligns conditional intrinsic
predictors by rewarding agreement between the judge's relational assessments and analytically
derived relations from the model's outputs. ReasonX is model-agnostic and can be applied to
different intrinsic predictors. Across multiple base architectures and modalities, ReasonX yields
significant improvements, including 9-25% WHDR reduction on IIW albedo and up to 46% depth accuracy
gains on ETH3D, highlighting the promise of MLLM-guided comparative supervision to bridge low- and
high-level vision reasoning.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0924 - ReasonX - MLLM-Guided Intrinsic Image Decomposition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dirik, Alara, Wang, Tuanfeng Yang, Ceylan, Duygu, Zafeiriou, Stefanos, Frühstück, Anna

