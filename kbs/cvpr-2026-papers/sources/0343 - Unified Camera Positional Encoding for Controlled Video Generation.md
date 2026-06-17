---
doc_type: source
venue: CVPR 2026
paper_index: 343
---

# 0343. Unified Camera Positional Encoding for Controlled Video Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Unified_Camera_Positional_Encoding_for_Controlled_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Unified_Camera_Positional_Encoding_for_Controlled_Video_Generation_CVPR_2026_paper.pdf
- Authors: Zhang, Cheng, Li, Boying, Wei, Meng, Cao, Yan-Pei, Gambardella, Camilo, Phung, Dinh, Cai, Jianfei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0343 - Unified Camera Positional Encoding for Controlled Video Generation]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Transformers have emerged as a universal backbone across 3D perception, video generation, and world
models for autonomous driving and embodied AI, where understanding camera geometry is essential for
grounding visual observations in three-dimensional space. However, existing camera encoding methods
often rely on simplified pinhole assumptions, restricting generalization across the diverse
intrinsics and lens distortions in real-world cameras. We introduce **Relative Ray Encoding**, a
geometry-consistent representation that unifies complete camera information, including 6-DoF poses,
intrinsics, and lens distortions. To evaluate its capability under diverse controllability demands,
we adopt camera-controlled text-to-video generation as a testbed task. Within this setting, we
further identify pitch and roll as two components effective for **Absolute Orientation Encoding**,
enabling full control over the initial camera orientation. Together, these designs form **UCPE
(Unified Camera Positional Encoding)**, which integrates into a pretrained video Diffusion
Transformer through a lightweight spatial attention adapter, adding **less than 1% trainable
parameters** while achieving state-of-the-art camera controllability and visual fidelity. To
facilitate systematic training and evaluation, we construct a large video dataset covering a wide
range of camera motions and lens types. Extensive experiments validate the effectiveness of UCPE in
camera-controllable video generation and highlight its potential as a general camera representation
for Transformers across future multi-view, video, and 3D tasks.

