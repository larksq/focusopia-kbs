---
doc_type: short
full_text: sources/0436 - FoV-Net - Rotation-Invariant CAD B-rep Learning via Field-of-View Ray Casting.md
---

# 0436. FoV-Net: Rotation-Invariant CAD B-rep Learning via Field-of-View Ray Casting

**Source type:** CVPR 2026 accepted paper
**Paper title:** FoV-Net: Rotation-Invariant CAD B-rep Learning via Field-of-View Ray Casting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ballegeer_FoV-Net_Rotation-Invariant_CAD_B-rep_Learning_via_Field-of-View_Ray_Casting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ballegeer_FoV-Net_Rotation-Invariant_CAD_B-rep_Learning_via_Field-of-View_Ray_Casting_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning directly from boundary representations (B-reps) has significantly advanced 3D CAD analysis.
However, state-of-the-art B-rep learning methods rely on absolute coordinates and normals to encode
global context, making them highly sensitive to rotations. Our experiments reveal that models
achieving over 95% accuracy on aligned benchmarks can collapse to as low as 10% under arbitrary
SO(3) rotations. To address this, we introduce FoV-Net, the first B-rep learning framework that
captures both local surface geometry and global structural context in a rotation-invariant manner.
Each face is represented by a Local Reference Frame (LRF) UV-grid that encodes its local surface
geometry, and by Field-of-View (FoV) grids that capture the surrounding 3D context by casting rays
and recording intersections with neighboring faces. Lightweight CNNs extract per-face features,
which are propagated over the B-rep graph using a graph attention network. FoV-Net achieves
state-of-the-art performance on B-rep classification and segmentation benchmarks, demonstrating
robustness to arbitrary rotations while also requiring less training data to achieve strong results.

## Key concepts

- [[concepts/cad-modeling|CAD Modeling]]

## Source note

- [[sources/0436 - FoV-Net - Rotation-Invariant CAD B-rep Learning via Field-of-View Ray Casting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ballegeer, Matteo, Benoit, Dries F.

