---
doc_type: source
venue: CVPR 2026
paper_index: 807
---

# 0807. LiREC-Net: A Target-Free and Learning-Based Network for LiDAR, RGB, and Event Calibration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dash_LiREC-Net_A_Target-Free_and_Learning-Based_Network_for_LiDAR_RGB_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dash_LiREC-Net_A_Target-Free_and_Learning-Based_Network_for_LiDAR_RGB_and_CVPR_2026_paper.pdf
- Authors: Dash, Aditya Ranjan, Battrawy, Ramy, Schuster, René, Stricker, Didier
- Local PDF: not downloaded

## Linked summary

- [[summaries/0807 - LiREC-Net - A Target-Free and Learning-Based Network for LiDAR, RGB, and Event Calibration]]

## Concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/event-based-vision|Event-Based Vision]]

## Abstract

Advanced autonomous systems rely on multi-sensor fusion for safer and more robust perception. To
enable effective fusion, calibrating directly from natural driving scenes (i.e., target-free) with
high accuracy is crucial for precise multi-sensor alignment. Existing learning-based calibration
methods are typically designed for only a single pair of sensor modalities (i.e., a bi-modal setup).
Unlike these methods, we propose LiREC-Net, a target-free, learning-based calibration network that
jointly calibrates multiple sensor modality pairs, including LiDAR, RGB, and event data, within a
unified framework. To reduce redundant computation and improve efficiency, we introduce a shared
LiDAR representation that leverages features from both its 3D nature and projected depth map,
ensuring better consistency across modalities. Trained and evaluated on established datasets, such
as KITTI and DSEC, our LiREC-Net achieves competitive performance to bi-modal models and sets a new
strong baseline for the tri-modal use case.

