---
doc_type: short
full_text: sources/0370 - RegionFuse - Region-Adaptive Pixel Distribution Learning for Infrared and Visible Image Fusion.md
---

# 0370. RegionFuse: Region-Adaptive Pixel Distribution Learning for Infrared and Visible Image Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** RegionFuse: Region-Adaptive Pixel Distribution Learning for Infrared and Visible Image Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_RegionFuse_Region-Adaptive_Pixel_Distribution_Learning_for_Infrared_and_Visible_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_RegionFuse_Region-Adaptive_Pixel_Distribution_Learning_for_Infrared_and_Visible_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Infrared and Visible Image Fusion (IVIF) aims to combine complementary information from infrared and
visible images to overcome the limitations of a single modality. While existing methods typically
employ fixed or sample-adaptive fusion paradigms where fusion weights are static or derived from
global pixel distributions, they often overlook spatial inconsistencies in pixel distribution within
images, leading to suboptimal performance. To address this issue, we propose RegionFuse, a
Region-Adaptive Pixel Distribution Learning Network for IVIF, which dynamically generates fusion
weights based on local pixel distributions to construct a region-wise adaptive fusion paradigm.
RegionFuse introduces a Mixture of Region Attention (MoRA) mechanism, which assigns each region to
several specialized experts, enabling region-level feature interaction tailored to specific local
distributions. Furthermore, we design a Region Feature Compression Module (RFCM) and place it after
each MoRA to enhance informative regions and suppress redundant ones. Extensive experiments on
various benchmarks demonstrate the superiority and robustness of RegionFuse, especially in handling
non-uniform pixel distributions. Evaluations on NIR-VIS and downstream tasks further confirm its
generalizability and practical utility. The code is available at
https://github.com/DarkIceField/RegionFuse.

## Key concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/infrared-visible-image-fusion|Infrared-Visible Image Fusion]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/0370 - RegionFuse - Region-Adaptive Pixel Distribution Learning for Infrared and Visible Image Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Jianghan, Song, Hong, Li, Jinfu, Lin, Yucong, Ma, Shihan, Fan, Jingfan, Ai, Danni, Fu, Tianyu, Xiao, Deqiang, Yang, Jian

