---
doc_type: source
venue: CVPR 2026
paper_index: 1240
---

# 1240. Depth Hypothesis Guided Iterative Refinement for Event-Image Monocular Depth Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Depth_Hypothesis_Guided_Iterative_Refinement_for_Event-Image_Monocular_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Depth_Hypothesis_Guided_Iterative_Refinement_for_Event-Image_Monocular_Depth_Estimation_CVPR_2026_paper.pdf
- Authors: Liu, Daikun, Wang, Teng, Sun, Changyin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1240 - Depth Hypothesis Guided Iterative Refinement for Event-Image Monocular Depth Estimation]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

Event cameras hold excellent dynamic properties, showing great potential for monocular depth
estimation (MDE). However, existing methods mainly improve performance by optimizing contextual
features, but still struggle with the ill-posed and nonlinear nature of direct full-depth
regression. In this paper, we propose HypoDepth, the first event-image monocular depth iterative
refinement framework. By introducing a discrete Depth Hypothesis Volume (DHV), we transform the
depth regression problem into a constrained depth search task. Specifically, we construct a 3D cost
volume between the DHV features and contextual features and perform a multi-scale correlation search
to guide stable residual optimization. This lightweight cost volume enables efficient
global-to-local refinement across multi-resolution. Our method outperforms existing approaches on
DSEC and MVSEC with state-of-the-art results and strong zero-shot generalization. Meanwhile, our
tiny model achieves an excellent balance between accuracy and efficiency, enabling real-time
performance on resource-limited devices.

