---
doc_type: short
full_text: sources/4019 - OmniVGGT - Omni-Modality Driven Visual Geometry Grounded Transformer.md
---

# 4019. OmniVGGT: Omni-Modality Driven Visual Geometry Grounded Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniVGGT: Omni-Modality Driven Visual Geometry Grounded Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_OmniVGGT_Omni-Modality_Driven_Visual_Geometry_Grounded_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_OmniVGGT_Omni-Modality_Driven_Visual_Geometry_Grounded_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

General 3D foundation models have started to lead the trend of unifying diverse vision tasks, yet
most assume RGB-only inputs and ignore readily available geometric cues (e.g., camera intrinsics,
poses, and depth maps). To address this issue, we introduce OmniVGGT, a novel framework that can
effectively benefit from an arbitrary number of auxiliary geometric modalities during both training
and inference. In our framework, a GeoAdapter is proposed to encode depth and camera
intrinsics/extrinsics into a spatial foundation model. It employs zero-initialized convolutions to
progressively inject geometric information without disrupting the foundation model's representation
space. This design ensures stable optimization with negligible overhead, maintaining inference speed
comparable to VGGT even with multiple additional inputs. Additionally, a stochastic multimodal
fusion regimen is proposed, which randomly samples modality subsets per instance during training.
This enables an arbitrary number of modality inputs during testing and promotes learning robust
spatial representations instead of overfitting to auxiliary cues. Extensive experiments on
monocular/multi-view depth estimation, multi-view stereo, and camera pose estimation demonstrate
that OmniVGGT outperforms prior methods with auxiliary inputs and achieves state-of-the-art results
even with RGB-only input. To further highlight its practical utility, we integrated OmniVGGT into
vision-language-action (VLA) models. The enhanced VLA model by OmniVGGT not only outperforms the
vanilla point-cloud-based baseline on mainstream benchmarks, but also effectively leverages
accessible auxiliary inputs to achieve consistent gains on robotic tasks. Project Page:
https://livioni.github.io/OmniVGGT-official/

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/4019 - OmniVGGT - Omni-Modality Driven Visual Geometry Grounded Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Haosong, Li, Hao, Dai, Yalun, Lan, Yushi, Luo, Yihang, Qi, Tianyu, Zhang, Zhengshen, Zhan, Yufeng, Zhang, Junfei, Xu, Wenchao, Liu, Ziwei

