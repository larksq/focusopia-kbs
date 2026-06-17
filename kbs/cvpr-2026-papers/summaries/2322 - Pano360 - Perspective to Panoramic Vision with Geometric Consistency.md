---
doc_type: short
full_text: sources/2322 - Pano360 - Perspective to Panoramic Vision with Geometric Consistency.md
---

# 2322. Pano360: Perspective to Panoramic Vision with Geometric Consistency

**Source type:** CVPR 2026 accepted paper
**Paper title:** Pano360: Perspective to Panoramic Vision with Geometric Consistency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Pano360_Perspective_to_Panoramic_Vision_with_Geometric_Consistency_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Pano360_Perspective_to_Panoramic_Vision_with_Geometric_Consistency_CVPR_2026_paper.pdf

## Abstract-backed summary

Prior panorama stitching approaches heavily rely on pairwise feature correspondences and are unable
to leverage geometric consistency across multiple views. This leads to severe distortion and
misalignment, especially in challenging scenes with weak textures, large parallax, and repetitive
patterns. Given that multi-view geometric correspondences can be directly constructed in 3D space,
making them more accurate and globally consistent, we extend the 2D alignment task to the 3D
photogrammetric space. We adopt a novel transformer-based architecture to achieve 3D awareness and
aggregate global information across all views. It directly utilizes camera poses to guide image
warping for global alignment in 3D space and employs a multi-feature joint optimization strategy to
compute the seams. Additionally, to establish an evaluation benchmark and train our network, we
constructed a large-scale dataset of real-world scenes. Extensive experiments show that our method
significantly outperforms existing alternatives in alignment accuracy and perceptual quality.

## Key concepts

- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Source note

- [[sources/2322 - Pano360 - Perspective to Panoramic Vision with Geometric Consistency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Zhengdong, Xue, Weiyi, Yang, Zuyuan, Zhou, Wenlve, Zhou, Zhiheng

