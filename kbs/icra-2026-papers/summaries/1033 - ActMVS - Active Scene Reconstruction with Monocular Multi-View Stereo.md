---
doc_type: short
full_text: sources/1033 - ActMVS - Active Scene Reconstruction with Monocular Multi-View Stereo.md
---

# 1033. ActMVS: Active Scene Reconstruction with Monocular Multi-View Stereo

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ActMVS: Active Scene Reconstruction with Monocular Multi-View Stereo
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.01367v1
- PDF: https://arxiv.org/pdf/2606.01367v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/enables-robots|Enables Robots]]
- [[concepts/high-quality|High Quality]]
- [[concepts/multi-view|Multi View]]

## Source note

- [[sources/1033 - ActMVS - Active Scene Reconstruction with Monocular Multi-View Stereo]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Guo Pu, Yixuan Han, Zhouhui Lian

