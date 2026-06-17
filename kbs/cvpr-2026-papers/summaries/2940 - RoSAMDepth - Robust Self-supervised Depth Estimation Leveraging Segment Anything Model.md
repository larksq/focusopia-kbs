---
doc_type: short
full_text: sources/2940 - RoSAMDepth - Robust Self-supervised Depth Estimation Leveraging Segment Anything Model.md
---

# 2940. RoSAMDepth: Robust Self-supervised Depth Estimation Leveraging Segment Anything Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** RoSAMDepth: Robust Self-supervised Depth Estimation Leveraging Segment Anything Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_RoSAMDepth_Robust_Self-supervised_Depth_Estimation_Leveraging_Segment_Anything_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_RoSAMDepth_Robust_Self-supervised_Depth_Estimation_Leveraging_Segment_Anything_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Robust depth estimation aims to maintain high-quality depths across diverse conditions. However,
most existing methods estimate depth without taking into account the object-level information. As a
result, the predicted depth may easily deviate within objects and become blurred under adverse
conditions. To overcome this weakness, we propose RoSAMDepth, a novel framework that can assist
robust self-supervised depth estimation in leveraging rich and diverse object-level priors from the
Segment Anything Model (SAM). We focus on incorporating object-level information across three key
aspects: a segment-guided representation contrasting method that injects object-level awareness into
the feature representation space; an adaptive regional outlier masking strategy combined with a
regional Gaussian likelihood loss that enforces regional depth smoothness; and an object-level
reliability estimation strategy that mitigates the influence of unreliable supervision. Extensive
experiments across multiple datasets and diverse weather conditions demonstrate that our method
produces sharper, more accurate depth predictions, consistently outperforming state-of-the-art
methods.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2940 - RoSAMDepth - Robust Self-supervised Depth Estimation Leveraging Segment Anything Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Xuanang, Ning, Zhiwei, Zhang, Gengming, Cao, Jiaxi, Yang, Runze, Zheng, Zhonglong, Yang, Jie, Xiao, Rong, Liu, Wei

