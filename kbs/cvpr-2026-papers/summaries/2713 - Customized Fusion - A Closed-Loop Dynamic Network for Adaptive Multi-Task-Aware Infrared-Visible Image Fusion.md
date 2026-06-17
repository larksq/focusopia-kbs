---
doc_type: short
full_text: sources/2713 - Customized Fusion - A Closed-Loop Dynamic Network for Adaptive Multi-Task-Aware Infrared-Visible Image Fusion.md
---

# 2713. Customized Fusion: A Closed-Loop Dynamic Network for Adaptive Multi-Task-Aware Infrared-Visible Image Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Customized Fusion: A Closed-Loop Dynamic Network for Adaptive Multi-Task-Aware Infrared-Visible Image Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Customized_Fusion_A_Closed-Loop_Dynamic_Network_for_Adaptive_Multi-Task-Aware_Infrared-Visible_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Customized_Fusion_A_Closed-Loop_Dynamic_Network_for_Adaptive_Multi-Task-Aware_Infrared-Visible_CVPR_2026_paper.pdf

## Abstract-backed summary

Infrared-visible image fusion aims to integrate complementary information for robust visual
understanding, but existing fusion methods struggle with simultaneously adapting to multiple
downstream tasks. To address this issue, we propose a Closed-Loop Dynamic Network (CLDyN) that can
adaptively respond to the semantic requirements of diverse downstream tasks for task-customized
image fusion. Specifically, CLDyN introduces a closed-loop optimization mechanism that establishes a
semantic transmission chain to achieve explicit feedback from downstream tasks to the fusion network
through a Requirement-driven Semantic Compensation (RSC) module. The RSC module leverages a Basis
Vector Bank (BVB) and an Architecture-Adaptive Semantic Injection (A2SI) block to customize the
network architecture according to task requirements, thereby enabling task-specific semantic
compensation and allowing the fusion network to actively adapt to diverse tasks without retraining.
To promote semantic compensation, a reward-penalty strategy is introduced to reward or penalize the
RSC module based on task performance variations. Experiments on the M3FD, FMB, and VT5000 datasets
demonstrate that CLDyN not only maintains high fusion quality but also exhibits strong multi-task
adaptability. The code is available at https://github.com/YR0211/CLDyN.

## Key concepts

- [[concepts/image-fusion|Image Fusion]]
- [[concepts/infrared-visible-image-fusion|Infrared-Visible Image Fusion]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/2713 - Customized Fusion - A Closed-Loop Dynamic Network for Adaptive Multi-Task-Aware Infrared-Visible Image Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zengyi, Liu, Yu, Cheng, Juan, Zhu, Zhiqin, Zhang, Yafei, Li, Huafeng

