---
doc_type: short
full_text: sources/1548 - DualPrim - Compact 3D Reconstruction with Positive and Negative Primitives.md
---

# 1548. DualPrim: Compact 3D Reconstruction with Positive and Negative Primitives

**Source type:** CVPR 2026 accepted paper
**Paper title:** DualPrim: Compact 3D Reconstruction with Positive and Negative Primitives
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Meng_DualPrim_Compact_3D_Reconstruction_with_Positive_and_Negative_Primitives_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Meng_DualPrim_Compact_3D_Reconstruction_with_Positive_and_Negative_Primitives_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Compact 3D Reconstruction with Positive and Negative Primitives (DualPrim), a novel
approach for reconstructing compact and topologically regular 3D meshes from multi-view images.
Unlike traditional methods that rely on implicit representations such as signed distance functions,
or explicit formats such as meshes and point clouds, our method models geometry using quadrics-based
3D primitives. Each primitive is defined by a positive-density superquadric that contributes to the
shape, and a negative-density superquadric that carves out local volumes, enabling fine-grained
geometric control and flexible topology. This dual-primitive representation yields compact,
well-regularized, and efficiently parameterized mesh reconstructions. To infer primitive parameters
from multi-view images, we design a differentiable rendering pipeline that jointly estimates
positive and negative superquadrics under view-consistent supervision. Extensive experiments
demonstrate that DualPrim outperforms state-of-the-art methods in reconstruction accuracy while
producing more geometrically concise, interpretable, and high-fidelity 3D meshes.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1548 - DualPrim - Compact 3D Reconstruction with Positive and Negative Primitives]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Meng, Xiaoxu, Chen, Zhongmin, Yang, Bo, Chen, Weikai, Liu, Weixiao, Gao, Lin

