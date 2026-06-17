---
doc_type: short
full_text: sources/3477 - Confidence-Guided Multi-Scale Aggregation for Sparse-View High-Resolution 3D Gaussian Splatting.md
---

# 3477. Confidence-Guided Multi-Scale Aggregation for Sparse-View High-Resolution 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Confidence-Guided Multi-Scale Aggregation for Sparse-View High-Resolution 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Confidence-Guided_Multi-Scale_Aggregation_for_Sparse-View_High-Resolution_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Confidence-Guided_Multi-Scale_Aggregation_for_Sparse-View_High-Resolution_3D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Sparse-view 3D Gaussian Splatting (3DGS) reconstructs scenes using 3D Gaussians from sparse input
views. Yet, this method is prone to overfitting, which is exacerbated at higher resolutions as the
expanded dimensionality amplifies floating artifacts and reconstruction ambiguities. In this paper,
we present a systematic study of 3DGS under sparse-view conditions and varying input resolutions.
While prior work has overlooked resolution as a key factor in sparse-view performance, we identify
and quantify a trade-off: lower-resolution inputs facilitate stable global geometry reconstruction,
whereas higher-resolution inputs enable finer detail recovery but introduce high-frequency artifacts
and instability. Building on this insight, we further propose CAGS, a Confidence-Guided Multi-Scale
Aggregation that reconstructs scenes through a coarse-to-fine hierarchical optimization process. Our
approach employs a matching-based weighting aggregation strategy to anchor high-resolution
reconstructions to stabilize structural priors and filtering noise through cross-scale consistency,
and a multi-scale pseudo-view regularization to refine local details without amplifying noise.
Extensive experiments on the LLFF and Mip-NeRF360 datasets demonstrate that CAGS significantly
outperforms existing methods, particularly under demanding high-resolution conditions. Moreover, our
paradigm can be seamlessly integrated into other 3DGS-based pipelines, thereby extending the field
from low-resolution reconstructions to high-fidelity outputs under real-world sparse-view
constraints.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3477 - Confidence-Guided Multi-Scale Aggregation for Sparse-View High-Resolution 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Qinzheng, Liu, Zaychik, Lu, Lijing, Li, Zhihang

