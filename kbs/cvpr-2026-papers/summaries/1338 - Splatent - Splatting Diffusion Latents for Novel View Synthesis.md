---
doc_type: short
full_text: sources/1338 - Splatent - Splatting Diffusion Latents for Novel View Synthesis.md
---

# 1338. Splatent: Splatting Diffusion Latents for Novel View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Splatent: Splatting Diffusion Latents for Novel View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hirschorn_Splatent_Splatting_Diffusion_Latents_for_Novel_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hirschorn_Splatent_Splatting_Diffusion_Latents_for_Novel_View_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Radiance field representations have recently been explored in the latent space of VAEs that are
commonly used by diffusion models. This direction offers efficient rendering and seamless
integration with diffusion-based pipelines. However, these methods face a fundamental limitation:
The VAE latent space lacks multi-view consistency, leading to blurred textures and missing details
during 3D reconstruction. Existing approaches attempt to address this by fine-tuning the VAE, at the
cost of reconstruction quality, or by relying on pre-trained diffusion models to recover
fine-grained details, at the risk of some hallucinations. We present Splatent, a diffusion-based
enhancement framework designed to operate on top of 3D Gaussian Splatting (3DGS) in the latent space
of VAEs. Our key insight departs from the conventional 3D-centric view: rather than reconstructing
fine-grained details in 3D space, we recover them in 2D from input views through multi-view
attention mechanisms. This approach preserves the reconstruction quality of pretrained VAEs while
achieving faithful detail recovery.Evaluated across multiple benchmarks, Splatent establishes a new
state-of-the-art for VAE latent radiance field reconstruction. We further demonstrate that
integrating our method with existing feed-forward frameworks, consistently improves detail
preservation, opening new possibilities for high-quality sparse-view 3D reconstruction. Code is
available on our project page.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]

## Source note

- [[sources/1338 - Splatent - Splatting Diffusion Latents for Novel View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hirschorn, Or, Sela, Omer, Huberman-Spiegelglas, Inbar, Efrat, Netalee, Alshan, Eli, Ideses, Ianir, Devernay, Frederic, Zvik, Yochai, Fritz, Lior

