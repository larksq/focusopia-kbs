---
doc_type: short
full_text: sources/2126 - Curvature-Aware Captioning - Leveraging Geodesic Attention for 3D Scene Understanding.md
---

# 2126. Curvature-Aware Captioning: Leveraging Geodesic Attention for 3D Scene Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Curvature-Aware Captioning: Leveraging Geodesic Attention for 3D Scene Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Curvature-Aware_Captioning_Leveraging_Geodesic_Attention_for_3D_Scene_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Curvature-Aware_Captioning_Leveraging_Geodesic_Attention_for_3D_Scene_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate 3D scene description is fundamental to robotic navigation and augmented reality, yet
current dense captioning methods face significant limitations in processing sparse point cloud
data.Existing approaches that apply Euclidean embedding spaces struggle to simultaneously preserve
fine-grained local geometric details and model exponentially growing global semantic hierarchies,
leading to either inaccurate localization or disjointed, shallow scene descriptions.In this work, we
propose a novel Curvature-Aware Captioning framework, integrating novel non-Euclidean geodesic
attention mechanisms, to resolve the localization-contextualization conflict. Specifically,
self-attention within Oblique space enforces dimensional homogeneity while establishing long-range
dependencies. Bidirectional geodesic cross-attention within Lorentz space models hierarchical
semantic relationships across scene instances, enabling simultaneous precision in object
localization and coherence in scene descriptions.Theoretical analysis confirms that the curvature
complementarity between the Oblique manifold and Lorentz hyperboloid resolves the
Euclidean-hyperbolic conflict, ensuring feature stability via isotropic optimization while
preserving inherent hierarchical relationships.Extensive experiments on ScanRefer and Nr3D
benchmarks demonstrate state-of-the-art performance, with significant gains in both localization
accuracy and descriptive richness.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2126 - Curvature-Aware Captioning - Leveraging Geodesic Attention for 3D Scene Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Ziyao, Liu, Yingjie, Yangrui, Zhang, Chen, Mingsong, Tang, Xuan, Wei, Xian

