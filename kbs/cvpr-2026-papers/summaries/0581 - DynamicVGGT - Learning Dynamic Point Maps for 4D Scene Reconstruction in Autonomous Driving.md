---
doc_type: short
full_text: sources/0581 - DynamicVGGT - Learning Dynamic Point Maps for 4D Scene Reconstruction in Autonomous Driving.md
---

# 0581. DynamicVGGT: Learning Dynamic Point Maps for 4D Scene Reconstruction in Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** DynamicVGGT: Learning Dynamic Point Maps for 4D Scene Reconstruction in Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_DynamicVGGT_Learning_Dynamic_Point_Maps_for_4D_Scene_Reconstruction_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_DynamicVGGT_Learning_Dynamic_Point_Maps_for_4D_Scene_Reconstruction_in_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/0581 - DynamicVGGT - Learning Dynamic Point Maps for 4D Scene Reconstruction in Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Zhuolin, Li, Jing, Li, Guanghao, Chen, Xiaolei, Tang, Jiacheng, Zhang, Siyang, Jin, Zhounan, Cai, Feipeng, Li, Bin, Pu, Jian, Cai, Jia, Xue, Xiangyang

