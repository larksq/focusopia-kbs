---
doc_type: short
full_text: sources/2367 - Mesh4D - 4D Mesh Reconstruction and Tracking from Monocular Video.md
---

# 2367. Mesh4D: 4D Mesh Reconstruction and Tracking from Monocular Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mesh4D: 4D Mesh Reconstruction and Tracking from Monocular Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Mesh4D_4D_Mesh_Reconstruction_and_Tracking_from_Monocular_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Mesh4D_4D_Mesh_Reconstruction_and_Tracking_from_Monocular_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/2367 - Mesh4D - 4D Mesh Reconstruction and Tracking from Monocular Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Zeren, Zheng, Chuanxia, Laina, Iro, Larlus, Diane, Vedaldi, Andrea

