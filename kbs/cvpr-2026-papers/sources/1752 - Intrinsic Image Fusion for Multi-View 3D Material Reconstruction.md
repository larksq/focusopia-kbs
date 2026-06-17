---
doc_type: source
venue: CVPR 2026
paper_index: 1752
---

# 1752. Intrinsic Image Fusion for Multi-View 3D Material Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kocsis_Intrinsic_Image_Fusion_for_Multi-View_3D_Material_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kocsis_Intrinsic_Image_Fusion_for_Multi-View_3D_Material_Reconstruction_CVPR_2026_paper.pdf
- Authors: Kocsis, Peter, Höllein, Lukas, Nießner, Matthias
- Local PDF: not downloaded

## Linked summary

- [[summaries/1752 - Intrinsic Image Fusion for Multi-View 3D Material Reconstruction]]

## Concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/material-reconstruction|Material Reconstruction]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

We introduce Intrinsic Image Fusion, a method that reconstructs high-quality physically based
materials from multi-view images.Material reconstruction is highly underconstrained and typically
relies on analysis-by-synthesis, which requires expensive and noisy path tracing. To better
constrain the optimization, we incorporate single-view priors into the reconstruction process. We
leverage a diffusion-based material estimator that produces multiple, but often inconsistent,
candidate decompositions per view.To reduce the inconsistency, we fit an explicit low-dimensional
parametric function to the predictions.We then propose a robust optimization framework using soft
per-view prediction selection together with confidence-based soft multi-view inlier set to fuse the
most consistent predictions of the most confident views into a consistent parametric material space.
Finally, we use inverse path tracing to optimize for the low-dimensional parameters. Our results
outperform state-of-the-art methods in material disentanglement on both synthetic and real scenes,
producing sharp and clean reconstructions suitable for high-quality relighting.

