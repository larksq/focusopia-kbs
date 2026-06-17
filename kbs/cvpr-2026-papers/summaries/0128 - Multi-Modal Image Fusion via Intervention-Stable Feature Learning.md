---
doc_type: short
full_text: sources/0128 - Multi-Modal Image Fusion via Intervention-Stable Feature Learning.md
---

# 0128. Multi-Modal Image Fusion via Intervention-Stable Feature Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-Modal Image Fusion via Intervention-Stable Feature Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Multi-Modal_Image_Fusion_via_Intervention-Stable_Feature_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Multi-Modal_Image_Fusion_via_Intervention-Stable_Feature_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-modal image fusion integrates complementary information from different modalities into a
unified representation. Current methods predominantly optimize statistical correlations between
modalities, often capturing dataset-induced spurious associations that degrade under distribution
shifts. In this paper, we propose an intervention-based framework inspired by causal principles to
identify robust cross-modal dependencies. Drawing insights from Pearl's causal hierarchy, we design
three principled intervention strategies to probe different aspects of modal relationships: i)
complementary masking with spatially disjoint perturbations tests whether modalities can genuinely
compensate for each other's missing information, ii) random masking of identical regions identifies
feature subsets that remain informative under partial observability, and iii) modality dropout
evaluates the irreplaceable contribution of each modality. Based on these interventions, we
introduce a Causal Feature Integrator (CFI) that learns to identify and prioritize
intervention-stable features maintaining importance across different perturbation patterns through
adaptive invariance gating, thereby capturing robust modal dependencies rather than spurious
correlations. Extensive experiments demonstrate that our method achieves SOTA performance on both
public benchmarks and downstream high-level vision tasks. The Code can be available.

## Key concepts

- [[concepts/image-fusion|Image Fusion]]

## Source note

- [[sources/0128 - Multi-Modal Image Fusion via Intervention-Stable Feature Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xue, Guan, Zheng, Qian, Wenhua, Wang, Chengchao, Ma, Runzhuo

