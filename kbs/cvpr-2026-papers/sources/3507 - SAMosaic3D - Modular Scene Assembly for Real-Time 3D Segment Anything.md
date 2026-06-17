---
doc_type: source
venue: CVPR 2026
paper_index: 3507
---

# 3507. SAMosaic3D: Modular Scene Assembly for Real-Time 3D Segment Anything

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_SAMosaic3D_Modular_Scene_Assembly_for_Real-Time_3D_Segment_Anything_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_SAMosaic3D_Modular_Scene_Assembly_for_Real-Time_3D_Segment_Anything_CVPR_2026_paper.pdf
- Authors: Wang, Peng, Wang, Yongcai, Chen, Wang, Cao, Hualong, Yang, Kang, Li, Chunxu, Wen, Jie, Li, Deying
- Local PDF: not downloaded

## Linked summary

- [[summaries/3507 - SAMosaic3D - Modular Scene Assembly for Real-Time 3D Segment Anything]]

## Concepts

- [[concepts/3d-point-cloud-segmentation|3D Point Cloud Segmentation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]

## Abstract

Online 3D instance segmentation is a critical capability for embodied agents navigating in dynamic
environments. However, a fundamental challenge remains in adapting powerful 2D foundation models,
like SAM, to 3D online segmentation. Naively lifting SAM's 2D masks to 3D results in severe spatial
fragmentation, where a single object is shattered into multiple disconnected parts, especially under
occlusion. Subsequent attempts to link these fragments over time via conventional 3D IoU-based
tracking prove highly fragile: they struggle to handle occlusions or topological changes, ultimately
causing catastrophic identity drift. Departing from such post-processing approaches, we reframe
online segmentation as a learnable composition problem. We introduce SAMosaic3D, a differentiable
framework that treats SAM-derived masks as "mosaic tiles" and learns to assemble them into
temporally consistent 3D instances. SAMosaic3D comprises two key components: Fragment-to-Instance
Adaptive Assembly that aggregates fragments through soft-gated attention, and Instance-to-Scene
Online Merging that employs cascaded semantic-geometric matching to preserve object identities
through learned short-term association and geometric verification for long-term re-identification.
Evaluations on ScanNet, ScanNet200, SceneNN and 3RScan datasets demonstrate state-of-the-art
performance and zero-shot cross-dataset generalization. Extensive ablation studies validate the
effectiveness of the designed modules.

