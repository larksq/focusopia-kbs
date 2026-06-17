---
doc_type: source
venue: CVPR 2026
paper_index: 1649
---

# 1649. RAM: Recover Any 3D Human Motion in-the-Wild

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_RAM_Recover_Any_3D_Human_Motion_in-the-Wild_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_RAM_Recover_Any_3D_Human_Motion_in-the-Wild_CVPR_2026_paper.pdf
- Authors: Jia, Sen, Zhu, Ning, Zhong, Jinqin, Zhou, Jiale, Zhang, Huaping, Hwang, Jenq-Neng, Li, Lei
- Local PDF: not downloaded

## Linked summary

- [[summaries/1649 - RAM - Recover Any 3D Human Motion in-the-Wild]]

## Concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]

## Abstract

Recovering 3D human motion from monocular videos in-the-wild remains challenging due to occlusions,
rapid movements, and viewpoint variations. To address these challenges, we introduce
**Recover-Anyone Module (RAM)**, a unified framework for real-time and accurate 3D human motion
reconstruction. RAM incorporates a motion-aware semantic tracker with adaptive Kalman filtering to
achieve robust identity association under severe occlusions and dynamic interactions. A
memory-augmented Temporal HMR module further enhances human motion reconstruction by injecting
spatio-temporal priors for consistent and smooth motion estimation. Moreover, a lightweight
Predictor module forecasts future poses to maintain reconstruction continuity, while a gated
combiner adaptively fuses reconstructed and predicted features to ensure coherence and robustness.
Experiments on in-the-wild multi-person benchmarks such as PoseTrack and 3DPW, demonstrate that RAM
substantially outperforms previous state-of-the-art in both Zero-shot tracking stability and 3D
accuracy, offering a generalizable paradigm for markerless 3D human motion capture in-the-wild.

