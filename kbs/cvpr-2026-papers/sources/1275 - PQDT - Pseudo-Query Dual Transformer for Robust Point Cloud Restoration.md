---
doc_type: source
venue: CVPR 2026
paper_index: 1275
---

# 1275. PQDT: Pseudo-Query Dual Transformer for Robust Point Cloud Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_PQDT_Pseudo-Query_Dual_Transformer_for_Robust_Point_Cloud_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_PQDT_Pseudo-Query_Dual_Transformer_for_Robust_Point_Cloud_Restoration_CVPR_2026_paper.pdf
- Authors: Wu, Haoqing, Nawotki, Alexa, Garcke, Jochen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1275 - PQDT - Pseudo-Query Dual Transformer for Robust Point Cloud Restoration]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/point-cloud-completion|Point Cloud Completion]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Abstract

Point clouds are a fundamental 3D representation in computer vision, enabling a wide range of
perception tasks. However, real-world point clouds often suffer from degradations such as
incompleteness, noise, outliers, and irregular density, caused by sensor limitations or occlusions.
Recovering clean and detailed shapes from such degraded data is crucial for downstream applications.
While existing learning-based methods achieve progress on individual tasks like completion or
denoising, they typically rely on global bottleneck features, which lose fine-grained geometry and
remain sensitive to varying input quality. We propose a unified 3D restoration network that directly
takes point clouds as input and adaptively reconstructs high-quality geometry under diverse
degradation scenarios. At the core of our approach is a Pseudo-Query module, implemented within a
Transformer backbone, which reformulates geometric translation into two cooperative stages to
enhance structural clarity, robustness, and local detail preservation. Extensive experiments on
curated benchmarks demonstrate that our approach surpasses state-of-the-art performance in general
3D restoration. It effectively handles complex combinations of completion, deformation, and
denoising degradations. With this work, we provide a novel unified, point-only backbone for robust
3D restoration, enabling more versatile 3D perception.

