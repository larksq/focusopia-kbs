---
doc_type: short
full_text: sources/2330 - Test-Time 3D Occupancy Prediction.md
---

# 2330. Test-Time 3D Occupancy Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Test-Time 3D Occupancy Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Test-Time_3D_Occupancy_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Test-Time_3D_Occupancy_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Self-supervised 3D occupancy prediction offers a promising solution for understanding complex
driving scenes without requiring costly 3D annotations. However, training dense occupancy decoders
to capture fine-grained geometry and semantics can demand hundreds of GPU hours, and once trained,
such models struggle to adapt to varying voxel resolutions or novel object categories without
extensive retraining. To overcome these limitations, we propose a practical and flexible test-time
occupancy prediction framework termed TT-Occ. Our method incrementally constructs, optimizes, and
voxelizes time-aware 3D Gaussians from raw sensor streams by integrating vision foundation models
(VFMs) at runtime. The flexible representation of 3D Gaussians enables voxelization at arbitrary
user-specified resolutions, while the strong generalization capability of VFMs supports accurate
perception and open-vocabulary recognition without requiring any network training or fine-tuning. To
validate the generality and effectiveness of our framework, we present two variants: a LiDAR-based
version and a vision-centric version, and conduct extensive experiments on the Occ3D-nuScenes and
nuCraft benchmarks under varying voxel resolutions. Experimental results show that TT-Occ
significantly outperforms existing computationally expensive pretrained self-supervised
counterparts. Code is available at https://github.com/Xian-Bei/TT-Occ.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/2330 - Test-Time 3D Occupancy Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Fengyi, Sun, Xiangyu, Yang, Huitong, Zhang, Zheng, Huang, Zi, Luo, Yadan

