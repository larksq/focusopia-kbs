---
doc_type: short
full_text: sources/1968 - Dense Metric Depth Completion from Sparse Direct Time-of-Flight Sensors.md
---

# 1968. Dense Metric Depth Completion from Sparse Direct Time-of-Flight Sensors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dense Metric Depth Completion from Sparse Direct Time-of-Flight Sensors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Dense_Metric_Depth_Completion_from_Sparse_Direct_Time-of-Flight_Sensors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Dense_Metric_Depth_Completion_from_Sparse_Direct_Time-of-Flight_Sensors_CVPR_2026_paper.pdf

## Abstract-backed summary

Direct Time-of-Flight (dToF) sensors provide highly accurate metric depth and are more robust than
indirect ToF systems in challenging real-world conditions. However, their high manufacturing cost
and limited photodiode array size produce depth maps that are extremely sparse, low-resolution, and
noisy, making them unsuitable for VR/XR, robotics, and 3D perception tasks that require dense metric
depth. Existing monocular and depth completion methods struggle to handle the unique sampling
patterns and hardware artifacts of dToF devices, and their performance often deteriorates
significantly under severe sparsity or noise. We present a generalizable framework for dense metric
depth completion from sparse dToF measurements, capable of operating across diverse sensor types,
sparsity levels, and noise conditions. Our model employs a depth-guided dual-branch Vision
Transformer encoder that processes RGB images and sparse dToF measurements separately, while a
masked joint attention module allows depth tokens to reliably guide image features without being
overwritten by them. A lightweight decoder reconstructs dense metric depth efficiently, without
diffusion-based or refinement-heavy post-processing. To address the scarcity of paired training
data, we introduce a comprehensive dToF simulation pipeline that reproduces the characteristics of
flash, sub-VGA flash, and rotating sensors, including hardware-induced degradation, irregular
sparsity, and realistic noise distributions. Trained entirely on synthetic data, our model achieves
strong zero-shot generalization across 6 datasets and 3 real dToF devices, outperforming
state-of-the-art approaches in both accuracy and computational efficiency. This establishes a robust
and practical solution for dense metric depth completion from sparse direct ToF sensors.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1968 - Dense Metric Depth Completion from Sparse Direct Time-of-Flight Sensors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Hakyeong, Wang, Ruicheng, Yao, Chengtang, Yang, Jiaolong, Kim, Min H.

