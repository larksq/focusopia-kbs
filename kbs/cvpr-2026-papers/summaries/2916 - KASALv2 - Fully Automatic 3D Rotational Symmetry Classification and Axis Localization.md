---
doc_type: short
full_text: sources/2916 - KASALv2 - Fully Automatic 3D Rotational Symmetry Classification and Axis Localization.md
---

# 2916. KASALv2: Fully Automatic 3D Rotational Symmetry Classification and Axis Localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** KASALv2: Fully Automatic 3D Rotational Symmetry Classification and Axis Localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_KASALv2_Fully_Automatic_3D_Rotational_Symmetry_Classification_and_Axis_Localization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_KASALv2_Fully_Automatic_3D_Rotational_Symmetry_Classification_and_Axis_Localization_CVPR_2026_paper.pdf

## Abstract-backed summary

Rotational symmetry is an important prior in 6D pose estimation, improving pose accuracy and
supporting symmetry-aware evaluation. However, current symmetry annotations for 3D objects remain
largely manual or semi-automatic, often requiring predefined types or orders, which limits
scalability. This work introduces a fully automatic, reference-free framework for symmetry-type
classification, rotational-order identification, and full-axis localization across all eight
canonical 3D rotational symmetry types. The method localizes a dominant high-order axis, infers its
rotational order through self-consistency analysis, and reconstructs the complete symmetry structure
under a hierarchy-guided formulation. A texture-aware extension further models appearance-induced
reductions in rotational order while preserving axis orientations. Experiments on idealized and
real-world datasets demonstrate strong accuracy and generalization, achieving 94.75% accuracy on 438
symmetric objects in GSO. Training FoundationPose with these priors improves accuracy by up to 0.9%
across five BOP datasets, showing that automatically estimated rotational priors improve downstream
6D pose estimation. Code is available at https://github.com/WangYuLin-SEU/KASAL.

## Key concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2916 - KASALv2 - Fully Automatic 3D Rotational Symmetry Classification and Axis Localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Mengxin, Wang, Yulin, Luo, Chen, Li, Yongzhe, Zhou, Yijun

