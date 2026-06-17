---
doc_type: short
full_text: sources/1208 - Eulerian Gaussian Splatting using Hashed Probability Pyramids.md
---

# 1208. Eulerian Gaussian Splatting using Hashed Probability Pyramids

**Source type:** CVPR 2026 accepted paper
**Paper title:** Eulerian Gaussian Splatting using Hashed Probability Pyramids
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Polansky_Eulerian_Gaussian_Splatting_using_Hashed_Probability_Pyramids_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Polansky_Eulerian_Gaussian_Splatting_using_Hashed_Probability_Pyramids_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce a probabilistic splat-based radiance field framework that retains the fast
rasterization and test-time efficiency of 3D Gaussian Splatting (3DGS) while replacing heuristic
primitive manipulation with gradient-based optimization of a volumetric probability density. Rather
than relocating, splitting, or culling Gaussians via hand-tuned densification (e.g., ADC), we treat
primitive locations as samples drawn from a persistent, learnable density. We instantiate this
density with a novel, memory-efficient multi-scale hierarchical grid that enables end-to-end
gradient-based control over primitive population density. To stabilize stochastic training, we
derive an unbiased gradient estimator with control variates that markedly reduces variance. By
allowing probability mass to flow to where the loss demands, our method eliminates brittle priors
and naturally explores the volume, achieving state-of-the-art reconstruction quality on mip-NeRF 360
while preserving 3DGS-level rendering speed.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1208 - Eulerian Gaussian Splatting using Hashed Probability Pyramids]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Polansky, Mia Gaia, Kopanas, George, Garbin, Stephan, Zickler, Todd, Verbin, Dor

