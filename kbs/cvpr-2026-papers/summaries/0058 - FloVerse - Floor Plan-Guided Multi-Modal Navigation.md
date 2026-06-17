---
doc_type: short
full_text: sources/0058 - FloVerse - Floor Plan-Guided Multi-Modal Navigation.md
---

# 0058. FloVerse: Floor Plan-Guided Multi-Modal Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FloVerse: Floor Plan-Guided Multi-Modal Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_FloVerse_Floor_Plan-Guided_Multi-Modal_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_FloVerse_Floor_Plan-Guided_Multi-Modal_Navigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Floor plans encapsulate compact spatial priors, enabling agents to navigate unseen scenes more
efficiently. While prior work has explored floor plan-guided navigation, it has focused mainly on
PointNav and a limited set of environments. To bridge this gap, we introduce FloVerse, a new task
for floor plan-guided embodied navigation that unifies PointNav, ObjectNav, and ImageNav. To support
this FloVerse, we assemble FloVerse-1.6K, a large-scale dataset of 1.6K scenes from HM3D and Gibson
4+, paired with corresponding floor plans, comprising 240K expert trajectories and 12M RGBD frames.
We further propose ThreeDiff, a two-stage imitation learning policy comprising a planner, a
diffusion-based multimodal goal-reasoning module trained via masked-modality modeling, and a
refiner, a depth-based trajectory-refinement module for safe execution. Extensive experiments
demonstrate that (1) floor-plan priors improve navigation performance across all goal modalities,
and (2) ThreeDiff implicitly captures spatial information from floor plans. These results underscore
the effectiveness of spatial priors and validate our proposed unified approach for floor plan-guided
embodied navigation.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/embodied-navigation|Embodied Navigation]]

## Source note

- [[sources/0058 - FloVerse - Floor Plan-Guided Multi-Modal Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Weiqi, Dong, Shuangyi, Li, Jiaxin, Guo, Yifei, Wang, Zan, Liang, Wei

