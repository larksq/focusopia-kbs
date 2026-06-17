---
doc_type: short
full_text: sources/3095 - Unified Spherical Frontend - Learning Rotation-Equivariant Representations of Spherical Images from Any Camera.md
---

# 3095. Unified Spherical Frontend: Learning Rotation-Equivariant Representations of Spherical Images from Any Camera

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unified Spherical Frontend: Learning Rotation-Equivariant Representations of Spherical Images from Any Camera
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Unified_Spherical_Frontend_Learning_Rotation-Equivariant_Representations_of_Spherical_Images_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Unified_Spherical_Frontend_Learning_Rotation-Equivariant_Representations_of_Spherical_Images_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern perception increasingly relies on fisheye, panoramic, and other wide field-of-view (FoV)
cameras, yet most pipelines still apply planar CNNs designed for pinhole imagery on 2D grids, where
pixel-space neighborhoods misrepresent physical adjacency and models are sensitive to global
rotations. Traditional spherical CNNs partially address this mismatch but require costly spherical
harmonic transform that constrains resolution and efficiency. We present Unified Spherical Frontend
(USF), a distortion-free lens-agnostic framework that transforms images from any calibrated camera
onto the unit sphere via ray-direction correspondences, and performs spherical resampling,
convolution, and pooling canonically in the spatial domain. USF is modular: projection, location
sampling, value interpolation, and resolution control are fully decoupled. Its configurable
distance-only convolution kernels offer rotation-equivariance, mirroring translation-equivariance in
planar CNNs while avoiding harmonic transforms entirely. We compare multiple standard planar
backbones with their spherical counterparts across classification, detection, and segmentation tasks
on synthetic (Spherical MNIST) and real-world (PANDORA, Stanford 2D-3D-S) datasets, and stress-test
robustness to extreme lens distortions, varying FoV, and arbitrary rotations. USF scales efficiently
to high-resolution spherical imagery and maintains less than 1% performance drop under random
test-time rotations without training-time rotational augmentation, and enables zero-shot
generalization to any unseen (wide-FoV) lenses with minimal performance degradation.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]

## Source note

- [[sources/3095 - Unified Spherical Frontend - Learning Rotation-Equivariant Representations of Spherical Images from Any Camera]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Mukai, Dabhi, Mosam, Xie, Liuyue, Scherer, Sebastian, Jeni, László A.

