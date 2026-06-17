---
doc_type: short
full_text: sources/1097 - Benchmarking Multi-View BEV Object Detection with Mixed Pinhole and Fisheye Cameras.md
---

# 1097. Benchmarking Multi-View BEV Object Detection with Mixed Pinhole and Fisheye Cameras

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Benchmarking Multi-View BEV Object Detection with Mixed Pinhole and Fisheye Cameras
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.27818v1
- PDF: https://arxiv.org/pdf/2603.27818v1

## Abstract-backed summary

Modern autonomous driving systems increasingly rely on mixed camera configurations with pinhole and
fisheye cameras for full view perception. However, Bird's-Eye View (BEV) 3D object detection models
are predominantly designed for pinhole cameras, leading to performance degradation under fisheye
distortion. To bridge this gap, we introduce a multi-view BEV detection benchmark with mixed cameras
by converting KITTI-360 into nuScenes format. Our study encompasses three adaptations: rectification
for zero-shot evaluation and fine-tuning of nuScenes-trained models, distortion-aware view
transformation modules (VTMs) via the MEI camera model, and polar coordinate representations to
better align with radial distortion. We systematically evaluate three representative BEV
architectures, BEVFormer, BEVDet and PETR, across these strategies. We demonstrate that
projection-free architectures are inherently more robust and effective against fisheye distortion
than other VTMs. This work establishes the first real-data 3D detection benchmark with fisheye and
pinhole images and provides systematic adaptation and practical guidelines for designing robust and
cost-effective 3D perception systems. The code is available at
https://github.com/CesarLiu/FishBEVOD.git.

## Key concepts

- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/multi-view|Multi View]]

## Source note

- [[sources/1097 - Benchmarking Multi-View BEV Object Detection with Mixed Pinhole and Fisheye Cameras]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiangzhong Liu, Hao Shen

