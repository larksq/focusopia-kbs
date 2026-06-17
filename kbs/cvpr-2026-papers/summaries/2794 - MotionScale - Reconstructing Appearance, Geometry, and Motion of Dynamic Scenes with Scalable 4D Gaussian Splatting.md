---
doc_type: short
full_text: sources/2794 - MotionScale - Reconstructing Appearance, Geometry, and Motion of Dynamic Scenes with Scalable 4D Gaussian Splatting.md
---

# 2794. MotionScale: Reconstructing Appearance, Geometry, and Motion of Dynamic Scenes with Scalable 4D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** MotionScale: Reconstructing Appearance, Geometry, and Motion of Dynamic Scenes with Scalable 4D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_MotionScale_Reconstructing_Appearance_Geometry_and_Motion_of_Dynamic_Scenes_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_MotionScale_Reconstructing_Appearance_Geometry_and_Motion_of_Dynamic_Scenes_with_CVPR_2026_paper.pdf

## Abstract-backed summary

Realistic reconstruction of dynamic 4D scenes from monocular videos is essential for understanding
the physical world. Despite recent progress in neural rendering, existing methods often struggle to
recover accurate 3D geometry and temporally consistent motion in complex environments. To address
these challenges, we propose MotionScale, a 4D Gaussian Splatting framework that scales efficiently
to large scenes and extended sequences while maintaining high-fidelity structural and motion
coherence. At the core of our approach is a scalable motion field parameterized by cluster-centric
basis transformations that adaptively expand to capture diverse and evolving motion patterns. To
ensure robust reconstruction over long durations, we introduce a progressive optimization strategy
comprising two decoupled propagation stages: 1) A background extension stage that adapts to newly
visible regions, refines camera poses, and explicitly models transient shadows; 2) A foreground
propagation stage that enforces motion consistency through a specialized three-stage refinement
process. Extensive experiments on challenging real-world benchmarks demonstrate that MotionScale
significantly outperforms state-of-the-art methods in both reconstruction quality and temporal
stability. Project page: https://hrzhou2.github.io/motion-scale-web/.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2794 - MotionScale - Reconstructing Appearance, Geometry, and Motion of Dynamic Scenes with Scalable 4D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Haoran, Lee, Gim Hee

