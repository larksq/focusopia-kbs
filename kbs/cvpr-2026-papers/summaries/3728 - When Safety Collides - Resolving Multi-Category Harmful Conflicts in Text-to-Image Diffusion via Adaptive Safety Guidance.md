---
doc_type: short
full_text: sources/3728 - When Safety Collides - Resolving Multi-Category Harmful Conflicts in Text-to-Image Diffusion via Adaptive Safety Guidance.md
---

# 3728. When Safety Collides: Resolving Multi-Category Harmful Conflicts in Text-to-Image Diffusion via Adaptive Safety Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Safety Collides: Resolving Multi-Category Harmful Conflicts in Text-to-Image Diffusion via Adaptive Safety Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_When_Safety_Collides_Resolving_Multi-Category_Harmful_Conflicts_in_Text-to-Image_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_When_Safety_Collides_Resolving_Multi-Category_Harmful_Conflicts_in_Text-to-Image_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-Image (T2I) diffusion models have demonstrated significant advancements in generating
high-quality images, while raising potential safety concerns regarding harmful content generation.
Safety-guidance-based methods have been proposed to mitigate harmful outputs by steering generation
away from harmful zones, where the zones are averaged across multiple harmful categories based on
predefined keywords. However, these approaches fail to capture the complex interplay among different
harm categories, leading to "harmful conflicts" where mitigating one type of harm may inadvertently
amplify another, thus increasing overall harmful rate. To address this issue, we propose
Conflict-aware Adaptive Safety Guidance (CASG), a training-free framework that dynamically
identifies and applies the category-aligned safety direction during generation. CASG is composed of
two components: (i) Conflict-aware Category Identification (CaCI), which identifies the harmful
category most aligned with the model's evolving generative state, and (ii) Conflict-resolving
Guidance Application (CrGA), which applies safety steering solely along the identified category to
avoid multi-category interference. CASG can be applied to both latent-space and text-space
safeguards. Experiments on T2I safety benchmarks demonstrate CASG's state-of-the-art performance,
reducing the harmful rate by up to 15.4% compared to existing methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3728 - When Safety Collides - Resolving Multi-Category Harmful Conflicts in Text-to-Image Diffusion via Adaptive Safety Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiang, Yongli, Hong, Ziming, Wang, Zhaoqing, Zhao, Xiangyu, Han, Bo, Liu, Tongliang

