---
doc_type: short
full_text: sources/3315 - Learnability-Guided Diffusion for Dataset Distillation.md
---

# 3315. Learnability-Guided Diffusion for Dataset Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learnability-Guided Diffusion for Dataset Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chan-Santiago_Learnability-Guided_Diffusion_for_Dataset_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chan-Santiago_Learnability-Guided_Diffusion_for_Dataset_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

Training machine learning models on massive datasets is expensive and time-consuming. Dataset
distillation addresses this by creating a small synthetic dataset that achieves the same performance
as the full dataset. Recent methods use diffusion models to generate distilled data, either by
promoting diversity or matching training gradients. However, existing approaches produce redundant
training signals, where samples convey overlapping information. Empirically, disjoint subsets of
distilled datasets capture 80-90% overlapping signals. This redundancy stems from optimizing visual
diversity or average training dynamics without accounting for similarity across samples, leading to
datasets where multiple samples share similar information rather than complementary knowledge. We
propose learnability-driven dataset distillation, which constructs synthetic datasets incrementally
through successive stages. Starting from a small set, we train a model and generate new samples
guided by learnability scores that identify what the current model can learn from, creating an
adaptive curriculum. We introduce Learnability-Guided Diffusion (LGD), which balances training
utility for the current model with validity under a reference model to generate curriculum-aligned
samples. Our approach reduces redundancy by 39.1%, promotes specialization across training stages,
and achieves state-of-the-art results on ImageNet-1K (60.1%), ImageNette (87.2%), and ImageWoof
(72.9%).

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3315 - Learnability-Guided Diffusion for Dataset Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chan-Santiago, Jeffrey A., Shah, Mubarak

