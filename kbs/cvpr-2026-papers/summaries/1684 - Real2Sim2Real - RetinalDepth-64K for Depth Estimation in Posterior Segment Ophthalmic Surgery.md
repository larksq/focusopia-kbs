---
doc_type: short
full_text: sources/1684 - Real2Sim2Real - RetinalDepth-64K for Depth Estimation in Posterior Segment Ophthalmic Surgery.md
---

# 1684. Real2Sim2Real: RetinalDepth-64K for Depth Estimation in Posterior Segment Ophthalmic Surgery

**Source type:** CVPR 2026 accepted paper
**Paper title:** Real2Sim2Real: RetinalDepth-64K for Depth Estimation in Posterior Segment Ophthalmic Surgery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dong_Real2Sim2Real_RetinalDepth-64K_for_Depth_Estimation_in_Posterior_Segment_Ophthalmic_Surgery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dong_Real2Sim2Real_RetinalDepth-64K_for_Depth_Estimation_in_Posterior_Segment_Ophthalmic_Surgery_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate depth estimation is crucial for 3D reconstruction and precise navigation in posterior
segment ophthalmic surgery. However, acquiring annotated data remains challenging due to the
impracticality of depth sensors under surgical microscopes. To overcome this limitation, we
introduce RetinalDepth, a novel synthetic dataset comprising 44,800 temporal stereo image pairs
across 896 diverse scenes for posterior segment surgery, developed via a Real2Sim2Real pipeline. In
the Real-to-Sim phase, we model anatomically accurate eyes and instruments in Blender, integrating
ultra-wide-field retinal textures, refractive aqueous humor, and dynamic trajectories, enhanced by
post-processing for realism. RetinalDepth provides synchronized left and right RGB frames with
pixel-perfect depth maps, surface normals, instrument segmentation masks, and camera parameters,
enabling robust training of monocular, stereo, and video depth estimation models. In the Sim-to-Real
phase, we introduce temporal depth variance, a novel metric for quantifying the stability of
frame-to-frame depth estimation. Fine-tuning on RetinalDepth significantly boosts model performance
on both synthetic and real surgical videos, enhancing generalization, surgical precision, and novice
training. As the first synthetic benchmark for posterior segment surgery, RetinalDepth bridges the
sim-to-real gap in ophthalmic computer vision.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1684 - Real2Sim2Real - RetinalDepth-64K for Depth Estimation in Posterior Segment Ophthalmic Surgery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dong, Bingwen, Liu, Gan, Lu, Xiaoxi, Chen, Guangcheng, Zhang, Jialu, Hu, Yan, Zhang, Xiaoqing, Liu, Jiang

