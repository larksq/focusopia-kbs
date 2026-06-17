---
doc_type: source
venue: CVPR 2026
paper_index: 2481
---

# 2481. FilterGS: Traversal-Free Parallel Filtering and Adaptive Shrinking for Large-Scale LoD 3D Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FilterGS_Traversal-Free_Parallel_Filtering_and_Adaptive_Shrinking_for_Large-Scale_LoD_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FilterGS_Traversal-Free_Parallel_Filtering_and_Adaptive_Shrinking_for_Large-Scale_LoD_CVPR_2026_paper.pdf
- Authors: Wang, Yixian, Yu, Haolin, Tang, Jiadong, Gao, Yu, Wang, Xihan, Yue, Yufeng, Yang, Yi
- Local PDF: not downloaded

## Linked summary

- [[summaries/2481 - FilterGS - Traversal-Free Parallel Filtering and Adaptive Shrinking for Large-Scale LoD 3D Gaussian Splatting]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Abstract

3D Gaussian Splatting has revolutionized neural rendering with real-time performance. However,
scaling this approach to large scenes using Level-of-Detail methods faces critical challenges:
inefficient serial traversal consuming over 60% of rendering time, and redundant Gaussian-tile pairs
that incur unnecessary processing overhead. To address these limitations, we propose FilterGS,
featuring a parallel filtering mechanism with two complementary filters that enable efficient
selection without tree traversal, coupled with a scene-adaptive Gaussian shrinkage strategy that
minimizes redundancy through opacity-based scaling. Extensive experiments demonstrate that FilterGS
achieves state-of-the-art rendering speeds while maintaining competitive visual quality across
multiple large-scale datasets.

