---
doc_type: short
full_text: sources/1101 - PoInit-of-View - Poisoning Initialization of Views Transfers Across Multiple 3D Reconstruction Systems.md
---

# 1101. PoInit-of-View: Poisoning Initialization of Views Transfers Across Multiple 3D Reconstruction Systems

**Source type:** CVPR 2026 accepted paper
**Paper title:** PoInit-of-View: Poisoning Initialization of Views Transfers Across Multiple 3D Reconstruction Systems
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_PoInit-of-View_Poisoning_Initialization_of_Views_Transfers_Across_Multiple_3D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_PoInit-of-View_Poisoning_Initialization_of_Views_Transfers_Across_Multiple_3D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Poisoning input views of 3D reconstruction systems has been recently studied. However, existing
studies simply backpropagate adversarial gradients through the 3D reconstruction pipeline as a
whole, without uncovering the new vulnerability rooted in specific modules of the pipeline. In this
paper, we argue that structure-from-motion (SfM), as the geometric core of many widely used
reconstruction systems, can be targeted to achieve strong poisoning effects. To this end, we propose
PoInit-of-View, which optimizes adversarial perturbations to intentionally introduce cross-view
gradient inconsistencies at projections of corresponding 3D points. These inconsistencies disrupt
keypoint detection and feature matching, thereby corrupting pose estimation and triangulation within
SfM and eventually resulting in low-quality rendered views. We also provide a theoretical analysis
connecting cross-view inconsistency to correspondence collapse. Experimental results demonstrate the
effectiveness of PoInit-of-View on diverse 3D reconstruction systems and datasets, surpassing the
single-view-based method by 25.1% percent in PSNR and 16.5% percent in SSIM in black-box transfer
settings, such as 3DGS to NeRF.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1101 - PoInit-of-View - Poisoning Initialization of Views Transfers Across Multiple 3D Reconstruction Systems]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Weijie, Xing, Songlong, Zhao, Zhengyu, Sebe, Nicu, Lepri, Bruno

