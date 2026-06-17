---
doc_type: short
full_text: sources/3689 - UniPR - Unified Object-level Real-to-Sim Perception and Reconstruction from a Single Stereo Pair.md
---

# 3689. UniPR: Unified Object-level Real-to-Sim Perception and Reconstruction from a Single Stereo Pair

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniPR: Unified Object-level Real-to-Sim Perception and Reconstruction from a Single Stereo Pair
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_UniPR_Unified_Object-level_Real-to-Sim_Perception_and_Reconstruction_from_a_Single_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_UniPR_Unified_Object-level_Real-to-Sim_Perception_and_Reconstruction_from_a_Single_CVPR_2026_paper.pdf

## Abstract-backed summary

Perceiving and reconstructing objects from images are critical for real-to-sim transfer tasks, which
are widely used in the robotics community.Existing methods rely on multiple submodules such as
detection, segmentation, shape reconstruction, and pose estimation to complete the pipeline.However,
such modular pipelines suffer from inefficiency and cumulative error, as each stage operates on only
partial or locally refined information while discarding global context.To address these limitations,
we propose UniPR, the first end-to-end object-level real-to-sim perception and reconstruction
framework.Operating directly on a single stereo image pair, UniPR leverages geometric constraints to
resolve the scale ambiguity.We introduce Pose-Aware Shape Representation to eliminate the need for
per-category canonical definitions and to bridge the gap between reconstruction and pose estimation
tasks.Furthermore, we construct a large-vocabulary stereo dataset, LVS6D, comprising over 6,300
objects, to facilitate large-scale research in this area.Extensive experiments demonstrate that
UniPR reconstructs all objects in a scene in parallel within a single forward pass, achieving
significant efficiency gains and preserves true physical proportions across diverse object types,
highlighting its potential for practical robotic applications.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3689 - UniPR - Unified Object-level Real-to-Sim Perception and Reconstruction from a Single Stereo Pair]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chuanrui, Zou, Yingshuang, Wu, ZhengXian, Ling, Yonggen, Yang, Yuxiao, Wang, Ziwei

