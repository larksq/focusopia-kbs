---
doc_type: source
venue: CVPR 2026
paper_index: 1707
---

# 1707. Part$^{2}$GS: Part-aware Modeling of Articulated Objects using 3D Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Part2GS_Part-aware_Modeling_of_Articulated_Objects_using_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Part2GS_Part-aware_Modeling_of_Articulated_Objects_using_3D_Gaussian_Splatting_CVPR_2026_paper.pdf
- Authors: Yu, Tianjiao, Shah, Vedant, Wahed, Muntasir, Shen, Ying, Nguyen, Kiet A., Lourentzou, Ismini
- Local PDF: not downloaded

## Linked summary

- [[summaries/1707 - Part$^{2}$GS - Part-aware Modeling of Articulated Objects using 3D Gaussian Splatting]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Abstract

Articulated objects are common in the real world, yet modeling their structure and motion remains a
challenging task for 3D reconstruction methods. In this work, we introduce Part^ 2 GS, a novel
framework for modeling articulated digital twins of multi-part objects with high-fidelity geometry
and physically consistent articulation. Part^ 2 GS leverages a part-aware 3D Gaussian representation
that encodes articulated components with learnable attributes, enabling structured, disentangled
transformations that preserve high-fidelity geometry. To ensure physically consistent motion, we
propose a motion-aware canonical representation guided by physics-based constraints, including
contact enforcement, velocity consistency, and vector-field alignment. Furthermore, we introduce a
field of repel points to prevent part collisions and maintain stable articulation paths,
significantly improving motion coherence over baselines. Extensive evaluations on both synthetic and
real-world datasets show that Part^ 2 GS consistently outperforms state-of-the-art methods by up to
10xin Chamfer Distance for movable parts.

