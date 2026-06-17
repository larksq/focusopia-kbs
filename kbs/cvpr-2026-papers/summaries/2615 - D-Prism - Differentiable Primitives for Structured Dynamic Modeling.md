---
doc_type: short
full_text: sources/2615 - D-Prism - Differentiable Primitives for Structured Dynamic Modeling.md
---

# 2615. D-Prism: Differentiable Primitives for Structured Dynamic Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** D-Prism: Differentiable Primitives for Structured Dynamic Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_D-Prism_Differentiable_Primitives_for_Structured_Dynamic_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_D-Prism_Differentiable_Primitives_for_Structured_Dynamic_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Capturing both geometry and rigid motion for structured dynamic objects, like multi-part assemblies
or jointed mechanisms, remains a key challenge. Existing dynamic methods, such as deformable meshes
or 3DGS, rely on unstructured representations and fail to jointly model suitable geometry and
articulated motion. Primitive-based methods excel at structured static scenes, but their dynamic
potential is still unexplored. We propose D-Prism, the first framework to achieve high-fidelity
structured dynamic modeling by extending differentiable primitives to the dynamic
domain.Specifically, we bind 3DGS to primitive surfaces, leveraging their respective strengths in
appearance and geometry. We introduce a deformation network to control primitive motion, ensuring it
accurately matches the object's movement. Furthermore, we design a novel adaptive control strategy
to dynamically adjust primitive counts, better matching objects' true spatial footprint.Experiments
confirm that our method excels at structured dynamic modeling, providing both structured geometry
and precise motion tracking. Project page: https://zju3dv.github.io/d-prism/.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2615 - D-Prism - Differentiable Primitives for Structured Dynamic Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Xingyuan, Li, Yijin, Zeng, Chong, Ming, Yuhang, Bao, Hujun, Zhang, Guofeng

