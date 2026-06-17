---
doc_type: short
full_text: sources/3338 - Bridging the 2D-3D Gap - A Hierarchical Semantic-Geometric Map for Vision Language Navigation.md
---

# 3338. Bridging the 2D-3D Gap: A Hierarchical Semantic-Geometric Map for Vision Language Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bridging the 2D-3D Gap: A Hierarchical Semantic-Geometric Map for Vision Language Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Bridging_the_2D-3D_Gap_A_Hierarchical_Semantic-Geometric_Map_for_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Bridging_the_2D-3D_Gap_A_Hierarchical_Semantic-Geometric_Map_for_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Navigation (VLN) enables embodied agents to reach target locations in unseen
environments by following language instructions. Despite recent progress with vision-language models
(VLMs), a critical semantic-geometric gap remains: while VLMs excel at language and 2D visual
understanding, they struggle with 3D spatial reasoning and fail to capture the causal dynamics
between actions and spatial transitions, resulting in unreliable navigation, particularly in
zero-shot settings. To bridge this gap, we propose a Hierarchical Semantic-Geometric Map (HSGM) that
transforms 3D geometric information into a structured representation compatible with VLMs,
effectively linking them to the physical world. Specifically, HSGM is represented as a multi-channel
top-down map organized into three levels: (1) geometric level that records navigable regions and
obstacles, (2) semantic level that represents objects and their relations, and (3) decision level
that supports high-level task reasoning and goal selection. During navigation, the VLM acts as a
high-level semantic planner, interpreting the spatial layout encoded in the HSGM to select
geometrically valid waypoints, while low-level, collision-free movements between waypoints are
executed by a classical path-planning algorithm, fully decoupling semantic reasoning from action
execution. Additionally, complex instructions are decomposed into subtasks to alleviate the problem
of progress forgetting or hallucinating in long-horizon navigation. Extensive experiments on R2R-CE
and RxR-CE benchmarks demonstrate that our zero-shot framework achieves state-of-the-art performance
and even outperforms several supervised methods. Code is available at
https://github.com/Teacher-Tom/HSGM_public.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Source note

- [[sources/3338 - Bridging the 2D-3D Gap - A Hierarchical Semantic-Geometric Map for Vision Language Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Kailing, Qian, Tianwen, Yang, Lijin, Fu, Yuqian, Gong, Jingyu, Wang, Xiaoling, He, Liang

