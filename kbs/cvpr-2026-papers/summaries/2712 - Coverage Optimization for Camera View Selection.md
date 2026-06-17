---
doc_type: short
full_text: sources/2712 - Coverage Optimization for Camera View Selection.md
---

# 2712. Coverage Optimization for Camera View Selection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Coverage Optimization for Camera View Selection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Coverage_Optimization_for_Camera_View_Selection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Coverage_Optimization_for_Camera_View_Selection_CVPR_2026_paper.pdf

## Abstract-backed summary

What makes a good viewpoint? The quality of the data used to learn 3D reconstructions is crucial for
enabling efficient and accurate scene modeling. We study the active view selection problem and
develop a principled analysis that yields a simple and interpretable criterion for selecting
informative camera poses. Our key insight is that informative views can be obtained by minimizing a
tractable approximation of the Fisher Information Gain, which reduces to favoring viewpoints that
cover geometry that has been insufficiently observed by past cameras. This leads to a lightweight
coverage-based view selection metric that avoids expensive transmittance estimation and is robust to
noise and training dynamics. We call this metric CONVERGE (Coverage Optimized Novel Viewset
Estimation for Reconstructing Geometry Efficiently). We integrate our method into the Nerfstudio
framework and evaluate it on real datasets within fixed and embodied data acquisition scenarios.
Across multiple datasets and radiance-field baselines, our method consistently improves
reconstruction quality compared to state-of-the-art active view selection methods.

## Key concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2712 - Coverage Optimization for Camera View Selection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Timothy, Dai, Adam, Adang, Maximilian, Gao, Grace, Schwager, Mac

