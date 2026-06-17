---
doc_type: short
full_text: sources/1487 - MotionCrafter - Dense Geometry and Motion Reconstruction with a 4D VAE.md
---

# 1487. MotionCrafter: Dense Geometry and Motion Reconstruction with a 4D VAE

**Source type:** CVPR 2026 accepted paper
**Paper title:** MotionCrafter: Dense Geometry and Motion Reconstruction with a 4D VAE
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_MotionCrafter_Dense_Geometry_and_Motion_Reconstruction_with_a_4D_VAE_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_MotionCrafter_Dense_Geometry_and_Motion_Reconstruction_with_a_4D_VAE_CVPR_2026_paper.pdf

## Abstract-backed summary

We present MotionCrafter, a framework that leverages video generators to jointly reconstruct 4D
geometry and estimate dense motion from a monocular video. The key idea is a joint representation of
dense 3D point maps and 3D scene flows in a shared coordinate system, together with a 4D VAE
tailored to learn this representation effectively. Unlike prior work that strictly aligns 3D values
and latents with RGB VAE latents--despite their fundamentally different distributions--we show that
such alignment is unnecessary and can hurt performance. Instead, we propose a new data normalization
and VAE training strategy that better transfers diffusion priors and greatly improves reconstruction
quality. Extensive experiments on multiple datasets show that MotionCrafter achieves
state-of-the-art performance in both geometry reconstruction and dense scene flow estimation,
delivering 38.64% and 25.0% improvements in geometry and motion reconstruction, respectively, all
without any post-optimization.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]

## Source note

- [[sources/1487 - MotionCrafter - Dense Geometry and Motion Reconstruction with a 4D VAE]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Ruijie, Lu, Jiahao, Hu, Wenbo, Han, Xiaoguang, Cai, Jianfei, Shan, Ying, Zheng, Chuanxia

