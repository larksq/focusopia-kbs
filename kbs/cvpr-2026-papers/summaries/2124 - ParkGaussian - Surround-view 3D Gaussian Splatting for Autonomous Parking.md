---
doc_type: short
full_text: sources/2124 - ParkGaussian - Surround-view 3D Gaussian Splatting for Autonomous Parking.md
---

# 2124. ParkGaussian: Surround-view 3D Gaussian Splatting for Autonomous Parking

**Source type:** CVPR 2026 accepted paper
**Paper title:** ParkGaussian: Surround-view 3D Gaussian Splatting for Autonomous Parking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_ParkGaussian_Surround-view_3D_Gaussian_Splatting_for_Autonomous_Parking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_ParkGaussian_Surround-view_3D_Gaussian_Splatting_for_Autonomous_Parking_CVPR_2026_paper.pdf

## Abstract-backed summary

Parking is a critical task for autonomous driving systems (ADS), with unique challenges in crowded
parking slots and GPS-denied environments. However, existing works focus on 2D parking slot
perception, mapping, and localization, 3D reconstruction remains underexplored, which is crucial for
capturing complex spatial geometry in parking scenarios. Naively improving the visual quality of
reconstructed parking scenes does not directly benefit autonomous parking, as the key entry point
for parking is the slots perception module. To address these limitations, we curate the first
benchmark named ParkRecon3D, specifically designed for parking scene reconstruction. It includes
sensor data from four surround-view fisheye cameras with calibrated extrinsics and dense parking
slot annotations. We then propose ParkGaussian, the first framework that integrates 3D Gaussian
Splatting (3DGS) for parking scene reconstruction. To further improve the alignment between
reconstruction and downstream parking slot detection, we introduce a slot-aware reconstruction
strategy that leverages existing parking perception methods to enhance the synthesis quality of slot
regions. Experiments on ParkRecon3D demonstrate that ParkGaussian achieves state-of-the-art
reconstruction quality and better preserves perception consistency for downstream tasks. The code
and dataset will be released.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2124 - ParkGaussian - Surround-view 3D Gaussian Splatting for Autonomous Parking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wei, Xiaobao, Ye, Zhangjie, Gu, Yuxiang, Zhu, Zunjie, Guo, Yunfei, Shen, Yingying, Zhao, Shan, Lu, Ming, Sun, Haiyang, Wang, Bing, Chen, Guang, Lu, Rongfeng, Ye, Hangjun

