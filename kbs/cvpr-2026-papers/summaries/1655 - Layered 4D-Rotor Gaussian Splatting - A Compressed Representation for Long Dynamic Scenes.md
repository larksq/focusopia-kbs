---
doc_type: short
full_text: sources/1655 - Layered 4D-Rotor Gaussian Splatting - A Compressed Representation for Long Dynamic Scenes.md
---

# 1655. Layered 4D-Rotor Gaussian Splatting: A Compressed Representation for Long Dynamic Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** Layered 4D-Rotor Gaussian Splatting: A Compressed Representation for Long Dynamic Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Layered_4D-Rotor_Gaussian_Splatting_A_Compressed_Representation_for_Long_Dynamic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Layered_4D-Rotor_Gaussian_Splatting_A_Compressed_Representation_for_Long_Dynamic_CVPR_2026_paper.pdf

## Abstract-backed summary

We address the challenge of reconstructing long dynamic scenes from multi-view videos in a
storage-efficient manner. Recent advances in Gaussian Splatting and its extensions to dynamic scenes
have demonstrated impressive visual quality, but remain limited to short duration (<10 s), large
storage size (>500 MB), and high GPU VRAM usage.To overcome these limitations, we introduce Layered
4D-Rotor Gaussian Splatting (L4DRotorGS), a novel compressed representation designed for long
dynamic scenes. Our approach integrates a layered 4D representation, efficient training, and
effective compression into a unified framework. Specifically, 4D Gaussians are first organized into
layers based on their temporal extents and then partitioned into discrete temporal buckets. This
structure allows for selective access and rendering of only the necessary subsets of 4D Gaussians,
substantially reducing GPU memory requirements.To further compress the representation, we apply a
series of techniques, Factorized Covariance Quantization, Layered Compression, and Residual Codebook
Quantization, achieving a compression ratio of up to 22.3x while preserving high visual fidelity.We
implement a highly optimized C++/CUDA framework for efficient training, compression, and real-time
rendering, achieving over 500 FPS on an RTX 3090 GPU. Extensive experiments demonstrate the superior
storage efficiency, visual quality, and rendering speed of L4DRotorGS, consistently outperforming
prior methods in both quantitative metrics and perceptual quality on real-world long dynamic scenes.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1655 - Layered 4D-Rotor Gaussian Splatting - A Compressed Representation for Long Dynamic Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Hanjie, Duan, Yuanxing, Dai, Qiyu, Li, Ge, Chen, Baoquan, Wang, He

