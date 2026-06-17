---
doc_type: short
full_text: sources/1837 - Geometry-Aware Cross-Modal Graph Alignment for Referring Segmentation in 3D Gaussian Splatting.md
---

# 1837. Geometry-Aware Cross-Modal Graph Alignment for Referring Segmentation in 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Geometry-Aware Cross-Modal Graph Alignment for Referring Segmentation in 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tao_Geometry-Aware_Cross-Modal_Graph_Alignment_for_Referring_Segmentation_in_3D_Gaussian_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tao_Geometry-Aware_Cross-Modal_Graph_Alignment_for_Referring_Segmentation_in_3D_Gaussian_CVPR_2026_paper.pdf

## Abstract-backed summary

Referring 3D segmentation seeks to localize and segment target objects in a 3D scene given a
natural-language query, requiring joint reasoning over geometric structures and linguistic cues.
Although recent progress using 3D Gaussian Splatting (3DGS) has improved rendering quality, existing
methods still struggle to spatially ground textual references due to two fundamental limitations:
(1) language encoders provide no explicit positional priors, weakening geometric relation modeling;
and (2) cross-modal attention is self-reinforcing, causing spatial errors to propagate through the
Gaussian field once misalignment occurs. To address this, we propose GeoCGA, a geometry-aware
cross-modal graph alignment framework that bridges linguistic semantics with the 3DGS
representation. GeoCGA introduces position-aware prompt expansion to build a semantic-spatial graph
capturing relational structure in text, and constructs a Gaussian-based geometric graph encoding 3D
topology. A cross-modal alignment module enforces geometric consistency between the two graphs,
enabling stable and spatially grounded correspondence across views. GeoCGA consistently outperforms
prior state-of-the-art methods, yielding relative mIoU improvements of 20.8% on Ref-LERF, 5.7% on
LERF-OVS, and 1.0% on 3D-OVS.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-scene-segmentation|3D Scene Segmentation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/referring-segmentation|Referring Segmentation]]

## Source note

- [[sources/1837 - Geometry-Aware Cross-Modal Graph Alignment for Referring Segmentation in 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tao, Yuwen, Zhou, Kanglei, Li, Chang, Wang, Liyuan

