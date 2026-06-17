---
doc_type: short
full_text: sources/0393 - Neural Field-Based 3D Surface Reconstruction of Microstructures from Multi-Detector Signals in Scanning Electron Microscopy.md
---

# 0393. Neural Field-Based 3D Surface Reconstruction of Microstructures from Multi-Detector Signals in Scanning Electron Microscopy

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neural Field-Based 3D Surface Reconstruction of Microstructures from Multi-Detector Signals in Scanning Electron Microscopy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Neural_Field-Based_3D_Surface_Reconstruction_of_Microstructures_from_Multi-Detector_Signals_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Neural_Field-Based_3D_Surface_Reconstruction_of_Microstructures_from_Multi-Detector_Signals_CVPR_2026_paper.pdf

## Abstract-backed summary

The 3D characterization of microstructures is crucial for understanding and designing functional
materials. However, the scanning electron microscope (SEM), widely used in scientific research,
captures only 2D electron intensity distributions. Existing SEM 3D reconstruction methods struggle
with textureless regions, shadowing artifacts, and calibration dependencies, whereas advanced
learning-based approaches fail to generalize to microscopic SEM domains due to the lack of physical
priors and domain-specific data. We introduce NFH-SEM, a neural field-based hybrid framework that
reconstructs high-fidelity 3D surfaces from multi-view, multi-detector SEM images. NFH-SEM
integrates coarse multi-view geometry with photometric stereo cues from detector signals through a
continuous neural field, incorporating a learnable forward model that embeds SEM imaging physics for
self-calibrated, shadow-robust reconstruction. NFH-SEM achieves precise recovery across diverse
specimens, revealing 478 nm layered features in two-photon lithography samples, 782 nm surface
textures on pollen grains, and 1.559 mm fracture steps on silicon carbide particles, demonstrating
its accuracy and broad applicability. Our code and real-world dataset are available at
https://github.com/zju3dv/NFH-SEM.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/0393 - Neural Field-Based 3D Surface Reconstruction of Microstructures from Multi-Detector Signals in Scanning Electron Microscopy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Shuo, Li, Yijin, Zheng, Xi, Zhang, Guofeng

