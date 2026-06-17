---
doc_type: short
full_text: sources/1240 - Depth Hypothesis Guided Iterative Refinement for Event-Image Monocular Depth Estimation.md
---

# 1240. Depth Hypothesis Guided Iterative Refinement for Event-Image Monocular Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Depth Hypothesis Guided Iterative Refinement for Event-Image Monocular Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Depth_Hypothesis_Guided_Iterative_Refinement_for_Event-Image_Monocular_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Depth_Hypothesis_Guided_Iterative_Refinement_for_Event-Image_Monocular_Depth_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1240 - Depth Hypothesis Guided Iterative Refinement for Event-Image Monocular Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Daikun, Wang, Teng, Sun, Changyin

