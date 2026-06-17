---
doc_type: source
venue: CVPR 2026
paper_index: 2367
---

# 2367. Mesh4D: 4D Mesh Reconstruction and Tracking from Monocular Video

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Mesh4D_4D_Mesh_Reconstruction_and_Tracking_from_Monocular_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Mesh4D_4D_Mesh_Reconstruction_and_Tracking_from_Monocular_Video_CVPR_2026_paper.pdf
- Authors: Jiang, Zeren, Zheng, Chuanxia, Laina, Iro, Larlus, Diane, Vedaldi, Andrea
- Local PDF: not downloaded

## Linked summary

- [[summaries/2367 - Mesh4D - 4D Mesh Reconstruction and Tracking from Monocular Video]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Abstract

We propose Mesh4D, a feed-forward model for monocular 4D mesh reconstruction. Given a monocular
video of a dynamic object, our model reconstructs the object's complete 3D shape and motion,
represented as a deformation field. Our key contribution is a compact latent space that encodes the
entire animation sequence. This latent space is learned by an autoencoder that, during training, is
guided by the skeletal structure of the training objects, providing strong priors on plausible
deformations. Crucially, skeletal information is not required at inference time. The encoder employs
spatio-temporal attention, yielding a more stable representation of the object's overall
deformation. Building on this representation, we train a latent diffusion model that, conditioned on
the input video and the mesh reconstructed from the first frame, predicts the full animation in one
shot. We evaluate Mesh4D on reconstruction and novel view synthesis benchmarks, outperforming prior
methods in recovering accurate 3D shape and deformation.

