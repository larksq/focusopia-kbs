---
doc_type: short
full_text: sources/1484 - GeoRelight - Learning Joint Geometrical Relighting and Reconstruction with Flexible Multi-Modal Diffusion Transformers.md
---

# 1484. GeoRelight: Learning Joint Geometrical Relighting and Reconstruction with Flexible Multi-Modal Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoRelight: Learning Joint Geometrical Relighting and Reconstruction with Flexible Multi-Modal Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_GeoRelight_Learning_Joint_Geometrical_Relighting_and_Reconstruction_with_Flexible_Multi-Modal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_GeoRelight_Learning_Joint_Geometrical_Relighting_and_Reconstruction_with_Flexible_Multi-Modal_CVPR_2026_paper.pdf

## Abstract-backed summary

Relighting a person from a single photo is an attractive but ill-posed task, as a 2D image
ambiguously entangles 3D geometry, intrinsic appearance, and illumination. Current methods either
use sequential pipelines that suffer from error accumulation, or they do not explicitly leverage 3D
geometry during relighting, which limits physical consistency. Since relighting and estimation of 3D
geometry are mutually beneficial tasks, we propose a unified Multi-Modal Diffusion Transformer (DiT)
that jointly solves for both: GeoRelight. We make this possible through two key technical
contributions: isotropic NDC-Orthographic Depth (iNOD), a distortion-free 3D representation
compatible with latent diffusion models; and a strategic mixed-data training method that combines
synthetic and auto-labeled real data. By solving geometry and relighting jointly, GeoRelight
achieves state-of-the-art results in photorealistic relighting with physically-consistent shadows,
as well as high-fidelity 3D reconstruction and intrinsic estimation from a single image. Project
page: https://yuxuan-xue.com/georelight

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/1484 - GeoRelight - Learning Joint Geometrical Relighting and Reconstruction with Flexible Multi-Modal Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Yuxuan, Liang, Ruofan, Zakharov, Egor, Bagautdinov, Timur, Cao, Chen, Nam, Giljoo, Saito, Shunsuke, Pons-Moll, Gerard, Romero, Javier

