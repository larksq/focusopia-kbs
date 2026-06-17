---
doc_type: short
full_text: sources/1599 - ObjectMorpher - 3D-Aware Image Editing via Deformable 3DGS.md
---

# 1599. ObjectMorpher: 3D-Aware Image Editing via Deformable 3DGS

**Source type:** CVPR 2026 accepted paper
**Paper title:** ObjectMorpher: 3D-Aware Image Editing via Deformable 3DGS
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_ObjectMorpher_3D-Aware_Image_Editing_via_Deformable_3DGS_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_ObjectMorpher_3D-Aware_Image_Editing_via_Deformable_3DGS_CVPR_2026_paper.pdf

## Abstract-backed summary

Achieving precise, object-level control in image editing remains challenging: 2D methods lack 3D
awareness and often yield ambiguous or implausible results, while existing 3D-aware approaches rely
on heavy optimization or incomplete monocular reconstructions. We present ObjectMorpher, a unified,
interactive framework that converts ambiguous 2D edits into geometry-grounded operations.
ObjectMorpher lifts target instances with an image-to-3D generator into editable 3D Gaussian
Splatting (3DGS), enabling fast, identity-preserving manipulation. Users drag control points; a
graph-based non-rigid deformation with as-rigid-as-possible (ARAP) constraints ensures physically
sensible shape and pose changes. A composite diffusion module harmonizes lighting, color, and
boundaries for seamless reintegration. Across diverse categories, ObjectMorpher delivers
fine-grained, photorealistic edits with superior controllability and efficiency, outperforming 2D
drag and 3D-aware baselines on KID, LPIPS, SIFID, and user preference.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Source note

- [[sources/1599 - ObjectMorpher - 3D-Aware Image Editing via Deformable 3DGS]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Yuhuan, Pan, Aoxuan, Huang, Yi-Hua, Chang, Chirui, Dai, Peng, Yu, Xin, Qi, Xiaojuan

