---
doc_type: short
full_text: sources/1107 - SeeU - Seeing the Unseen World via 4D Dynamics-aware Generation.md
---

# 1107. SeeU: Seeing the Unseen World via 4D Dynamics-aware Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SeeU: Seeing the Unseen World via 4D Dynamics-aware Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_SeeU_Seeing_the_Unseen_World_via_4D_Dynamics-aware_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_SeeU_Seeing_the_Unseen_World_via_4D_Dynamics-aware_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Images and videos are discrete 2D projections of the 4D world (3D space + time). Most visual
understanding, prediction, and generation operate directly on 2D observations, leading to suboptimal
performance. We propose SeeU, a novel approach that learns the continuous 4D dynamics and generate
the unseen visual contents. The principle behind SeeU is a new 2D\to4D\to2D learning framework. SeeU
first reconstructs the 4D world from sparse and monocular 2D frames (2D\to4D). It then learns the
continuous 4D dynamics on a low-rank representation and physical constraints (discrete
4D\tocontinuous 4D). Finally, SeeU rolls the world forward in time, re-projects it back to 2D at
sampled times and viewpoints, and generates unseen regions based on spatial-temporal context
awareness (4D\to2D). By modeling dynamics in 4D, SeeU achieves continuous and physically-consistent
novel visual generation, demonstrating strong potentials in multiple tasks including unseen temporal
generation, unseen spatial generation, and video editing. All data and code will be public at \href
https://yuyuanspace.com/SeeU/ here .

## Key concepts

- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/video-editing|Video Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1107 - SeeU - Seeing the Unseen World via 4D Dynamics-aware Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yuan, Yu, Wickremasinghe, Tharindu, Nadir, Zeeshan, Wang, Xijun, Chi, Yiheng, Chan, Stanley H.

