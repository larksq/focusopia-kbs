---
doc_type: short
full_text: sources/1911 - 3M-TI - High-Quality Mobile Thermal Imaging via Calibration-free Multi-Camera Cross-Modal Diffusion.md
---

# 1911. 3M-TI: High-Quality Mobile Thermal Imaging via Calibration-free Multi-Camera Cross-Modal Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3M-TI: High-Quality Mobile Thermal Imaging via Calibration-free Multi-Camera Cross-Modal Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_3M-TI_High-Quality_Mobile_Thermal_Imaging_via_Calibration-free_Multi-Camera_Cross-Modal_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_3M-TI_High-Quality_Mobile_Thermal_Imaging_via_Calibration-free_Multi-Camera_Cross-Modal_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

The miniaturization of thermal sensors for mobile platforms inherently limits their spatial
resolution and textural fidelity, leading to blurry and less informative images. Existing thermal
super-resolution (SR) methods can be grouped into single-image and RGB-guided approaches: the former
struggles to recover fine structures from limited information, while the latter relies on accurate
and laborious cross-camera calibration, which hinders practical deployment and robustness. Here, we
propose 3M-TI, a calibration-free Multi-camera cross-Modality diffusion framework for Mobile Thermal
Imaging. At its core, 3M-TI integrates a cross-modal self-attention module (CSM) into the diffusion
UNet, replacing the original self-attention layers to adaptively align thermal and RGB features
throughout the denoising process, without requiring explicit camera calibration. This design enables
the diffusion network to leverage its generative prior to enhance spatial resolution, structural
fidelity, and texture detail in the super-resolved thermal images. Extensive evaluations on
real-world mobile thermal cameras and public benchmarks validate our superior performance, achieving
state-of-the-art results in both visual quality and quantitative metrics. More importantly, the
thermal images enhanced by 3M-TI lead to substantial gains in critical downstream tasks like object
detection and segmentation, underscoring its practical value for robust mobile thermal perception
systems.

## Key concepts

- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/1911 - 3M-TI - High-Quality Mobile Thermal Imaging via Calibration-free Multi-Camera Cross-Modal Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Minchong, Yuan, Xiaoyun, Wan, Junzhe, Zhang, Jianing, Zhang, Jun

