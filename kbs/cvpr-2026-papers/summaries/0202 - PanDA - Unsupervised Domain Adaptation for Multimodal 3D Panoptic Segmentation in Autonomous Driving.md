---
doc_type: short
full_text: sources/0202 - PanDA - Unsupervised Domain Adaptation for Multimodal 3D Panoptic Segmentation in Autonomous Driving.md
---

# 0202. PanDA: Unsupervised Domain Adaptation for Multimodal 3D Panoptic Segmentation in Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** PanDA: Unsupervised Domain Adaptation for Multimodal 3D Panoptic Segmentation in Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_PanDA_Unsupervised_Domain_Adaptation_for_Multimodal_3D_Panoptic_Segmentation_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_PanDA_Unsupervised_Domain_Adaptation_for_Multimodal_3D_Panoptic_Segmentation_in_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper presents the first study on Unsupervised Domain Adaptation (UDA) for multimodal 3D
panoptic segmentation (mm-3DPS), aiming to improve generalization under domain shifts commonly
encountered in real-world autonomous driving. A straightforward solution is to employ a
pseudo-labeling strategy, which is widely used in UDA to generate supervision for unlabeled target
data, combined with an mm-3DPS backbone. However, existing supervised mm-3DPS methods rely heavily
on strong cross-modal complementarity between LiDAR and RGB inputs, making them fragile under domain
shifts where one modality degrades (e.g., poor lighting or adverse weather). Moreover, conventional
pseudo-labeling typically retains only high-confidence regions, leading to fragmented masks and
incomplete object supervision, which are issues particularly detrimental to panoptic segmentation.
To address these challenges, we propose PanDA, the first UDA framework specifically designed for
multimodal 3D panoptic segmentation. To improve robustness against single-sensor degradation, we
introduce an asymmetric multimodal augmentation that selectively drops regions to simulate domain
shifts and improve robust representation learning. To enhance pseudo-label completeness and
reliability, we further develop a dual-expert pseudo-label refinement module that extracts
domain-invariant priors from both 2D and 3D modalities. Extensive experiments across diverse domain
shifts, spanning time, weather, location, and sensor variations, significantly surpass
state-of-the-art UDA baselines for 3D semantic segmentation.

## Key concepts

- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/0202 - PanDA - Unsupervised Domain Adaptation for Multimodal 3D Panoptic Segmentation in Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Yining, Li, Shijie, Wu, Yuchen, Yang, Xulei, Zhao, Na

