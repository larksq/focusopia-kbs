---
doc_type: short
full_text: sources/2101 - Wave-Former - Through-Occlusion 3D Reconstruction via Wireless Shape Completion.md
---

# 2101. Wave-Former: Through-Occlusion 3D Reconstruction via Wireless Shape Completion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Wave-Former: Through-Occlusion 3D Reconstruction via Wireless Shape Completion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dodds_Wave-Former_Through-Occlusion_3D_Reconstruction_via_Wireless_Shape_Completion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dodds_Wave-Former_Through-Occlusion_3D_Reconstruction_via_Wireless_Shape_Completion_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Wave-Former, a novel method capable of high-accuracy 3D shape reconstruction for
completely occluded, diverse, everyday objects. This capability can open new applications spanning
robotics, augmented reality, and logistics. Our approach leverages millimeter-wave (mmWave) wireless
signals, which can penetrate common occlusions and reflect off hidden objects. In contrast to past
mmWave reconstruction methods, which suffer from limited coverage and high noise, Wave-Former
introduces a physics-aware shape completion model capable of inferring full 3D geometry. At the
heart of Wave-Former's design is a novel three-stage pipeline which bridges raw wireless signals
with recent advancements in vision-based shape completion by incorporating physical properties of
mmWave signals. The pipeline proposes candidate geometric surfaces, employs a transformer-based
shape completion model designed specifically for mmWave signals, and finally performs entropy-guided
surface selection. This enables Wave-Former to be trained using entirely synthetic point-clouds,
while demonstrating impressive generalization to real-world data. In head-to-head comparisons with
state-of-the-art baselines, Wave-Former raises recall from 54% to 72% while maintaining a high
precision of 85%.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/point-cloud-completion|Point Cloud Completion]]

## Source note

- [[sources/2101 - Wave-Former - Through-Occlusion 3D Reconstruction via Wireless Shape Completion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dodds, Laura, Lam, Maisy, Akbar, Waleed, Cheng, Yibo, Adib, Fadel

