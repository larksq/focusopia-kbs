---
doc_type: short
full_text: sources/1845 - Physics-Consistent Diffusion for Efficient Fluid Super-Resolution via Multiscale Residual Correction.md
---

# 1845. Physics-Consistent Diffusion for Efficient Fluid Super-Resolution via Multiscale Residual Correction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Physics-Consistent Diffusion for Efficient Fluid Super-Resolution via Multiscale Residual Correction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Physics-Consistent_Diffusion_for_Efficient_Fluid_Super-Resolution_via_Multiscale_Residual_Correction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Physics-Consistent_Diffusion_for_Efficient_Fluid_Super-Resolution_via_Multiscale_Residual_Correction_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing image SR and generic diffusion models transfer poorly to fluid SR: they are
sampling-intensive, ignore physical constraints, and often yield spectral mismatch and spurious
divergence. We address fluid super-resolution (SR) with **ReMD** (**Re**sidual-**M**ultigrid
**D**iffusion), a physics-consistent diffusion framework. At each reverse step, ReMD performs a
**multigrid residual correction**: the update direction is obtained by coupling data consistency
with lightweight physics cues and then correcting the residual across scales; the multiscale
hierarchy is instantiated with a **multi-wavelet** basis to capture both large structures and fine
vortical details. This coarse-to-fine design accelerates convergence and preserves fine structures
while remaining equation-free. Across atmospheric and oceanic benchmarks, ReMD improves accuracy and
spectral fidelity, reduces divergence, and reaches comparable quality with markedly fewer sampling
steps than diffusion baselines. Our results show that enforcing physics consistency **inside** the
diffusion process via multigrid residual correction and multi-wavelet multiscale modeling is an
effective route to efficient fluid SR.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1845 - Physics-Consistent Diffusion for Efficient Fluid Super-Resolution via Multiscale Residual Correction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zhihao, Dong, Shengwei, Yi, Chuang, Gao, Junxuan, Lai, Zhilu, Liu, Zhiqiang, Wang, Wei, Zhang, Guangtao

