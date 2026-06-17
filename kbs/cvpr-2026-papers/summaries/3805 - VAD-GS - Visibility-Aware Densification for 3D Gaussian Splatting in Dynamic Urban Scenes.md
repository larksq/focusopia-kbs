---
doc_type: short
full_text: sources/3805 - VAD-GS - Visibility-Aware Densification for 3D Gaussian Splatting in Dynamic Urban Scenes.md
---

# 3805. VAD-GS: Visibility-Aware Densification for 3D Gaussian Splatting in Dynamic Urban Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** VAD-GS: Visibility-Aware Densification for 3D Gaussian Splatting in Dynamic Urban Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_VAD-GS_Visibility-Aware_Densification_for_3D_Gaussian_Splatting_in_Dynamic_Urban_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_VAD-GS_Visibility-Aware_Densification_for_3D_Gaussian_Splatting_in_Dynamic_Urban_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian splatting (3DGS) has demonstrated impressive performance in synthesizing high-fidelity
novel views. Nonetheless, its effectiveness critically depends on the quality of the initialized
point cloud. Specifically, achieving uniform and complete point coverage over the underlying scene
structure requires overlapping observation frustums, an assumption that is often violated in
unbounded, dynamic urban environments. Training Gaussian models with partially initialized point
clouds often leads to distortions and artifacts, as camera rays may fail to intersect valid
surfaces, resulting in incorrect gradient propagation to Gaussian primitives associated with
occluded or invisible geometry. Additionally, existing densification strategies simply clone and
split Gaussian primitives from existing ones, incapable of reconstructing geometry from missing
structures. To address these limitations, we propose VAD-GS, a 3DGS framework tailored for geometry
recovery in challenging urban scenes. Our method identifies unreliable geometry structures via
voxel-based visibility reasoning, selects informative supporting views through diversity-aware view
selection, and recovers missing structures via multi-view stereo reconstruction. This design enables
the generation of new Gaussian primitives guided by reliable geometric priors, even in regions
lacking initial points. Extensive experiments on the Waymo and nuScenes datasets demonstrate that
VAD-GS outperforms state-of-the-art 3DGS approaches and significantly improves the quality of
reconstructed geometry for both static and dynamic objects.Source code will be released upon
publication.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3805 - VAD-GS - Visibility-Aware Densification for 3D Gaussian Splatting in Dynamic Urban Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yikang, Fan, Rui

