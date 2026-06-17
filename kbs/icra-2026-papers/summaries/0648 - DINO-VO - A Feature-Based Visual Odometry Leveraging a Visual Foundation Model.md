---
doc_type: short
full_text: sources/0648 - DINO-VO - A Feature-Based Visual Odometry Leveraging a Visual Foundation Model.md
---

# 0648. DINO-VO: A Feature-Based Visual Odometry Leveraging a Visual Foundation Model

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DINO-VO: A Feature-Based Visual Odometry Leveraging a Visual Foundation Model
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.13145v1
- PDF: https://arxiv.org/pdf/2507.13145v1

## Abstract-backed summary

Learning-based monocular visual odometry (VO) poses robustness, generalization, and efficiency
challenges in robotics. Recent advances in visual foundation models, such as DINOv2, have improved
robustness and generalization in various vision tasks, yet their integration in VO remains limited
due to coarse feature granularity. In this paper, we present DINO-VO, a feature-based VO system
leveraging DINOv2 visual foundation model for its sparse feature matching. To address the
integration challenge, we propose a salient keypoints detector tailored to DINOv2's coarse features.
Furthermore, we complement DINOv2's robust-semantic features with fine-grained geometric features,
resulting in more localizable representations. Finally, a transformer-based matcher and
differentiable pose estimation layer enable precise camera motion estimation by learning good
matches. Against prior detector-descriptor networks like SuperPoint, DINO-VO demonstrates greater
robustness in challenging environments. Furthermore, we show superior accuracy and generalization of
the proposed feature descriptors against standalone DINOv2 coarse features. DINO-VO outperforms
prior frame-to-frame VO methods on the TartanAir and KITTI datasets and is competitive on EuRoC
dataset, while running efficiently at 72 FPS with less than 1GB of memory usage on a single GPU.
Moreover, it performs competitively against Visual SLAM systems on outdoor driving scenarios,
showcasing its generalization capabilities.

## Key concepts

- [[concepts/inertial-odometry|Inertial Odometry]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/recent-advances|Recent Advances]]
- [[concepts/remains-limited|Remains Limited]]

## Source note

- [[sources/0648 - DINO-VO - A Feature-Based Visual Odometry Leveraging a Visual Foundation Model]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Maulana Bisyir Azhari, David Hyunchul Shim

