---
doc_type: short
full_text: sources/2602 - GP-4DGS - Probabilistic 4D Gaussian Splatting from Monocular Video via Variational Gaussian Processes.md
---

# 2602. GP-4DGS: Probabilistic 4D Gaussian Splatting from Monocular Video via Variational Gaussian Processes

**Source type:** CVPR 2026 accepted paper
**Paper title:** GP-4DGS: Probabilistic 4D Gaussian Splatting from Monocular Video via Variational Gaussian Processes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_GP-4DGS_Probabilistic_4D_Gaussian_Splatting_from_Monocular_Video_via_Variational_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_GP-4DGS_Probabilistic_4D_Gaussian_Splatting_from_Monocular_Video_via_Variational_CVPR_2026_paper.pdf

## Abstract-backed summary

We present GP-4DGS, a novel framework that integrates Gaussian Processes (GPs) into 4D Gaussian
Splatting (4DGS) for principled probabilistic modeling of dynamic scenes. While existing 4DGS
methods focus on deterministic reconstruction, they are inherently limited in capturing motion
ambiguity and lack mechanisms to assess prediction reliability. By leveraging the kernel-based
probabilistic nature of GPs, our approach introduces three key capabilities: (i) uncertainty
quantification for motion predictions, (ii) motion estimation for unobserved or sparsely sampled
regions, and (iii) temporal extrapolation beyond observed training frames. To scale GPs to the large
number of Gaussian primitives in 4DGS, we design spatio-temporal kernels that capture the
correlation structure of deformation fields and adopt variational Gaussian Processes with inducing
points for tractable inference. Our experiments show that GP-4DGS enhances reconstruction quality
while providing reliable uncertainty estimates that effectively identify regions of high motion
ambiguity. By addressing these challenges, our work takes a meaningful step toward bridging
probabilistic modeling and neural graphics.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2602 - GP-4DGS - Probabilistic 4D Gaussian Splatting from Monocular Video via Variational Gaussian Processes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Mijeong, Kim, Jungtaek, Han, Bohyung

