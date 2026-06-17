---
doc_type: short
full_text: sources/1836 - LaRP - Efficient Multi-View Inpainting with Latent Reprojection Priors.md
---

# 1836. LaRP: Efficient Multi-View Inpainting with Latent Reprojection Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** LaRP: Efficient Multi-View Inpainting with Latent Reprojection Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_LaRP_Efficient_Multi-View_Inpainting_with_Latent_Reprojection_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_LaRP_Efficient_Multi-View_Inpainting_with_Latent_Reprojection_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

The task of multi-view inpainting necessitates 3D consistency in the inpainted images. Most prior
methods first employ single-view 2D inpainting and then enforce multi-view consistency in a post-hoc
3D optimization stage, which leads to undesirable artifacts and lengthy optimization times. The
existing single-stage method, MVInpainter, uses video priors and is pose-free, making it less
suitable for inputs beyond video sequences. In this paper, we propose a framework that trains an
inpainting model to condition on the explicit and reliable multi-view correspondences from a 3D
foundation model. Central to our framework is a cross-view conditioning architecture, LaRP,
carefully designed to utilize both the generative prior of a pretrained diffusion inpainting model
and the reprojected cross-view appearance latents. We additionally propose a scalable data pipeline
for stable training of LaRP. Extensive experiments demonstrate that LaRP outperforms prior methods
in 3D consistency and novel view synthesis quality competitive with the state-of-the-art, while
being 50x faster.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1836 - LaRP - Efficient Multi-View Inpainting with Latent Reprojection Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Gaoyang, Liu, Xinguo

