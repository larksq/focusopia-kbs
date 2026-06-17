---
doc_type: short
full_text: sources/3379 - Few-Shot Incremental 3D Object Detection in Dynamic Indoor Environments.md
---

# 3379. Few-Shot Incremental 3D Object Detection in Dynamic Indoor Environments

**Source type:** CVPR 2026 accepted paper
**Paper title:** Few-Shot Incremental 3D Object Detection in Dynamic Indoor Environments
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Few-Shot_Incremental_3D_Object_Detection_in_Dynamic_Indoor_Environments_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Few-Shot_Incremental_3D_Object_Detection_in_Dynamic_Indoor_Environments_CVPR_2026_paper.pdf

## Abstract-backed summary

Incremental 3D object perception is a critical step toward embodied intelligence in dynamic indoor
environments. However, existing incremental 3D detection methods rely on extensive annotations of
novel classes for satisfactory performance. To address this limitation, we propose FI3Det, a
Few-shot Incremental 3D Detection framework that enables efficient 3D perception with only a few
novel samples by leveraging vision-language models (VLMs) to learn knowledge of unseen categories.
FI3Det introduces a VLM-guided unknown object learning module in the base stage to enhance
perception of unseen categories. Specifically, it employs VLMs to mine unknown objects and extract
comprehensive representations, including 2D semantic features and class-agnostic 3D bounding boxes.
To mitigate noise in these representations, a weighting mechanism is further designed to re-weight
the contributions of point- and box-level features based on their spatial locations and feature
consistency within each box. Moreover, FI3Det proposes a gated multimodal prototype imprinting
module, where category prototypes are constructed from aligned 2D semantic and 3D geometric features
to compute classification scores, which are then fused via a multimodal gating mechanism for novel
object detection. As the first framework for few-shot incremental 3D object detection, we establish
both batch and sequential evaluation settings on two datasets, ScanNet V2 and SUN RGB-D, where
FI3Det achieves strong and consistent improvements over baseline methods.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/3379 - Few-Shot Incremental 3D Object Detection in Dynamic Indoor Environments]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Yun, Qian, Jianjun, Yang, Jian, Xie, Jin, Zhao, Na

