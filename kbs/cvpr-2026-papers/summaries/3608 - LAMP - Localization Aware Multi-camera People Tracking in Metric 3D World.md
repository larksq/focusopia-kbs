---
doc_type: short
full_text: sources/3608 - LAMP - Localization Aware Multi-camera People Tracking in Metric 3D World.md
---

# 3608. LAMP: Localization Aware Multi-camera People Tracking in Metric 3D World

**Source type:** CVPR 2026 accepted paper
**Paper title:** LAMP: Localization Aware Multi-camera People Tracking in Metric 3D World
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_LAMP_Localization_Aware_Multi-camera_People_Tracking_in_Metric_3D_World_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_LAMP_Localization_Aware_Multi-camera_People_Tracking_in_Metric_3D_World_CVPR_2026_paper.pdf

## Abstract-backed summary

Tracking 3D human motion from egocentric, multi-camera devices is challenged by severe egomotion and
partial visibility or occlusions. Existing methods are designed for monocular video often recorded
from static or slowly-moving cameras and cannot easily leverage multi-view, calibrated and localized
input. This makes them brittle and prone to fail on dynamic egocentric captures. We propose LAMP
(Localization Aware Multi-camera People Tracking): a novel, simple framework to solve this via early
disentanglement of observer and target motion. LAMP introduces a two-step process: First, we
leverage the device's known 6-DoF pose and calibration to convert detected 2D body keypoints from
all cameras over a temporal window into a unified 3D world reference frame. Second, an
end-to-end-trained Transformer model fits 3D human motion directly to this spatio-temporal ray cloud
in world coordinates. This "lift-then-fit" approach allows to learn and leverage a natural prior
over world-space human motion, as well as providing an elegant framework to flexibly incorporate
information from multiple, temporally asynchronous, partially observing, and moving cameras. LAMP
achieves state-of-the-art results on monocular benchmarks, while significantly outperforming
baselines for our targeted egocentric multi-camera setting.

## Key concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/3608 - LAMP - Localization Aware Multi-camera People Tracking in Metric 3D World]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Nan, Straub, Julian, Zhang, Fan, Newcombe, Richard, Engel, Jakob, Ma, Lingni

