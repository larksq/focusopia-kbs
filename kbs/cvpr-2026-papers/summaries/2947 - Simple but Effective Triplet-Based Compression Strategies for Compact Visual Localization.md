---
doc_type: short
full_text: sources/2947 - Simple but Effective Triplet-Based Compression Strategies for Compact Visual Localization.md
---

# 2947. Simple but Effective Triplet-Based Compression Strategies for Compact Visual Localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Simple but Effective Triplet-Based Compression Strategies for Compact Visual Localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sattler_Simple_but_Effective_Triplet-Based_Compression_Strategies_for_Compact_Visual_Localization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sattler_Simple_but_Effective_Triplet-Based_Compression_Strategies_for_Compact_Visual_Localization_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual localization, i.e., the problem of estimating the camera pose from which an image was taken,
is an important part of applications such as augmented reality and autonomous robots. Many of these
applications require a compact memory footprint. Thus, a considerable amount of work has been spent
on designing memory-efficient scene representations for visual localization. In this paper, we focus
on compressing the 3D structure of the scene by selecting a subset of points from a
Structure-from-Motion (SfM) point cloud. In contrast to prior work, which aims to solve (complex)
optimization problems, we propose a simple strategy that is almost trivial to implement. Our
compression strategy is based on the idea of selecting triplets of points such that the camera pose
of each database image (used to build the SfM point cloud) can be accurately estimated from these
triplets. Despite its simplicity, our strategy performs similarly to or better than current
state-of-the-art structure compression approaches. Combined with standard product quantization
approaches to compress feature descriptors, our approach compares favorably with recent
learning-based approaches for compact visual localization.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/structure-from-motion|Structure from Motion]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/2947 - Simple but Effective Triplet-Based Compression Strategies for Compact Visual Localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sattler, Torsten, Kukelova, Zuzana

