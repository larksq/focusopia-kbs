---
doc_type: short
full_text: sources/2123 - ORV - 4D Occupancy-centric Robot Video Generation.md
---

# 2123. ORV: 4D Occupancy-centric Robot Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ORV: 4D Occupancy-centric Robot Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_ORV_4D_Occupancy-centric_Robot_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_ORV_4D_Occupancy-centric_Robot_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent embodied intelligence suffers from data scarcity, while conventional simulators lack visual
realism. Controllable video generation is emerging as a promising data engine, yet current
action-conditioned methods still fall short: generated videos are limited in fidelity and temporal
consistency, poorly aligned with controls, and often constrained to singleview settings. We
attribute these issues to the representational gap between sparse control inputs and dense pixel
outputs. Thus, we introduce ORV, a 4D occupancy-centric framework for robot video generation that
couples action priors with occupancy-derived visual priors. Concretely, we align chunked 7-DoF
actions with video latents via an Action-Expert AdaLN modulation, and inject 2D renderings of 4D
semantic occupancy into the generation process as soft guidance. Meanwhile, a central obstacle is
the lack of occupancy data for embodied scenarios; we therefore curate ORV-Data, a large-scale,
high-quality 4D semantic occupancy dataset of robot manipulation. Across BridgeV2, DROID, and RT-1,
ORV improves video generation quality and controllability, achieving 18.8% lower FVD than state of
the art, +3.5% success rate on visual planning, and +6.4% success rate on policy learning. Beyond
singleview generation, ORV natively supports multiview consistent synthesis and enables
simulation-to-real transfer despite significant domain gaps. Code, models, and data will be released
upon acceptance.

## Key concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2123 - ORV - 4D Occupancy-centric Robot Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Xiuyu, Li, Bohan, Xu, Shaocong, Wang, Nan, Ye, Chongjie, Chen, Zhaoxi, Qin, Minghan, Ding, Yikang, Zhu, Zheng, Jin, Xin, Zhao, Hang, Zhao, Hao

