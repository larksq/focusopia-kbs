---
doc_type: short
full_text: sources/3757 - GM-R^2 - Generative Matching Learning for Unsupervised Geometric Representation and Registration.md
---

# 3757. GM-R^2: Generative Matching Learning for Unsupervised Geometric Representation and Registration

**Source type:** CVPR 2026 accepted paper
**Paper title:** GM-R^2: Generative Matching Learning for Unsupervised Geometric Representation and Registration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_GM-R2_Generative_Matching_Learning_for_Unsupervised_Geometric_Representation_and_Registration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_GM-R2_Generative_Matching_Learning_for_Unsupervised_Geometric_Representation_and_Registration_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper proposes GM-R^2, a novel Generative Matching Learning framework for unsupervised
geometric descriptor learning and correspondence matching. By reformulating descriptor learning as
geometry-conditioned cross-view image generation, GM-R^2 leverages the proxy supervisory signal from
structurally aligned view synthesis to implicitly enforce feature consistency across correspondence,
enabling robust 3D matching. To instantiate GM-R^2, we introduce Denoising-Agnostic Coupled
ControlNet conditioned on depth maps as the required geometry-conditioned cross-view generator. It
effectively extends the single-view generation of naive ControlNet to the cross-view via coupled
depth-map input design and further remove the latent noise dependency to support geometry-only
inference (expected by 3D matching). Moreover, we present Zoomable Equirectangular Projection for
intrinsics-free point cloud-to-depth mapping that adaptively zooms into the angular region occupies
by the narrow-FOV input for dense range-map acquisition. Extensive experiments on 3DMatch and
ScanNet datasets verify the superior precision of our GM-R^2, even surpassing supervised methods.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Source note

- [[sources/3757 - GM-R^2 - Generative Matching Learning for Unsupervised Geometric Representation and Registration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Haobo, Yu, Liang, Zheng, Jianmin

