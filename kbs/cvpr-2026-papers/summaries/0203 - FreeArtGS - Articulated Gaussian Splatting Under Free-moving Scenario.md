---
doc_type: short
full_text: sources/0203 - FreeArtGS - Articulated Gaussian Splatting Under Free-moving Scenario.md
---

# 0203. FreeArtGS: Articulated Gaussian Splatting Under Free-moving Scenario

**Source type:** CVPR 2026 accepted paper
**Paper title:** FreeArtGS: Articulated Gaussian Splatting Under Free-moving Scenario
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_FreeArtGS_Articulated_Gaussian_Splatting_Under_Free-moving_Scenario_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_FreeArtGS_Articulated_Gaussian_Splatting_Under_Free-moving_Scenario_CVPR_2026_paper.pdf

## Abstract-backed summary

The increasing demand for augmented reality and robotics is driving the need for articulated object
reconstruction with high scalability. However, existing settings for reconstructing from discrete
articulation states or casual monocular videos require non-trivial axis alignment or suffer from
insufficient coverage, limiting their applicability. In this paper, we introduce FreeArtGS, a novel
method for reconstructing articulated objects under free-moving scenario, a new setting with a
simple setup and high scalability. FreeArtGS combines free-moving part segmentation with joint
estimation and end-to-end optimization, taking only a monocular RGB-D video as input. By optimizing
with the priors from off-the-shelf point-tracking and feature models, the free-moving part
segmentation module identifies rigid parts from relative motion under unconstrained capture. The
joint estimation module calibrates the unified object-to-camera poses and recovers joint type and
axis robustly from part segmentation. Finally, 3DGS-based end-to-end optimization is implemented to
jointly reconstruct visual textures, geometry, and joint angles of the articulated object. We
conduct experiments on two benchmarks and real-world free-moving articulated objects. Experimental
results demonstrate that FreeArtGS consistently excels in reconstructing free-moving articulated
objects and remains highly competitive in previous reconstruction settings, proving itself a
practical and effective solution for realistic asset generation. The project page is available at:
https://freeartgs.github.io/.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/point-tracking|Point Tracking]]

## Source note

- [[sources/0203 - FreeArtGS - Articulated Gaussian Splatting Under Free-moving Scenario]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dai, Hang, Fan, Hongwei, Zhang, Han, Wu, Duojin, Zhang, Jiyao, Dong, Hao

