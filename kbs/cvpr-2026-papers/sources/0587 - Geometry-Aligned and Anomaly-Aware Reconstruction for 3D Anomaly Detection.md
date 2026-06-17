---
doc_type: source
venue: CVPR 2026
paper_index: 587
---

# 0587. Geometry-Aligned and Anomaly-Aware Reconstruction for 3D Anomaly Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Geometry-Aligned_and_Anomaly-Aware_Reconstruction_for_3D_Anomaly_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Geometry-Aligned_and_Anomaly-Aware_Reconstruction_for_3D_Anomaly_Detection_CVPR_2026_paper.pdf
- Authors: Wu, Linchun, Zou, Qin, Yue, Yuanhao, Wang, Zhongyuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0587 - Geometry-Aligned and Anomaly-Aware Reconstruction for 3D Anomaly Detection]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Abstract

Point cloud anomaly detection is crucial in automated manufacturing, with reconstruction-based
diffusion methods emerging as a mainstream solution. However, these approaches still face two major
challenges: (1) geometry violation, where random noise perturbations deviate from local surface
normals, causing structural distortion; and (2) undistinguished reference regions, where uniformly
applied coarse anomaly embeddings during denoising blur normal details and impede accurate anomaly
recovery. To address these issues, we propose AARD, a geometry-aligned and anomaly-aware diffusion
reconstruction framework. We argue that high-fidelity anomaly detection requires a principled
reformulation of the diffusion process: noise should align with geometry to preserve structures, and
reconstruction can be better guided by anomaly-aware references to discriminatively recover normal
details while correcting defects. AARD progressively aligns noise directions with vertex normals
while maintaining vertex-graph consistency, and employs an adaptive transformer that assigns normal
references to anomalous regions and input references to normal areas. Experiments on
Anomaly-ShapeNet and Real3D-AD show that AARD consistently outperforms state-of-the-art approaches,
achieving superior geometric fidelity and robust anomaly localization.

