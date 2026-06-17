---
doc_type: source
venue: CVPR 2026
paper_index: 3483
---

# 3483. SPREAD: Spatial-Physical REasoning via geometry Aware Diffusion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SPREAD_Spatial-Physical_REasoning_via_geometry_Aware_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SPREAD_Spatial-Physical_REasoning_via_geometry_Aware_Diffusion_CVPR_2026_paper.pdf
- Authors: Li, Minzhang, Shao, Kuixiang, Li, Xuebing, Jiao, Yuyang, Bai, Yinuo, Zhou, Hengan, Shen, Sixian, Gu, Jiayuan, Yu, Jingyi
- Local PDF: not downloaded

## Linked summary

- [[summaries/3483 - SPREAD - Spatial-Physical REasoning via geometry Aware Diffusion]]

## Concepts

- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]

## Abstract

Automated 3D scene generation is pivotal for applications spanning virtual reality, digital content
creation, and Embodied AI. While computer graphics prioritizes aesthetic layouts, vision and
robotics demand scenes that mirror real-world complexity which current data-driven methods struggle
to achieve due to limited unstructured training data and insufficient spatial and physical modeling.
We propose SPREAD, a diffusion-based framework that jointly learns spatial and physical
relationships through a graph transformer, explicitly conditioning on posed scene point clouds for
geometric awareness. Moreover, our model integrates differentiable guidance for collision avoidance,
relational constraint, and gravity, ensuring physically coherent scenes without sacrificing
relational context. Our experiments on 3D-FRONT and ProcTHOR datasets demonstrate state-of-the-art
performance in spatial-relational reasoning and physical metrics. Moreover, our method significantly
outperforms baselines in scene consistency and stability during pre- and post-physics simulation,
proving its capability to generate simulation-ready environments for embodied AI agents.

