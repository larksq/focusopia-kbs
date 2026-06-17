---
doc_type: short
full_text: sources/1022 - 3D Gaussian Splatting from Unposed Spike Stream.md
---

# 1022. 3D Gaussian Splatting from Unposed Spike Stream

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D Gaussian Splatting from Unposed Spike Stream
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_3D_Gaussian_Splatting_from_Unposed_Spike_Stream_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_3D_Gaussian_Splatting_from_Unposed_Spike_Stream_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has significantly advanced 3D reconstruction with its impressive
performance. However, its reliance on sharp images and precise camera pose priors limits its
effectiveness in high-speed scenarios. Recent advances have integrated spike cameras, a bio-inspired
sensor with high temporal resolution, to enhance 3DGS in such conditions. Although spike-based
methods reduce the need for sharp images, they still face challenges in achieving precise camera
pose estimation due to unstable observations and visual texture deficiency. To address these
challenges, we propose Nope-SGS, the first framework that reconstructs high-speed 3D scenes from
unposed captures of bio-inspired high-temporal-resolution spike cameras. To achieve robust 3D
reconstruction and pose estimation, we first reformulate the spike model from a probabilistic
perspective and extend its application to keyframing, effectively alleviating the instability caused
by spike streams. Building upon this foundation, we devise a progressive optimization framework to
facilitate swift 3D reconstruction. The experimental results demonstrate that our method achieves up
to 7.4 dB higher PSNR and 40% lower Absolute Trajectory Error (ATE) compared to state-of-the-art
methods under challenging high-speed scenarios while maintaining the fastest reconstruction speed
among spike-based methods.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1022 - 3D Gaussian Splatting from Unposed Spike Stream]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Yijia, Hu, Tong, Hu, Liwen, Ma, Lei, Huang, Tiejun

