---
doc_type: source
venue: CVPR 2026
paper_index: 3727
---

# 3727. FlowPalm: Optical Flow Driven Non-Rigid Deformation for Geometrically Diverse Palmprint Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zou_FlowPalm_Optical_Flow_Driven_Non-Rigid_Deformation_for_Geometrically_Diverse_Palmprint_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zou_FlowPalm_Optical_Flow_Driven_Non-Rigid_Deformation_for_Geometrically_Diverse_Palmprint_CVPR_2026_paper.pdf
- Authors: Zou, Yuchen, Shao, Huikai, Fang, Lihuang, Xiong, Zhipeng, Zhong, Dexing
- Local PDF: not downloaded

## Linked summary

- [[summaries/3727 - FlowPalm - Optical Flow Driven Non-Rigid Deformation for Geometrically Diverse Palmprint Generation]]

## Concepts

- [[concepts/scene-flow-estimation|Scene Flow Estimation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Recently, synthetic palmprints have been increasingly used as substitutes for real data to train
recognition models. To be effective, such synthetic data must reflect the diversity of real
palmprints, including both style variation and geometric variation. However, existing palmprint
generation methods mainly focus on style translation, while geometric variation is either ignored or
approximated by simple handcrafted augmentations. In this work, we propose FlowPalm, an
optical-flow-driven palmprint generation framework capable of simulating the complex non-rigid
deformations observed in real palms. Specifically, FlowPalm estimates optical flows between real
palmprint pairs to capture the statistical patterns of geometric deformations. Building on these
priors, we design a progressive sampling process that gradually introduces the geometric
deformations during diffusion while maintaining identity consistency. Extensive experiments on six
benchmark datasets demonstrate that FlowPalm significantly outperforms state-of-the-art palmprint
generation approaches in downstream recognition tasks. Project page:
https://yuchenzou.github.io/FlowPalm/

