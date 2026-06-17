---
doc_type: short
full_text: sources/3439 - OmniFood8K - Single-Image Nutrition Estimation via Hierarchical Frequency-Aligned Fusion.md
---

# 3439. OmniFood8K: Single-Image Nutrition Estimation via Hierarchical Frequency-Aligned Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniFood8K: Single-Image Nutrition Estimation via Hierarchical Frequency-Aligned Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_OmniFood8K_Single-Image_Nutrition_Estimation_via_Hierarchical_Frequency-Aligned_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_OmniFood8K_Single-Image_Nutrition_Estimation_via_Hierarchical_Frequency-Aligned_Fusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate estimation of food nutrition plays a vital role in promoting healthy dietary habits and
personalized diet management. Most existing food datasets primarily focus on Western cuisines and
lack sufficient coverage of Chinese dishes, which restricts accurate nutritional estimation for
Chinese meals. Moreover, many state-of-the-art nutrition prediction methods rely on depth sensors,
restricting their applicability in daily scenarios. To address these limitations, we introduce
OmniFood8K, a comprehensive multimodal dataset comprising 8,036 food samples, each with detailed
nutritional annotations and multi-view images. In addition, to enhance models' capability in
nutritional prediction, we construct NutritionSynth-115K, a large-scale synthetic dataset that
introduces compositional variations while preserving precise nutritional labels. Moreover, we
propose an end-to-end framework for nutritional prediction from a single RGB image. First, we
predict a depth map from a single RGB image and design the Scale-Shift Residual Adapter (SSRA) to
refine it for global scale consistency and local structural preservation. Second, we propose the
Frequency-Aligned Fusion Module (FAFM) to hierarchically align and fuse RGB and depth features in
the frequency domain. Finally, we design a Mask-based Prediction Head (MPH) to emphasize key
ingredient regions via dynamic channel selection for more accurate prediction. Extensive experiments
on multiple datasets demonstrate the superiority of our method over existing approaches. Project
homepage: https://yudongjian.github.io/OmniFood8K-food/

## Key concepts

- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/3439 - OmniFood8K - Single-Image Nutrition Estimation via Hierarchical Frequency-Aligned Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Dongjian, Min, Weiqing, Jiang, Qian, Lin, Xing, Jin, Xin, Jiang, Shuqiang

