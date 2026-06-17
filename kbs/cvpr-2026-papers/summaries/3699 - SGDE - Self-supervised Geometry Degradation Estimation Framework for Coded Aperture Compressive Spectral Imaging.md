---
doc_type: short
full_text: sources/3699 - SGDE - Self-supervised Geometry Degradation Estimation Framework for Coded Aperture Compressive Spectral Imaging.md
---

# 3699. SGDE: Self-supervised Geometry Degradation Estimation Framework for Coded Aperture Compressive Spectral Imaging

**Source type:** CVPR 2026 accepted paper
**Paper title:** SGDE: Self-supervised Geometry Degradation Estimation Framework for Coded Aperture Compressive Spectral Imaging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_SGDE_Self-supervised_Geometry_Degradation_Estimation_Framework_for_Coded_Aperture_Compressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_SGDE_Self-supervised_Geometry_Degradation_Estimation_Framework_for_Coded_Aperture_Compressive_CVPR_2026_paper.pdf

## Abstract-backed summary

Coded Aperture Snapshot Spectral Imaging (CASSI) has emerged as a prominent technique for efficient
hyperspectral imaging. However, the tight coupling between physical encoding and computational
decoding makes CASSI highly sensitive to slight hardware misalignments, which can significantly
degrade reconstruction quality. Existing methods either assume ideal imaging conditions or rely on
offline calibration, making them vulnerable to dynamic perturbations, such as thermal expansion and
mechanical vibrations, which cause mask shifts. To address these limitations, we propose a
Self-supervised Geometry Degradation Estimation (SGDE) framework that explicitly models mask
misalignments as an affine transformation and embeds it into the imaging model. SGDE jointly
estimates affine parameters and reconstructs the hyperspectral image in a self-supervised manner,
eliminating the need for reference targets or device-specific training data. Furthermore, we
introduce a multi-kernel estimation strategy to enhance the robustness of degradation estimation
under large perturbations. Extensive experiments on both simulated and real-world datasets
demonstrate that SGDE achieves superior robustness against mask misalignments. Moreover, the
estimated affine parameters can be directly integrated into existing reconstruction algorithms,
enabling plug-and-play degradation estimation for practical CASSI systems. The code is available at
https://github.com/heyuqiao/SGDE.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/3699 - SGDE - Self-supervised Geometry Degradation Estimation Framework for Coded Aperture Compressive Spectral Imaging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Yuqiao, Liu, Xiaoyan, Mao, Jianxu, Wang, Yaonan, Zhang, Hui, Liu, Lizhu, Chen, Yurong, He, Wenbin

