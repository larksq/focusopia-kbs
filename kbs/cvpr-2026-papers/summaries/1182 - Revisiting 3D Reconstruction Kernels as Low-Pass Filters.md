---
doc_type: short
full_text: sources/1182 - Revisiting 3D Reconstruction Kernels as Low-Pass Filters.md
---

# 1182. Revisiting 3D Reconstruction Kernels as Low-Pass Filters

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting 3D Reconstruction Kernels as Low-Pass Filters
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Revisiting_3D_Reconstruction_Kernels_as_Low-Pass_Filters_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Revisiting_3D_Reconstruction_Kernels_as_Low-Pass_Filters_CVPR_2026_paper.pdf

## Abstract-backed summary

3D reconstruction is to recover 3D signals from the sampled discrete 2D pixels, with the goal to
converge continuous 3D spaces.In this paper, we revisit 3D reconstruction from the perspective of
signal processing, identifying the periodic spectral extension induced by discrete sampling as the
fundamental challenge.Previous 3D reconstruction kernels, such as Gaussians, Exponential functions,
and Student's t distributions, serve as the low pass filters to isolate the baseband
spectrum.However, their unideal low-pass property results in the overlap of high-frequency
components with low-frequency components in the discrete-time signal's spectrum.To this end, we
introduce Jinc kernel with an instantaneous drop to zero magnitude exactly at the cutoff frequency,
which is corresponding to the ideal low pass filters.As Jinc kernel suffers from low decay speed in
the spatial domain, we further propose modulated kernels to strick an effective balance, and
achieves superior rendering performance by reconciling spatial efficiency and frequency-domain
fidelity.Experimental results have demonstrated the effectiveness of our Jinc and modulated kernels.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/1182 - Revisiting 3D Reconstruction Kernels as Low-Pass Filters]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shengjun, Chen, Min, Wei, Yibo, Dong, Mingyu, Duan, Yueqi

