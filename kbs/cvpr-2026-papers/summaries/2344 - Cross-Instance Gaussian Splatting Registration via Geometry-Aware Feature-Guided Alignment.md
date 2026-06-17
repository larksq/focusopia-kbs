---
doc_type: short
full_text: sources/2344 - Cross-Instance Gaussian Splatting Registration via Geometry-Aware Feature-Guided Alignment.md
---

# 2344. Cross-Instance Gaussian Splatting Registration via Geometry-Aware Feature-Guided Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-Instance Gaussian Splatting Registration via Geometry-Aware Feature-Guided Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Amoyal_Cross-Instance_Gaussian_Splatting_Registration_via_Geometry-Aware_Feature-Guided_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Amoyal_Cross-Instance_Gaussian_Splatting_Registration_via_Geometry-Aware_Feature-Guided_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Gaussian Splatting Alignment (GSA), a novel method for aligning two independent 3D
Gaussian Splatting (3DGS) models via a similarity transformation (rotation, translation, and scale),
even when they are of different objects in the same category (e.g., different cars). In contrast,
existing methods can only align 3DGS models of the same object (e.g., the same car) and often must
be given true scale as input, while we estimate it successfully. GSA leverages viewpoint-guided
spherical map features to obtain robust correspondences and introduces a two-step optimization
framework that aligns 3DGS models while keeping them fixed. First, we apply an iterative
feature-guided absolute orientation solver as our coarse registration, which is robust to poor
initialization (e.g., 180deg misalignment or a 10x scale gap). Next, we use a fine registration step
that enforces multi-view feature consistency, inspired by inverse radiance-field formulations. The
first step already achieves state-of-the-art performance, and the second further improves results.
In the same-object case, GSA outperforms prior works, often by a large margin, even when the other
methods are given the true scale. In the harder case of different objects in the same category, GSA
vastly surpasses them, providing the first effective solution for category-level 3DGS registration
and unlocking new applications. Project webpage: https://bgu-cs-vil.github.io/GSA-project

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Source note

- [[sources/2344 - Cross-Instance Gaussian Splatting Registration via Geometry-Aware Feature-Guided Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Amoyal, Roy, Freifeld, Oren, Baskin, Chaim

