---
doc_type: short
full_text: sources/2371 - MV-RoMa - From Pairwise Matching into Multi-View Track Reconstruction.md
---

# 2371. MV-RoMa: From Pairwise Matching into Multi-View Track Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** MV-RoMa: From Pairwise Matching into Multi-View Track Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_MV-RoMa_From_Pairwise_Matching_into_Multi-View_Track_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_MV-RoMa_From_Pairwise_Matching_into_Multi-View_Track_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Establishing consistent correspondences across images is essential for 3D vision tasks such as
structure-from-motion (SfM), yet most existing matchers operate in a pairwise manner, often
producing fragmented and geometrically inconsistent tracks when their predictions are chained across
views. We propose MV-RoMa, a multi-view dense matching model that jointly estimates dense
correspondences from a source image to multiple co-visible targets. Specifically, we design an
efficient model architecture which avoids high computational cost of full cross-attention for
multi-view feature interaction: (i) multi-view encoder that leverages pair-wise matching results as
a geometric prior, and (ii) multi-view matching refiner that refines correspondences using
pixel-wise attention. Additionally, we propose a post-processing strategy that integrates our
model's consistent multi-view correspondences as high-quality tracks for SfM. Across diverse and
challenging benchmarks, MV-RoMa produces more reliable correspondences and substantially denser,
more accurate 3D reconstructions than existing sparse and dense matching methods.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2371 - MV-RoMa - From Pairwise Matching into Multi-View Track Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Jongmin, Kang, Seungyeop, Yoo, Sungjoo

