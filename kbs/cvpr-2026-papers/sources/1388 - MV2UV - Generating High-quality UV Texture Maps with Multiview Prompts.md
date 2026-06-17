---
doc_type: source
venue: CVPR 2026
paper_index: 1388
---

# 1388. MV2UV: Generating High-quality UV Texture Maps with Multiview Prompts

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MV2UV_Generating_High-quality_UV_Texture_Maps_with_Multiview_Prompts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MV2UV_Generating_High-quality_UV_Texture_Maps_with_Multiview_Prompts_CVPR_2026_paper.pdf
- Authors: Zhang, Zheng, Zhang, Qinchuan, Ye, Yuteng, Chen, Zhi, Ji, Penglei, Li, Mengfei, Zhang, Wenxiao, Liu, Yuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1388 - MV2UV - Generating High-quality UV Texture Maps with Multiview Prompts]]

## Concepts

- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Generating high-quality textures for 3D assets is a challenging task. Existing multiview texture
generation methods suffer from the multiview inconsistency and missing textures on unseen parts,
while UV inpainting texture methods do not generalize well due to insufficient UV data and cannot
well utilize 2D image diffusion priors. In this paper, we propose a new method called MV2UV that
combines 2D generative priors from multiview generation and the inpainting ability of UV refinement
to get high-quality texture maps. Our key idea is to adopt a UV space generative model that
simultaneously inpaints unseen parts of multiview images while resolving the inconsistency of
multiview images. Experiments show that our method enables a better texture generation quality than
existing methods, especially in unseen occluded and multiview-inconsistent parts.

