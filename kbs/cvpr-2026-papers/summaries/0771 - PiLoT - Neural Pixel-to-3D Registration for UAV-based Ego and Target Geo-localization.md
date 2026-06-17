---
doc_type: short
full_text: sources/0771 - PiLoT - Neural Pixel-to-3D Registration for UAV-based Ego and Target Geo-localization.md
---

# 0771. PiLoT: Neural Pixel-to-3D Registration for UAV-based Ego and Target Geo-localization

**Source type:** CVPR 2026 accepted paper
**Paper title:** PiLoT: Neural Pixel-to-3D Registration for UAV-based Ego and Target Geo-localization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_PiLoT_Neural_Pixel-to-3D_Registration_for_UAV-based_Ego_and_Target_Geo-localization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_PiLoT_Neural_Pixel-to-3D_Registration_for_UAV-based_Ego_and_Target_Geo-localization_CVPR_2026_paper.pdf

## Abstract-backed summary

We present PiLoT, a unified framework that tackles UAV-based ego and target geo-localization.
Conventional approaches rely on decoupled pipelines that fuse GNSS and Visual-Inertial Odometry
(VIO) for ego-pose estimation, and active sensors like laser rangefinders for target localization.
However, these methods are susceptible to failure in GNSS-denied environments and incur substantial
hardware costs and complexity. PiLoT breaks this paradigm by directly registering live video stream
against a geo-referenced 3D map. To achieve robust, accurate, and real-time performance, we
introduce three key contributions: 1) a Dual-Thread Engine that decouples map rendering from core
localization thread, ensuring both low latency while maintaining drift-free accuracy; 2) a
large-scale synthetic dataset with precise geometric annotations (camera pose, depth maps). This
dataset enables the training of a lightweight network that generalizes in a zero-shot manner from
simulation to real data; and 3) a Joint Neural-Guided Stochastic-Gradient Optimizer (JNGO) that
achieves robust convergence even under aggressive motion.Evaluations on a comprehensive set of
public and newly collected benchmarks show that PiLoT outperforms state-of-the-art methods while
running over 25 FPS on NVIDIA Jetson Orin platform. Our code and dataset are available at:
https://github.com/Choyaa/PiLoT.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Source note

- [[sources/0771 - PiLoT - Neural Pixel-to-3D Registration for UAV-based Ego and Target Geo-localization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Xiaoya, Wang, Long, Liu, Yan, Liu, Xinyi, Tan, Hanlin, Liu, Yu, Zhang, Maojun, Yan, Shen

