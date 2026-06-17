---
doc_type: short
full_text: sources/0211 - Dehallu3D - Hallucination-Mitigated 3D Generation from a Single Image via Cyclic View Consistency Refinement.md
---

# 0211. Dehallu3D: Hallucination-Mitigated 3D Generation from a Single Image via Cyclic View Consistency Refinement

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dehallu3D: Hallucination-Mitigated 3D Generation from a Single Image via Cyclic View Consistency Refinement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Dehallu3D_Hallucination-Mitigated_3D_Generation_from_a_Single_Image_via_Cyclic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Dehallu3D_Hallucination-Mitigated_3D_Generation_from_a_Single_Image_via_Cyclic_CVPR_2026_paper.pdf

## Abstract-backed summary

Large 3D reconstruction models have revolutionized the 3D content generation field, enabling broad
applications in virtual reality and gaming. Just like other large models, large 3D reconstruction
models suffer from hallucinations as well, introducing structural outliers (e.g., odd holes or
protrusions) that deviate from the input data. However, unlike other large models, hallucinations in
large 3D reconstruction models remain severely underexplored, leading to malformed 3D-printed
objects or insufficient immersion in virtual scenes. Such hallucinations majorly originate from that
existing methods reconstruct 3D content from sparsely generated multi-view images which suffer from
large viewpoint gaps and discontinuities. To mitigate hallucinations by eliminating the outliers, we
propose Dehallu3D for 3D mesh generation. Our key idea is to design a balanced multi-view continuity
constraint to enforce smooth transitions across dense intermediate viewpoints, while avoiding
over-smoothing that could erase sharp geometric features. Therefore, Dehallu3D employs a
plug-and-play optimization module with two key constraints: (i) adjacent consistency to ensure
geometric continuity across views, and (ii) adaptive smoothness to retain fine details. We further
propose the Outlier Risk Measure (ORM) metric to quantify geometric fidelity in 3D generation from
the perspective of outliers. Extensive experiments show that Dehallu3D achieves high-fidelity 3D
generation by effectively preserving structural details while removing hallucinated outliers.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/0211 - Dehallu3D - Hallucination-Mitigated 3D Generation from a Single Image via Cyclic View Consistency Refinement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xiwen, Zhang, Shichao, Wang, Ruowei, Li, Mao, Zhou, Chenyu, Zhou, Ji-Zhe, Zhao, Qijun, Zhang, Hailun

