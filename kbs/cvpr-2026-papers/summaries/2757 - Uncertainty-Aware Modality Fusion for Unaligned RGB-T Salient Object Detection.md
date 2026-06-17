---
doc_type: short
full_text: sources/2757 - Uncertainty-Aware Modality Fusion for Unaligned RGB-T Salient Object Detection.md
---

# 2757. Uncertainty-Aware Modality Fusion for Unaligned RGB-T Salient Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Uncertainty-Aware Modality Fusion for Unaligned RGB-T Salient Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Uncertainty-Aware_Modality_Fusion_for_Unaligned_RGB-T_Salient_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Uncertainty-Aware_Modality_Fusion_for_Unaligned_RGB-T_Salient_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Unaligned RGB-T salient object detection (SOD) remains challenging due to severe cross-modal spatial
discrepancies and unreliable feature fusion. Existing methods often assume perfect alignment or rely
on geometric registration, which is computationally demanding and sensitive to cross-modal
inconsistencies. To address these limitations, we propose an uncertainty-aware modality fusion
network (UMFNet) that reformulates RGB-T SOD as an uncertainty-aware representation learning
problem. Specifically, the proposed uncertainty alignment module (UAM) models pixel-wise features as
Gaussian latent distributions to estimate local uncertainty and identify cross-modal consistency
regions within the feature space, thereby achieving implicit alignment without explicit
registration. Furthermore, the confidence-guided global modulation (CGM) mechanism leverages
confidence maps derived from uncertainty estimation to adaptively regulate the fusion of RGB and
thermal features, enhancing salient cues in reliable regions while suppressing noisy or inconsistent
information. Extensive experiments on five unaligned and three aligned RGB-T SOD benchmarks
demonstrate that UMFNet achieves state-of-the-art performance across diverse alignment conditions.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2757 - Uncertainty-Aware Modality Fusion for Unaligned RGB-T Salient Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Mianzhao, Shi, Fan, Cheng, Xu, Jia, Chen, Chen, Shengyong

