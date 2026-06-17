---
doc_type: source
venue: CVPR 2026
paper_index: 1550
---

# 1550. RHCNet: Residual-Guided Hierarchical Calibration Network for Robust Underwater Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_RHCNet_Residual-Guided_Hierarchical_Calibration_Network_for_Robust_Underwater_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_RHCNet_Residual-Guided_Hierarchical_Calibration_Network_for_Robust_Underwater_Object_Detection_CVPR_2026_paper.pdf
- Authors: Wang, Yueying, Guo, Yiteng, Zhang, Weidong, Wen, Jie, Shen, Liquan, Yan, Huaicheng, Xu, Xin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1550 - RHCNet - Residual-Guided Hierarchical Calibration Network for Robust Underwater Object Detection]]

## Concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Abstract

Underwater images commonly suffer from foreground-background ambiguity, loss of structural details,
and severely reduced contrast, which collectively make underwater object detection (UOD) an
inherently challenging task. To handle this issue, we present a residual-guided hierarchical
calibration network (RHCNet) designed to achieve more efficient and robust UOD, which comprises a
residual-guided feature enhancement module (RGFE) and a hierarchical feature calibration pyramid
module (HFCP). Concretely, RHCNet extends the standard ResNet-50 backbone by embedding the RGFE,
which effectively strengthens the representation of edge and texture features in blurry regions by
jointly leveraging convolutional operations and attention mechanisms to achieve more discriminative
feature extraction for UOD. Subsequently, the HFCP integrates a bottom-up semantic enhancement path
and a top-down fine-grained feature compensation path, while a K-means clustering-guided feature
calibration module is jointly employed to ensure multi-level cross-scale semantic consistency and
accurate alignment of salient region features. Extensive experiments on the DUO and UTDAC benchmark
datasets demonstrated that our RHCNet attains the highest AP scores of 70.53% and 53.35%,
respectively. Besides, our RHCNet also maintains excellent detection accuracy and strong
generalization capability on the COCO dataset for terrestrial scenarios. The code is available at
https://github.com/YitengGuo/RHCNet.

