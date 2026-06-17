---
doc_type: short
full_text: sources/3974 - MERG3R - A Divide-and-Conquer Approach to Large-Scale Neural Visual Geometry.md
---

# 3974. MERG3R: A Divide-and-Conquer Approach to Large-Scale Neural Visual Geometry

**Source type:** CVPR 2026 accepted paper
**Paper title:** MERG3R: A Divide-and-Conquer Approach to Large-Scale Neural Visual Geometry
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_MERG3R_A_Divide-and-Conquer_Approach_to_Large-Scale_Neural_Visual_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_MERG3R_A_Divide-and-Conquer_Approach_to_Large-Scale_Neural_Visual_Geometry_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in neural visual geometry, including transformer-based models such as VGGT and
Pi3, have achieved impressive accuracy on 3D reconstruction tasks. However, their reliance on full
attention makes them fundamentally limited by GPU memory capacity, preventing them from scaling to
large, unordered image collections. We introduce MERG3R, a training-free divide-and-conquer
framework that enables geometric foundation models to operate far beyond their native memory limits.
MERG3R first reorders and partitions unordered images into overlapping, geometrically diverse
subsets that can be reconstructed independently. It then merges the resulting local reconstructions
through an efficient global alignment and confidence-weighted bundle adjustment procedure, producing
a globally consistent 3D model. Our framework is model-agnostic and can be paired with existing
neural geometry models. Across large-scale datasets--including 7-Scenes, NRGBD, Tanks & Temples, and
Cambridge Landmarks--MERG3R consistently improves reconstruction accuracy, memory efficiency, and
scalability, enabling high-quality reconstruction when the dataset exceeds memory capacity limits.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]

## Source note

- [[sources/3974 - MERG3R - A Divide-and-Conquer Approach to Large-Scale Neural Visual Geometry]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Leo Kaixuan, Shaikh, Abdus, Liang, Ruofan, Wu, Zhijie, Guan, Yushi, Vijaykumar, Nandita

