---
doc_type: short
full_text: sources/0886 - DroneKey++ - A Size Prior-Free Method and New Benchmark for Drone 3D Pose Estimation from Sequential Images.md
---

# 0886. DroneKey++: A Size Prior-Free Method and New Benchmark for Drone 3D Pose Estimation from Sequential Images

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DroneKey++: A Size Prior-Free Method and New Benchmark for Drone 3D Pose Estimation from Sequential Images
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.06211v1
- PDF: https://arxiv.org/pdf/2602.06211v1

## Abstract-backed summary

Accurate 3D pose estimation of drones is essential for security and surveillance systems. However,
existing methods often rely on prior drone information such as physical sizes or 3D meshes. At the
same time, current datasets are small-scale, limited to single models, and collected under
constrained environments, which makes reliable validation of generalization difficult. We present
DroneKey++, a prior-free framework that jointly performs keypoint detection, drone classification,
and 3D pose estimation. The framework employs a keypoint encoder for simultaneous keypoint detection
and classification, and a pose decoder that estimates 3D pose using ray-based geometric reasoning
and class embeddings. To address dataset limitations, we construct 6DroneSyn, a large-scale
synthetic benchmark with over 50K images covering 7 drone models and 88 outdoor backgrounds,
generated using 360-degree panoramic synthesis. Experiments show that DroneKey++ achieves MAE 17.34
deg and MedAE 17.1 deg for rotation, MAE 0.135 m and MedAE 0.242 m for translation, with inference
speeds of 19.25 FPS (CPU) and 414.07 FPS (GPU), demonstrating both strong generalization across
drone models and suitability for real-time applications. The dataset is publicly available.

## Key concepts

- [[concepts/constrained-environments|Constrained Environments]]
- [[concepts/methods-often|Methods Often]]
- [[concepts/often-rely|Often Rely]]
- [[concepts/pose-estimation|Pose Estimation]]

## Source note

- [[sources/0886 - DroneKey++ - A Size Prior-Free Method and New Benchmark for Drone 3D Pose Estimation from Sequential Images]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Seo-Bin Hwang, Yeong-Jun Cho

