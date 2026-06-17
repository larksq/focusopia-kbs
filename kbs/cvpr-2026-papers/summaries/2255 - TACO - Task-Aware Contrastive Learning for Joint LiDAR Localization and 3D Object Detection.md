---
doc_type: short
full_text: sources/2255 - TACO - Task-Aware Contrastive Learning for Joint LiDAR Localization and 3D Object Detection.md
---

# 2255. TACO: Task-Aware Contrastive Learning for Joint LiDAR Localization and 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** TACO: Task-Aware Contrastive Learning for Joint LiDAR Localization and 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xing_TACO_Task-Aware_Contrastive_Learning_for_Joint_LiDAR_Localization_and_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xing_TACO_Task-Aware_Contrastive_Learning_for_Joint_LiDAR_Localization_and_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Reliable navigation and decision-making of autonomous vehicles require both accurate localization
and object detection. Traditionally, these two tasks are handled separately, leading to redundant
computation and limited cross-task knowledge transfer. This paper proposes TACO, the first
Task-Aware COntrastive learning framework, which performs joint LiDAR localization and 3D object
detection within a single, unified network. TACO leverages contrastive learning to explicitly
decouple and align static geographic features for localization and object-centric features for
detection. This bidirectional mutual supervision not only enhances localization robustness in
dynamic environments by filtering dynamic noise but also boosts detection accuracy via effective
spatial context. Additionally, we propose OxfoLD, the first dataset that provides multi-traversal
LiDAR localization ground truth with rich 3D object annotations, thereby supporting task validation
across various times and weather conditions. Experimental results demonstrate that TACO achieves
state-of-the-art localization accuracy while maintaining competitive detection performance. The code
and dataset will be released.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2255 - TACO - Task-Aware Contrastive Learning for Joint LiDAR Localization and 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xing, Leyuan, Zhang, Huanjia, Pan, Dongyu, Wu, Hai, Xia, Qiming, Xiong, Kezheng, Li, Wen, Wen, Chenglu, Wang, Cheng

