---
doc_type: short
full_text: sources/1592 - Upsample Anything - A Simple and Hard to Beat Baseline for Feature Upsampling.md
---

# 1592. Upsample Anything: A Simple and Hard to Beat Baseline for Feature Upsampling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Upsample Anything: A Simple and Hard to Beat Baseline for Feature Upsampling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Seo_Upsample_Anything_A_Simple_and_Hard_to_Beat_Baseline_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Seo_Upsample_Anything_A_Simple_and_Hard_to_Beat_Baseline_for_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Upsample Anything, a lightweight test-time optimization (TTO) framework that restores
low-resolution features to high-resolution, pixel-wise outputs without any training. Although Vision
Foundation Models demonstrate strong generalization across diverse downstream tasks, their
representations are typically downsampled by 14x/16x (e.g., ViT), which limits their direct use in
pixel-level applications. Existing feature upsampling approaches depend on dataset-specific
retraining or heavy implicit optimization, restricting scalability and generalization. Upsample
Anything addresses these issues through a simple per-image optimization that learns an anisotropic
Gaussian kernel combining spatial and range cues, effectively bridging Gaussian Splatting and Joint
Bilateral Upsampling. The learned kernel acts as a universal, edge-aware operator that transfers
seamlessly across architectures and modalities, enabling precise high-resolution reconstruction of
features, depth, or probability maps. It runs in only ~0.419 \text s per 224x224 image and achieves
state-of-the-art performance on semantic segmentation, depth estimation, and both depth and
probability map upsampling. Project page: \href https://seominseok0429.github.io/Upsample-Anything/
https://seominseok0429.github.io/Upsample-Anything/

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1592 - Upsample Anything - A Simple and Hard to Beat Baseline for Feature Upsampling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Seo, Minseok, Hamilton, Mark, Kim, Changick

