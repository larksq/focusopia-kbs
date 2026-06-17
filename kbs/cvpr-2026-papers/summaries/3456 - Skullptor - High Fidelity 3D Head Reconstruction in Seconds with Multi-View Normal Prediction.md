---
doc_type: short
full_text: sources/3456 - Skullptor - High Fidelity 3D Head Reconstruction in Seconds with Multi-View Normal Prediction.md
---

# 3456. Skullptor: High Fidelity 3D Head Reconstruction in Seconds with Multi-View Normal Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Skullptor: High Fidelity 3D Head Reconstruction in Seconds with Multi-View Normal Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Artru_Skullptor_High_Fidelity_3D_Head_Reconstruction_in_Seconds_with_Multi-View_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Artru_Skullptor_High_Fidelity_3D_Head_Reconstruction_in_Seconds_with_Multi-View_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing high-fidelity 3D head geometry from images is critical for a wide range of
applications, yet existing methods face fundamental limitations. Traditional photogrammetry achieves
exceptional detail but requires extensive camera arrays (25--200+ views), substantial computation,
and manual cleanup in challenging areas like facial hair. Recent alternatives present a fundamental
trade-off: foundation models enable efficient single-image reconstruction but lack fine geometric
detail, while optimization-based methods achieve higher fidelity but require dense views and
expensive computation. We bridge this gap with a hybrid approach that combines the strengths of both
paradigms.Our method introduces a multi-view surface normal prediction model that extends monocular
foundation models with cross-view attention to produce geometrically consistent normals in a
feed-forward pass. We then leverage these predictions as strong geometric priors within an inverse
rendering optimization framework to recover high-frequency surface details. Our approach outperforms
state-of-the-art single-image and multi-view methods, achieving high-fidelity reconstruction on par
with dense-view photogrammetry while reducing camera requirements and computational cost.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/3456 - Skullptor - High Fidelity 3D Head Reconstruction in Seconds with Multi-View Normal Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Artru, Noé, Hussain, Rukhshanda, Got, Emeline, Messier, Alexandre, Lindell, David B., Dib, Abdallah

