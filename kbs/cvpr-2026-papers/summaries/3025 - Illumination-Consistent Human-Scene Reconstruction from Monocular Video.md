---
doc_type: short
full_text: sources/3025 - Illumination-Consistent Human-Scene Reconstruction from Monocular Video.md
---

# 3025. Illumination-Consistent Human-Scene Reconstruction from Monocular Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** Illumination-Consistent Human-Scene Reconstruction from Monocular Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Illumination-Consistent_Human-Scene_Reconstruction_from_Monocular_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Illumination-Consistent_Human-Scene_Reconstruction_from_Monocular_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing 3D humans and scenes from monocular videos is a challenging task, particularly due to
human motion, varying illumination, and dynamic scene shadows. While recent works have explored
scene disentanglement by jointly modeling humans and their surrounding scenes, they often overlook
illumination and shadow effects--resulting in inconsistent human appearance and degraded scene
realism. To address this gap, we propose a photometrically consistent integration of human and scene
reconstruction based on 3D Gaussian Splatting, with a key focus on modeling spatially-varying
illumination and shadows. Central to our method is a learnable light volume that provides localized
lighting cues to human Gaussians, enabling more realistic and consistent appearance synthesis. To
further ensure accurate human geometry and alignment, we adopt a two-stage reconstruction strategy:
we first optimize a human mesh and then anchor Gaussians to the refined surface. In addition, we
introduce an implicit shadow estimation module that disentangles cast shadows from the scene, thus
supporting plausible human shadow synthesis. Our framework also facilitates human relighting and
compositing into novel scenes with contextually appropriate lighting. Quantitative and qualitative
results demonstrate that our method achieves state-of-the-art performance, producing consistent
appearances, realistic illumination, and enhanced overall scene realism.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]

## Source note

- [[sources/3025 - Illumination-Consistent Human-Scene Reconstruction from Monocular Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Rongbin, Li, Wensheng, Zeng, Lingzhe, Wang, Dong, Gao, Chengying

