---
doc_type: short
full_text: sources/1325 - MSGNav - Unleashing the Power of Multi-modal 3D Scene Graph for Zero-Shot Embodied Navigation.md
---

# 1325. MSGNav: Unleashing the Power of Multi-modal 3D Scene Graph for Zero-Shot Embodied Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MSGNav: Unleashing the Power of Multi-modal 3D Scene Graph for Zero-Shot Embodied Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_MSGNav_Unleashing_the_Power_of_Multi-modal_3D_Scene_Graph_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_MSGNav_Unleashing_the_Power_of_Multi-modal_3D_Scene_Graph_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Embodied navigation is a fundamental capability for robotic agents operating. Real-world deployment
requires open vocabulary generalization and low training overhead, motivating zero-shot methods
rather than task-specific RL training. However, existing zero-shot methods that build explicit 3D
scene graphs often compress rich visual observations into text-only relations, leading to high
construction cost, irreversible loss of visual evidence, and constrained vocabularies.To address
these limitations, we introduce the Multi-modal 3D Scene Graph (M3DSG), which preserves visual cues
by replacing textual relational edges with dynamically assigned images. Built on M3DSG, we propose
MSGNav, a zero-shot navigation system that includes a Key Subgraph Selection module for efficient
reasoning, an Adaptive Vocabulary Update module for open vocabulary support, and a Closed-Loop
Reasoning module for accurate exploration reasoning. Additionally, we further identify the "last
mile" problem in zero-shot navigation -- determining the feasible target location with a suitable
final viewpoint, and propose a Visibility-based Viewpoint Decision module to explicitly resolve it.
Comprehensive experimental results demonstrate that MSGNav achieves state-of-the-art performance on
GOAT-Bench and HM3D-OVON datasets. The open-source code will be publicly available.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]

## Source note

- [[sources/1325 - MSGNav - Unleashing the Power of Multi-modal 3D Scene Graph for Zero-Shot Embodied Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Xun, Zhao, Shijia, Wang, Yunxiang, Lu, Xin, Zhang, Wanfa, Qu, Rongsheng, Li, Weixin, Wang, Yunhong, Wen, Chenglu

