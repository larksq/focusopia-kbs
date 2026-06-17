---
doc_type: short
full_text: sources/3466 - AIMDepth - Asymmetric Image-Event Mamba for Monocular Depth Estimation.md
---

# 3466. AIMDepth: Asymmetric Image-Event Mamba for Monocular Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** AIMDepth: Asymmetric Image-Event Mamba for Monocular Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jing_AIMDepth_Asymmetric_Image-Event_Mamba_for_Monocular_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jing_AIMDepth_Asymmetric_Image-Event_Mamba_for_Monocular_Depth_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Monocular depth estimation is essential for applications such as robotics. The complementary
characteristics of event and image modalities have inspired fusion-based methods for robust depth
estimation. However, existing methods rely on convolutional or attention-based architectures, which
either have limited capacity for long-range modeling or incur high computational cost, making them
less suitable for depth estimation over long sequences. Moreover, effective image-event fusion
remains challenging, since most methods directly fuse features without addressing the domain gap and
representational differences between raw events and images, resulting in semantic bias and degraded
performance. In this work, we propose AIMDepth, an Asymmetric Image-Event Mamba framework for
monocular depth estimation, built on state space models for linear complexity and accurate
prediction. To alleviate input-domain misalignment, we introduce a Spectral Cross-modal Prior
Guidance (SCPG) for bidirectional prior injection at the input level. To reduce the imbalance
between sparse events and dense images, we design an asymmetric modal-aware Encoder (AME) with
separate encoding paths and feature-level alignment. We further develop a Modality-interactive Local
Refinement (ModiLocal) to enable hierarchical interaction and fine-grained alignment. Experiments on
public datasets show that AIMDepth achieves state-of-the-art performance in complex environments.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/3466 - AIMDepth - Asymmetric Image-Event Mamba for Monocular Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jing, Luoxi, Shi, Dianxi, Cao, Yushe, Wang, Yuanze, Zhang, Junze, Cui, Yuning, Wang, Mengzhu

