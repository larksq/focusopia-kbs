---
doc_type: source
venue: CVPR 2026
paper_index: 581
---

# 0581. DynamicVGGT: Learning Dynamic Point Maps for 4D Scene Reconstruction in Autonomous Driving

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_DynamicVGGT_Learning_Dynamic_Point_Maps_for_4D_Scene_Reconstruction_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_DynamicVGGT_Learning_Dynamic_Point_Maps_for_4D_Scene_Reconstruction_in_CVPR_2026_paper.pdf
- Authors: He, Zhuolin, Li, Jing, Li, Guanghao, Chen, Xiaolei, Tang, Jiacheng, Zhang, Siyang, Jin, Zhounan, Cai, Feipeng, Li, Bin, Pu, Jian, Cai, Jia, Xue, Xiangyang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0581 - DynamicVGGT - Learning Dynamic Point Maps for 4D Scene Reconstruction in Autonomous Driving]]

## Concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

Dynamic scene reconstruction in autonomous driving remains a fundamental challenge due to
significant temporal variations, moving objects, and complex scene dynamics. Existing feed-forward
3D models have demonstrated strong performance in static reconstruction but still struggle to
capture dynamic motion. To address these limitations, we propose DynamicVGGT, a unified feed-forward
framework that extends VGGT from static 3D perception to dynamic 4D reconstruction. Our goal is to
model point motion within feed-forward 3D models in a dynamic and temporally coherent manner. To
this end, we jointly predict the current and future point maps within a shared reference coordinate
system, allowing the model to implicitly learn dynamic point representations through temporal
correspondence. To efficiently capture temporal dependencies, we introduce a Motion-aware Temporal
Attention (MTA) module that learns motion continuity. Furthermore, we design a Dynamic 3D Gaussian
Splatting Head (DGSH) that explicitly models point motion by predicting Gaussian velocities using
learnable motion tokens under scene flow supervision. It refines dynamic geometry through continuous
3D Gaussian optimization. Extensive experiments on autonomous driving datasets demonstrate that
DynamicVGGT significantly outperforms existing methods in reconstruction accuracy and temporal
consistency, achieving robust feed-forward 4D dynamic scene reconstruction under complex driving
scenarios.

