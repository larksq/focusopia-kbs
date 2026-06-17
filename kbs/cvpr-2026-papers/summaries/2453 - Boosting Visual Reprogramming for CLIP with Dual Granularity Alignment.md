---
doc_type: short
full_text: sources/2453 - Boosting Visual Reprogramming for CLIP with Dual Granularity Alignment.md
---

# 2453. Boosting Visual Reprogramming for CLIP with Dual Granularity Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Boosting Visual Reprogramming for CLIP with Dual Granularity Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Boosting_Visual_Reprogramming_for_CLIP_with_Dual_Granularity_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Boosting_Visual_Reprogramming_for_CLIP_with_Dual_Granularity_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Model reprogramming adapts pretrained models to downstream tasks by modifying their input and output
spaces. Visual reprogramming, as a prominent instance, has been explored in pioneer works on CLIP,
which introduces learnable input transformations as visual prompts to repurpose its visual-language
alignment for downstream visual tasks. Existing VR methods focus on single-level alignment between
prompted images and text descriptions, overlooking inherent structural information in data that
facilitates alignment: semantic granularity from label hierarchies and visual granularity from
multi-scale representations. To address this gap, we propose Dual Granularity Alignment (DGA) with
two key components for multi-level fusion. For visual granularity, we generate multi-scale images
and introduce Uncertainty-calibrated Prediction Fusion (UPF), which fuses predictions based on
uncertainty estimation to capture hierarchical spatial information. For semantic granularity, we
construct category hierarchies via Prototype-guided Label Hierarchization and develop Hierarchical
Knowledge Propagation (HKP), which transfers superclass knowledge for coherent multi-level visual
prompts alignment. Our DGA collaboratively integrates both granularities to enhance alignment
effectiveness. Experiments across 12 downstream datasets demonstrate DGA's superiority over
baselines on both ViT-based and ResNet-based CLIP architectures. Specifically, DGA achieves a 4.5%
improvement over the previous state-of-the-art method on ViT-16-based CLIP. By explicitly modeling
structural granularities, DGA establishes a new paradigm for visual reprogramming.

## Key concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2453 - Boosting Visual Reprogramming for CLIP with Dual Granularity Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Jiayang, Chen, Xinyang, Lv, Ke, Guan, Weili

