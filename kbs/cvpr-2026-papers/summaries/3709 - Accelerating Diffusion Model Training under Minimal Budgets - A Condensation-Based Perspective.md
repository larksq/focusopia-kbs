---
doc_type: short
full_text: sources/3709 - Accelerating Diffusion Model Training under Minimal Budgets - A Condensation-Based Perspective.md
---

# 3709. Accelerating Diffusion Model Training under Minimal Budgets: A Condensation-Based Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Accelerating Diffusion Model Training under Minimal Budgets: A Condensation-Based Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Accelerating_Diffusion_Model_Training_under_Minimal_Budgets_A_Condensation-Based_Perspective_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Accelerating_Diffusion_Model_Training_under_Minimal_Budgets_A_Condensation-Based_Perspective_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have achieved remarkable performance on a wide range of generative tasks, yet
training them from scratch is notoriously resource-intensive, typically requiring millions of
training images and many GPU days. Motivated by a data-centric view of this bottleneck, we adopt a
condensation-based perspective: given a large training set, the goal is to construct a much smaller
condensed dataset that still supports training strong diffusion models under minimal data and
compute budgets. To operationalize this perspective, we introduce Diffusion Dataset Condensation
(D2C), a two-phase framework comprising Select and Attach. In the Select phase, a diffusion
difficulty score combined with interval sampling is used to identify a compact, informative training
subset from the original data. Building on this subset, the Attach phase further strengthens the
conditional signals by augmenting each selected image with rich semantic and visual representations.
To our knowledge, D2C is the first framework that systematically investigates dataset condensation
for diffusion models, whereas prior condensation methods have mainly targeted discriminative
architectures. Extensive experiments across data budgets from 0.8% to 8% of ImageNet, model
architectures, and image resolutions demonstrate that D2C dramatically accelerates diffusion model
training while preserving high generative quality. On ImageNet 256x256 with SiT-XL/2, D2C attains a
FID of 4.3 in just 40k steps using only 0.8% of the training images, corresponding to about 233x and
100x faster training than vanilla SiT-XL/2 and SiT-XL/2 + REPA, respectively. Code:
https://github.com/xie-lab-ml/Diffusion-Dataset-Condensation.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3709 - Accelerating Diffusion Model Training under Minimal Budgets - A Condensation-Based Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Rui, Shao, Shitong, zhou, zikai, Zhao, Pukun, Guo, Hangyu, Ye, Tian, Bai, Lichen, Yang, Shuo, Xie, Zeke

