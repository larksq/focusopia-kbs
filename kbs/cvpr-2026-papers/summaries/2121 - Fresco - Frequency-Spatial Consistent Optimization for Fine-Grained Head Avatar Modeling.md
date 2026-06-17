---
doc_type: short
full_text: sources/2121 - Fresco - Frequency-Spatial Consistent Optimization for Fine-Grained Head Avatar Modeling.md
---

# 2121. Fresco: Frequency-Spatial Consistent Optimization for Fine-Grained Head Avatar Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fresco: Frequency-Spatial Consistent Optimization for Fine-Grained Head Avatar Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Fresco_Frequency-Spatial_Consistent_Optimization_for_Fine-Grained_Head_Avatar_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Fresco_Frequency-Spatial_Consistent_Optimization_for_Fine-Grained_Head_Avatar_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Fresco, a unified optimization pipeline designed to mitigate early over-sharpening, and
cross-view drifting in head avatar reconstruction. Fresco combines a Laplacian-pyramid-based
frequency curriculum with UV-space consistency regularization to progressively enhance
reconstruction quality. The optimization begins by stabilizing low-frequency appearance in the image
domain, which suppresses spurious details and promotes reliable convergence. As learning proceeds,
consistency across different viewpoints is reinforced through pixel-level alignment on shared UV
texture coordinates. Finally, high-frequency components are refined under explicit frequency-band
constraints, and seam boundary regularization is applied to preserve local continuity. By optimizing
in a frequency- and UV-aligned space, Fresco achieves robust convergence without pseudo
high-frequency artifacts and yields consistent, high-fidelity results across views. Experiments on
the NeRSemble dataset validate the effectiveness of our design, outperforming previous
state-of-the-art methods.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/human-avatar-reconstruction|Human Avatar Reconstruction]]
- [[concepts/human-avatars|Human Avatars]]

## Source note

- [[sources/2121 - Fresco - Frequency-Spatial Consistent Optimization for Fine-Grained Head Avatar Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shikun, Li, Yong, Wang, Yiqun, Ke, Qiuhong, Chen, Cunjian

