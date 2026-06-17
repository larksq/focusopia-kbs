---
doc_type: short
full_text: sources/1446 - GS-CLIP - Zero-shot 3D Anomaly Detection by Geometry-Aware Prompt and Synergistic View Representation Learning.md
---

# 1446. GS-CLIP: Zero-shot 3D Anomaly Detection by Geometry-Aware Prompt and Synergistic View Representation Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** GS-CLIP: Zero-shot 3D Anomaly Detection by Geometry-Aware Prompt and Synergistic View Representation Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_GS-CLIP_Zero-shot_3D_Anomaly_Detection_by_Geometry-Aware_Prompt_and_Synergistic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_GS-CLIP_Zero-shot_3D_Anomaly_Detection_by_Geometry-Aware_Prompt_and_Synergistic_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-shot 3D Anomaly Detection (ZS3DAD) is an emerging task that aims to detect anomalies in a
target dataset without any target training data, which is particularly important in scenarios
constrained by sample scarcity and data privacy concerns. While current methods adapt CLIP by
projecting 3D point clouds into 2D representations, they face challenges. The projection inherently
loses some geometric details, and the reliance on a single 2D modality provides an incomplete visual
understanding, limiting their ability to detect diverse anomaly types. To address these limitations,
we propose the Geometry-Aware Prompt and Synergistic View Representation Learning (GS-CLIP)
framework, which enables the model to identify geometric anomalies through a two-stage learning
process. In the stage 1, we dynamically generate text prompts embedded with 3D geometric priors.
These prompts contain global shape context and local defect information distilled by our Geometric
Defect Distillation Module (GDDM). In the stage 2, we introduce Synergistic View Representation
Learning architecture that processes rendered and depth images in parallel. A Synergistic Refinement
Module (SRM) subsequently fuses the features of both streams, capitalizing on their complementary
strengths. Comprehensive experimental results on four large-scale public datasets show that GS-CLIP
achieves superior performance in detection and segmentation. Code will be released upon acceptance.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/1446 - GS-CLIP - Zero-shot 3D Anomaly Detection by Geometry-Aware Prompt and Synergistic View Representation Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Zehao, Liu, An, Wang, Yan

