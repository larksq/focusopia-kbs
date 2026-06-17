---
doc_type: short
full_text: sources/4067 - CGHair - Compact Gaussian Hair Reconstruction with Card Clustering.md
---

# 4067. CGHair: Compact Gaussian Hair Reconstruction with Card Clustering

**Source type:** CVPR 2026 accepted paper
**Paper title:** CGHair: Compact Gaussian Hair Reconstruction with Card Clustering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_CGHair_Compact_Gaussian_Hair_Reconstruction_with_Card_Clustering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_CGHair_Compact_Gaussian_Hair_Reconstruction_with_Card_Clustering_CVPR_2026_paper.pdf

## Abstract-backed summary

We present a compact pipeline for high-fidelity hair reconstruction from multi-view images. While
recent 3D Gaussian Splatting (3DGS) methods achieve realistic results, they often require millions
of primitives, leading to high storage and rendering costs. Observing that hair exhibits structural
and visual similarities across a hairstyle, we cluster strands into representative hair cards and
group these into shared texture codebooks. Our approach integrates this structure with 3DGS
rendering, significantly reducing reconstruction time and storage while maintaining comparable
visual quality. In addition, we propose a generative prior accelerated method to reconstruct the
initial strand geometry from a set of images. Our experiments demonstrate a 4-fold reduction in
strand reconstruction time and achieve comparable rendering performance with over 200x lower memory
footprint.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]

## Source note

- [[sources/4067 - CGHair - Compact Gaussian Hair Reconstruction with Card Clustering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Haimin, Sarkar, Srinjay, Mosella-Montoro, Albert, Carrasco, Francisco Vicente, De la Torre, Fernando

