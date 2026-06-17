---
doc_type: short
full_text: sources/1669 - DBMSolver - A Training-free Diffusion Bridge Sampler for High-Quality Image-to-Image Translation.md
---

# 1669. DBMSolver: A Training-free Diffusion Bridge Sampler for High-Quality Image-to-Image Translation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DBMSolver: A Training-free Diffusion Bridge Sampler for High-Quality Image-to-Image Translation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Venugopal_DBMSolver_A_Training-free_Diffusion_Bridge_Sampler_for_High-Quality_Image-to-Image_Translation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Venugopal_DBMSolver_A_Training-free_Diffusion_Bridge_Sampler_for_High-Quality_Image-to-Image_Translation_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based image-to-image (I2I) translation excels in high-fidelity generation but suffers from
slow sampling in state-of-the-art Diffusion Bridge Models (DBMs), often requiring dozens of function
evaluations (NFEs). We introduce DBMSolver, a training-free sampler that exploits the semi-linear
structure of DBM's underlying SDE and ODE via exponential integrators, yielding highly-efficient
1st- and 2nd-order solutions. This reduces NFEs by up to 5X while boosting quality (e.g., FID drops
53% on DIODE at 20 NFEs vs. 2nd-order baseline). Experiments on inpainting, stylization, and
semantics-to-image tasks across resolutions up to 256x256 show DBMSolver sets new SOTA
efficiency-quality tradeoffs, enabling real-world applicability. Our code is publicly available at
https://github.com/snumprlab/dbmsolver.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1669 - DBMSolver - A Training-free Diffusion Bridge Sampler for High-Quality Image-to-Image Translation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Venugopal, Sankarshana, Mostafavi, Mohammad, Choi, Jonghyun

