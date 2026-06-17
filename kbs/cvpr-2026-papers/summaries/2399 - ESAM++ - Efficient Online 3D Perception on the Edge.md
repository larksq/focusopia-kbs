---
doc_type: short
full_text: sources/2399 - ESAM++ - Efficient Online 3D Perception on the Edge.md
---

# 2399. ESAM++: Efficient Online 3D Perception on the Edge

**Source type:** CVPR 2026 accepted paper
**Paper title:** ESAM++: Efficient Online 3D Perception on the Edge
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ESAM_Efficient_Online_3D_Perception_on_the_Edge_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_ESAM_Efficient_Online_3D_Perception_on_the_Edge_CVPR_2026_paper.pdf

## Abstract-backed summary

Online 3D scene perception in real time is essential for robotics, AR/VR, and autonomous systems,
particularly in edge computing scenarios where computational resources are limited and privacy is
crucial. Recent state-of-the-art methods like EmbodiedSAM (ESAM) demonstrate the promise of online
3D perception by leveraging the Segment Anything Model (SAM) for real-time, fine-grained, and
generalized 3D instance segmentation. However, ESAM still relies on a computationally expensive 3D
sparse UNet for point cloud feature extraction, which accounts for the majority of the 3D inference
time, hindering its practicality on resource-constrained devices. In this paper, we propose ESAM++,
a lightweight and scalable alternative for online 3D scene perception tailored to edge devices
without GPU acceleration. Our method introduces a 3D Sparse Feature Pyramid Network (SFPN) that
efficiently captures multi-scale geometric features from streaming 3D point clouds while
significantly reducing computational overhead and model size. We evaluate our approach on four
challenging segmentation benchmarks, namely ScanNet, ScanNet200, SceneNN, and 3RScan, demonstrating
that our model achieves competitive accuracy with up to 3x faster inference with a 2x smaller model
size compared to ESAM, enabling practical deployment on edge devices.

## Key concepts

- [[concepts/3d-point-cloud-segmentation|3D Point Cloud Segmentation]]
- [[concepts/autonomous-driving|Autonomous Driving]]

## Source note

- [[sources/2399 - ESAM++ - Efficient Online 3D Perception on the Edge]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Qin, Aggarwal, Lavisha, Bandyopadhyay, Saptarashmi, Bahirwani, Vikas, Niethammer, Marc, Adeli, Ehsan, Colaco, Andrea

