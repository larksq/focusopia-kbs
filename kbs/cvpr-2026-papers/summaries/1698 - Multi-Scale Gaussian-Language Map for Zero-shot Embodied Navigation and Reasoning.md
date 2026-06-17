---
doc_type: short
full_text: sources/1698 - Multi-Scale Gaussian-Language Map for Zero-shot Embodied Navigation and Reasoning.md
---

# 1698. Multi-Scale Gaussian-Language Map for Zero-shot Embodied Navigation and Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-Scale Gaussian-Language Map for Zero-shot Embodied Navigation and Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Multi-Scale_Gaussian-Language_Map_for_Zero-shot_Embodied_Navigation_and_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Multi-Scale_Gaussian-Language_Map_for_Zero-shot_Embodied_Navigation_and_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding the geometric and semantic structure of environments is essential for embodied agents.
Existing semantic mapping methods trade off between explicit geometry and multi-scale semantics,and
lack a native interface for large models, thus requiring additional training of feature projection
for semantic alignment. To this end, we propose the multi-scale Gaussian-Language Map (GLMap), which
introduces three key designs: (1) explicit geometry, (2) multi-scale semantics covering both
instance and region level concepts, and (3) a dual-modality interface where each semantic unit
jointly stores a natural language description and a 3D Gaussian representation. The 3D Gaussians
enable compact storage and fast rendering of task-relevant images via Gaussian splatting. To enable
efficient incremental construction, we further propose a Gaussian Estimator that analytically
derives Gaussian parameters from dense point clouds without gradient-based optimization. Experiments
on ObjectNav, InstNav, and SQA tasks show that GLMap effectively enhances target localization and
contextual reasoning, while remaining compatible with large-model-based methods in a zero-shot
manner.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]

## Source note

- [[sources/1698 - Multi-Scale Gaussian-Language Map for Zero-shot Embodied Navigation and Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Sixian, Wang, Yiyao, Song, Xinhang, Zhang, Keming, Xu, Zijian, Jiang, Shuqiang

