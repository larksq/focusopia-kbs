---
doc_type: short
full_text: sources/1718 - ManifoldNeuS - Manifold-aware View Optimizability for Pose-Free Neural Surface Reconstruction.md
---

# 1718. ManifoldNeuS: Manifold-aware View Optimizability for Pose-Free Neural Surface Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** ManifoldNeuS: Manifold-aware View Optimizability for Pose-Free Neural Surface Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ManifoldNeuS_Manifold-aware_View_Optimizability_for_Pose-Free_Neural_Surface_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_ManifoldNeuS_Manifold-aware_View_Optimizability_for_Pose-Free_Neural_Surface_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Jointly optimizing camera poses and object geometry from unposed images is a challenging task in
neural surface reconstruction. Existing methods often suffer from pose drift and geometric
distortion, stemming from the easy-view bias --- uniform view optimization favors easy-to-optimize
views with abundant texture and good overlap that dominate gradient updates, while hard-to-optimize
counterparts with weak texture or limited overlap yet critical for geometric completeness are
progressively marginalized. To address this, we propose ManifoldNeuS, a novel method that explicitly
models and leverages per-view optimizability to guide pose-free neural surface reconstruction.
Specifically, we introduce the manifold-aware view optimizability score (MaVOS), which jointly
assesses immediate fitness (the ease of optimizing each view) and long-term coverage gain (the value
of optimizing each view) over the view-coherent manifold. Building on the MaVOS, we further devise a
reconstruction pipeline that incorporates the per-view optimizability as a state control signal to
guide the joint optimization process through three key components: dynamic view scheduling, gated
positional encoding, and anti-score loss weighting. Experimental results on the benchmark dataset
demonstrate that ManifoldNeuS outperforms existing methods in terms of accurate pose estimation and
high-quality reconstruction, achieving robust joint optimization without known camera poses.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/pose-free-3d-reconstruction|Pose-Free 3D Reconstruction]]

## Source note

- [[sources/1718 - ManifoldNeuS - Manifold-aware View Optimizability for Pose-Free Neural Surface Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Xinxin, Wang, Xue, Zhou, Guoqing, Wang, Qing

