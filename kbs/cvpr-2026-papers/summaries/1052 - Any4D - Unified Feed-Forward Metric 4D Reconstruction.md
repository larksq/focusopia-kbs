---
doc_type: short
full_text: sources/1052 - Any4D - Unified Feed-Forward Metric 4D Reconstruction.md
---

# 1052. Any4D: Unified Feed-Forward Metric 4D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Any4D: Unified Feed-Forward Metric 4D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Karhade_Any4D_Unified_Feed-Forward_Metric_4D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Karhade_Any4D_Unified_Feed-Forward_Metric_4D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/1052 - Any4D - Unified Feed-Forward Metric 4D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Karhade, Jay, Keetha, Nikhil, Zhang, Yuchen, Gupta, Tanisha, Sharma, Akash, Scherer, Sebastian, Ramanan, Deva

