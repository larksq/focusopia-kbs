---
doc_type: source
venue: CVPR 2026
paper_index: 128
---

# 0128. Multi-Modal Image Fusion via Intervention-Stable Feature Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Multi-Modal_Image_Fusion_via_Intervention-Stable_Feature_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Multi-Modal_Image_Fusion_via_Intervention-Stable_Feature_Learning_CVPR_2026_paper.pdf
- Authors: Wang, Xue, Guan, Zheng, Qian, Wenhua, Wang, Chengchao, Ma, Runzhuo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0128 - Multi-Modal Image Fusion via Intervention-Stable Feature Learning]]

## Concepts

- [[concepts/image-fusion|Image Fusion]]

## Abstract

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

