---
doc_type: source
venue: CVPR 2026
paper_index: 1052
---

# 1052. Any4D: Unified Feed-Forward Metric 4D Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Karhade_Any4D_Unified_Feed-Forward_Metric_4D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Karhade_Any4D_Unified_Feed-Forward_Metric_4D_Reconstruction_CVPR_2026_paper.pdf
- Authors: Karhade, Jay, Keetha, Nikhil, Zhang, Yuchen, Gupta, Tanisha, Sharma, Akash, Scherer, Sebastian, Ramanan, Deva
- Local PDF: not downloaded

## Linked summary

- [[summaries/1052 - Any4D - Unified Feed-Forward Metric 4D Reconstruction]]

## Concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

We present Any4D, a scalable multi-view transformer for metric-scale, dense feed-forward 4D
reconstruction. Any4D directly generates per-pixel motion and geometry predictions for N frames, in
contrast to prior work that typically focuses on either 2-view dense scene flow or sparse 3D point
tracking. Moreover, unlike other recent methods for 4D reconstruction from monocular RGB videos,
Any4D can process additional modalities and sensors such as RGB-D frames, IMU-based egomotion, and
Radar Doppler measurements, when available. One of the key innovations that allows for such a
flexible framework is a modular representation of a 4D scene; specifically, per-view 4D predictions
are encoded using a variety of egocentric factors (depthmaps and camera intrinsics) represented in
local camera coordinates, and allocentric factors (camera extrinsics and scene flow) represented in
global world coordinates. We achieve superior performance across diverse setups - both in terms of
accuracy (2-3X lower error) and compute efficiency (15X faster) - opening avenues for multiple
downstream applications.

