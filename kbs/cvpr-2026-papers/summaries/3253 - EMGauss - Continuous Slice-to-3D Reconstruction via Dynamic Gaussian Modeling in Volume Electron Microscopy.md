---
doc_type: short
full_text: sources/3253 - EMGauss - Continuous Slice-to-3D Reconstruction via Dynamic Gaussian Modeling in Volume Electron Microscopy.md
---

# 3253. EMGauss: Continuous Slice-to-3D Reconstruction via Dynamic Gaussian Modeling in Volume Electron Microscopy

**Source type:** CVPR 2026 accepted paper
**Paper title:** EMGauss: Continuous Slice-to-3D Reconstruction via Dynamic Gaussian Modeling in Volume Electron Microscopy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_EMGauss_Continuous_Slice-to-3D_Reconstruction_via_Dynamic_Gaussian_Modeling_in_Volume_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_EMGauss_Continuous_Slice-to-3D_Reconstruction_via_Dynamic_Gaussian_Modeling_in_Volume_CVPR_2026_paper.pdf

## Abstract-backed summary

Volume electron microscopy (vEM) enables nanoscale 3D imaging of biological structures but remains
constrained by acquisition trade-offs, leading to anisotropic volumes with limited axial resolution.
Existing deep learning methods seek to restore isotropy by leveraging lateral priors; yet their
assumptions break down for morphologically anisotropic structures. We present **EMGauss**, a general
framework for 3D reconstruction from planar scanned 2D slices with applications in vEM, which
circumvents the inherent limitations of isotropy-based approaches. Our key innovation is to reframe
slice-to-3D reconstruction as a 3D dynamic scene rendering problem based on Gaussian splatting,
where the progression of axial slices is modeled as the temporal evolution of 2D Gaussian point
clouds. To enhance fidelity in data-sparse regimes, we incorporate a **Teacher-Student bootstrapping
mechanism** that uses high-confidence predictions on unobserved slices as pseudo-supervisory
signals. Compared with diffusion- and GAN-based reconstruction methods, EMGauss substantially
improves interpolation quality, enables continuous slice synthesis, and eliminates the need for
large-scale pretraining. Beyond vEM, it potentially provides a generalizable slice-to-3D solution
across diverse imaging domains.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3253 - EMGauss - Continuous Slice-to-3D Reconstruction via Dynamic Gaussian Modeling in Volume Electron Microscopy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Yumeng, Zhou, Zanwei, Zheng, Yekun, Liang, Chen, Wang, Yunbo, Yang, Xiaokang

