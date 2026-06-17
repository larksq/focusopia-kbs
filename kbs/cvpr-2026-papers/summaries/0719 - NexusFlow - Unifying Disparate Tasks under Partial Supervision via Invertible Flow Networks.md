---
doc_type: short
full_text: sources/0719 - NexusFlow - Unifying Disparate Tasks under Partial Supervision via Invertible Flow Networks.md
---

# 0719. NexusFlow: Unifying Disparate Tasks under Partial Supervision via Invertible Flow Networks

**Source type:** CVPR 2026 accepted paper
**Paper title:** NexusFlow: Unifying Disparate Tasks under Partial Supervision via Invertible Flow Networks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_NexusFlow_Unifying_Disparate_Tasks_under_Partial_Supervision_via_Invertible_Flow_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_NexusFlow_Unifying_Disparate_Tasks_under_Partial_Supervision_via_Invertible_Flow_CVPR_2026_paper.pdf

## Abstract-backed summary

Partially Supervised Multi-Task Learning (PS-MTL) aims to leverage knowledge across tasks when
annotations are incomplete. Existing approaches, however, have largely focused on the simpler
setting of homogeneous, dense prediction tasks, leaving the more realistic challenge of learning
from structurally diverse tasks unexplored. To this end, we introduce NexusFlow, a novel,
lightweight, and plug-and-play framework effective in both settings. NexusFlow introduces a set of
surrogate networks with invertible coupling layers to align the latent feature distributions of
tasks, creating a unified representation that enables effective knowledge transfer. The coupling
layers are bijective, preserving information while mapping features into a shared canonical space.
This invertibility avoids representational collapse and enables alignment across structurally
different tasks without reducing expressive capacity.We first evaluate NexusFlow on the core
challenge of domain-partitioned autonomous driving, where dense map reconstruction and sparse
multi-object tracking are supervised in different geographic regions, creating both structural
disparity and a strong domain gap. NexusFlow sets a new state-of-the-art result on nuScenes,
outperforming strong partially supervised baselines. To demonstrate generality, we further test
NexusFlow on NYUv2 using three homogeneous dense prediction tasks, segmentation, depth, and surface
normals, as a representative N-task PS-MTL scenario. NexusFlow yields consistent gains across all
tasks, confirming its broad applicability.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/0719 - NexusFlow - Unifying Disparate Tasks under Partial Supervision via Invertible Flow Networks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Fangzhou, Wang, Yuping, Guo, Yuliang, Huang, Zixun, Huang, Xinyu, Zhang, Haichong, Yamada, Kazunori, Tu, Zhengzhong, Ren, Liu, Zhang, Ziming

