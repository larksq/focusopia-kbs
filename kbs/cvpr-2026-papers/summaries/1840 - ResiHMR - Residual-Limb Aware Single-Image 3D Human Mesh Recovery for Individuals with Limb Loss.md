---
doc_type: short
full_text: sources/1840 - ResiHMR - Residual-Limb Aware Single-Image 3D Human Mesh Recovery for Individuals with Limb Loss.md
---

# 1840. ResiHMR: Residual-Limb Aware Single-Image 3D Human Mesh Recovery for Individuals with Limb Loss

**Source type:** CVPR 2026 accepted paper
**Paper title:** ResiHMR: Residual-Limb Aware Single-Image 3D Human Mesh Recovery for Individuals with Limb Loss
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ying_ResiHMR_Residual-Limb_Aware_Single-Image_3D_Human_Mesh_Recovery_for_Individuals_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ying_ResiHMR_Residual-Limb_Aware_Single-Image_3D_Human_Mesh_Recovery_for_Individuals_CVPR_2026_paper.pdf

## Abstract-backed summary

Single-image human mesh recovery provides a compact 3D, person-centric representation that supports
analysis, animation, AR and VR, rehabilitation, and human-computer interaction. However, prevailing
systems impose an intact-limb prior and degrade on people with limb loss, because fixed-topology
models cannot represent residual limbs. In this work, we present ResiHMR, a residual-limb aware
framework for single-image 3D human modeling. ResiHMR adopts residual-limb keypoints and introduces
two components: (i) a topology-adaptive Residual Anchor-Factor Optimization module that constrains
estimation to the observed kinematic subgraph of anatomically valid structures, and (ii) a
geometry-based Residual-Limb Reconstruction module that estimates residual-limb boundaries and
convex limb-termination geometry. Together, these modules introduce topology-aware optimization and
explicit termination geometry as tools for human mesh recovery under non-standard limb anatomy.
Unlike joint-removal methods in a fixed topology, ResiHMR explicitly reconstructs residual-limb
surfaces and aligns optimization with limb-loss topology, which better matches prosthetic
biomechanics and real-world use. To the best of our knowledge, this is the first single-image HMR
system that explicitly reconstructs residual-limb surfaces and performs topology-adaptive
optimization for individuals with limb loss. On a curated dataset of real-world images with limb
loss, ResiHMR improves reconstruction quality under both SMPLify-X and HSMR backbones, reducing
intact-joint 2D MPJPE from 41.32 to 37.40 with SMPLify-X and residual-limb 2D MPJPE from 73.61 to
23.19 with HSMR.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/human-mesh-recovery|Human Mesh Recovery]]

## Source note

- [[sources/1840 - ResiHMR - Residual-Limb Aware Single-Image 3D Human Mesh Recovery for Individuals with Limb Loss]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ying, Jiaying, Du, Heming, Zhang, Kaihao, Tweedy, Sean M., Yu, Xin

