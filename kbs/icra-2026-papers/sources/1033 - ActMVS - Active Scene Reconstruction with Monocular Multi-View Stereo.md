---
doc_type: source
venue: ICRA 2026
paper_index: 1033
---

# 1033. ActMVS: Active Scene Reconstruction with Monocular Multi-View Stereo

## Provenance

- arXiv: http://arxiv.org/abs/2606.01367v1
- PDF: https://arxiv.org/pdf/2606.01367v1
- Authors: Guo Pu, Yixuan Han, Zhouhui Lian
- Local PDF: not downloaded

## Linked summary

- [[summaries/1033 - ActMVS - Active Scene Reconstruction with Monocular Multi-View Stereo]]

## Concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/enables-robots|Enables Robots]]
- [[concepts/high-quality|High Quality]]
- [[concepts/multi-view|Multi View]]

## Abstract

Active scene reconstruction enables robots/UAVs to autonomously plan trajectories and reconstruct
environments without costly manual data acquisition. Unlike passive methods, active reconstruction
requires real-time construction of high-confidence occupancy maps for collision-free navigation.
Existing approaches rely on depth sensors for occupancy map updates, increasing platform cost and
weight. To advance spatial intelligence, we aim for a vision-only monocular solution. However,
current monocular scene reconstruction methods operate offline and fail to deliver globally
consistent dense depth at the frame rates required for robots/UAVs navigation. To bridge this gap,
we introduce ActMVS, the first framework for monocular active reconstruction. Our framework
integrates a view factor graph construction for informed Multi-View Stereo depth prediction, along
with a global depth optimization, to enable the online generation of high-quality, globally
consistent dense depth maps. This enables monocular robots/UAVs to maintain reliable occupancy maps
for safe trajectory planning during reconstruction. Experiments on Replica datasets demonstrate
performance competitive with RGB-D methods. Our code and data are available at
https://github.com/TrickyGo/ActMVS.

