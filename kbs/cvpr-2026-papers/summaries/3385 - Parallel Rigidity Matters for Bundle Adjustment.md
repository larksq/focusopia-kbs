---
doc_type: short
full_text: sources/3385 - Parallel Rigidity Matters for Bundle Adjustment.md
---

# 3385. Parallel Rigidity Matters for Bundle Adjustment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Parallel Rigidity Matters for Bundle Adjustment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Manam_Parallel_Rigidity_Matters_for_Bundle_Adjustment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Manam_Parallel_Rigidity_Matters_for_Bundle_Adjustment_CVPR_2026_paper.pdf

## Abstract-backed summary

Bundle adjustment is a long-standing problem in computer vision that solves for camera parameters
and 3D point coordinates from 2D image observations. While there has been much work on various
aspects, like adaptation to different camera models and sensors, and considerations for solving the
optimization problem, in this paper, we deal with a fundamental and distinct question of the
uniqueness of its solution. In particular, we examine the unique solvability of the 3D
reconstruction problem using parallel rigidity theory. We design an algorithm to ensure that the
topology of the bipartite graph formed by the camera-3D point relations in bundle adjustment does
not result in independent scaling of the edges in its subgraphs. To tackle the generally large-sized
bipartite graph, we leverage camera-camera relationships in 3D reconstruction problems for
efficiency. We demonstrate the benefits of our analysis for a global structure-from-motion pipeline.
Applying our proposed algorithm results in significantly cleaner reconstructions by removing
misplaced cameras and 3D points.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3385 - Parallel Rigidity Matters for Bundle Adjustment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Manam, Lalit, Govindu, Venu Madhav

