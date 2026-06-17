---
doc_type: source
venue: CVPR 2026
paper_index: 3390
---

# 3390. SO(3)-Equivariant ViT-Adapter for Data-Efficient Zero-Shot Sim-to-Real Indoor Panoramic Depth Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_SO3-Equivariant_ViT-Adapter_for_Data-Efficient_Zero-Shot_Sim-to-Real_Indoor_Panoramic_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_SO3-Equivariant_ViT-Adapter_for_Data-Efficient_Zero-Shot_Sim-to-Real_Indoor_Panoramic_Depth_Estimation_CVPR_2026_paper.pdf
- Authors: He, Ziyan, Zhang, Qiudan, Ma, Lin, Wang, Xu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3390 - SO(3)-Equivariant ViT-Adapter for Data-Efficient Zero-Shot Sim-to-Real Indoor Panoramic Depth Estimation]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

Panoramic depth estimation enables a complete 360^\circ understanding of 3D environments but faces
significant challenges in generalizing to real-world scenes. While recent zero-shot depth models
like Depth Anything achieve remarkable generalization on perspective images, their performance
sharply degrades on panoramas due to projection distortions and the lack of spherical geometric
awareness. Moreover, collecting large-scale panoramic RGB-D data is costly, hindering the
large-scale training of panoramic foundation models. To address these issues, we propose an
SO(3)-Equivariant ViT-Adapter, which transfers the powerful zero-shot capability of the perspective
pre-trained ViT to panoramic depth estimation by explicitly incorporating a rotation-equivariant
inductive bias. Our adapter introduces an SO(3) deformable cross-attention mechanism to effectively
align SO(3)-equivariant features with perspective features, enhancing rotational consistency without
modifying the ViT backbone. Trained solely on synthetic panoramas, our framework achieves robust
zero-shot sim-to-real performance on real indoor benchmarks, including Matterport3D and
Stanford2D3D, demonstrating both data efficiency and strong generalization for panoramic depth
estimation.

