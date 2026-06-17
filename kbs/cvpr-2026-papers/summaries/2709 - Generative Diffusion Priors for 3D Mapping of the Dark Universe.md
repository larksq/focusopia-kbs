---
doc_type: short
full_text: sources/2709 - Generative Diffusion Priors for 3D Mapping of the Dark Universe.md
---

# 2709. Generative Diffusion Priors for 3D Mapping of the Dark Universe

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generative Diffusion Priors for 3D Mapping of the Dark Universe
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Generative_Diffusion_Priors_for_3D_Mapping_of_the_Dark_Universe_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Generative_Diffusion_Priors_for_3D_Mapping_of_the_Dark_Universe_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing the three-dimensional distribution of dark matter from weak-lensing observations is a
central but highly ill-posed inverse problem in cosmology. Unlike standard 3D reconstruction with
multiple viewpoints, we observe the universe from a single line of sight, through noisy shape
distortions of galaxies with uncertain distances, so meaningful recovery of the 3D matter field
requires strong prior assumptions. Existing methods either produce point estimates with handcrafted
priors or use neural ensembles for approximate Bayesian uncertainty, and struggle to capture the
non-Gaussian, filamentary structure of the cosmic web. With the advent of new high-resolution
cosmological simulations, we now have an alternative source of prior knowledge that captures the
nonlinear statistics of structure formation with far greater fidelity than analytic prescriptions.
We leverage these simulations to build a new dataset \texttt Conicus3D , which enables us to learn a
data-driven diffusion-model prior capturing the full 3D distribution of dark matter structure across
cosmic time. Building on recent plug-and-play approaches, we modify a diffusion-based posterior
sampling scheme to the 3D weak-lensing setting, combining the learned prior with a differentiable
physical forward model. On realistic simulations targeting a modern weak lensing survey, our
approach yields substantially improved 2D and 3D reconstruction accuracy over baseline methods.
Moreover, it produces posterior samples whose statistics closely track the underlying simulations,
while remaining robust to moderate shifts in cosmology.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/slam|SLAM]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2709 - Generative Diffusion Priors for 3D Mapping of the Dark Universe]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Brandon, Scognamiglio, Diana, Doré, Olivier, Bouman, Katherine L.

