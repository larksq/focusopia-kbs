---
doc_type: short
full_text: sources/1877 - EfficientMonoHair - Fast Strand-Level Reconstruction from Monocular Video via Multi-View Direction Fusion.md
---

# 1877. EfficientMonoHair: Fast Strand-Level Reconstruction from Monocular Video via Multi-View Direction Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** EfficientMonoHair: Fast Strand-Level Reconstruction from Monocular Video via Multi-View Direction Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_EfficientMonoHair_Fast_Strand-Level_Reconstruction_from_Monocular_Video_via_Multi-View_Direction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_EfficientMonoHair_Fast_Strand-Level_Reconstruction_from_Monocular_Video_via_Multi-View_Direction_CVPR_2026_paper.pdf

## Abstract-backed summary

Strand-level hair geometry reconstruction is a fundamental problem in virtual human modeling and the
digitization of hairstyles. However, existing methods still suffer from a significant trade-off
between accuracy and efficiency. Implicit neural representations can capture the global hair shape
but often fail to preserve fine-grained strand details, while explicit optimization-based approaches
achieve high-fidelity reconstructions at the cost of heavy computation and poor scalability. To
address this issue, we propose EfficientMonoHair, a fast and accurate framework that combines the
implicit neural network with multi-view geometric fusion for strand-level reconstruction from
monocular video. Our method introduces a fusion-patch-based multi-view optimization that reduces the
number of optimization iterations for point cloud direction, as well as a novel parallel
hair-growing strategy that relaxes voxel occupancy constraints, allowing large-scale strand tracing
to remain stable and robust even under inaccurate or noisy orientation fields. Extensive experiments
on representative real-world hairstyles demonstrate that our method can robustly reconstruct
high-fidelity strand geometries with accuracy. On synthetic benchmarks, our method achieves
reconstruction quality comparable to state-of-the-art methods, while improving runtime efficiency by
nearly an order of magnitude.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1877 - EfficientMonoHair - Fast Strand-Level Reconstruction from Monocular Video via Multi-View Direction Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Da, Engel, Dominik, Luo, Deng, Viola, Ivan

