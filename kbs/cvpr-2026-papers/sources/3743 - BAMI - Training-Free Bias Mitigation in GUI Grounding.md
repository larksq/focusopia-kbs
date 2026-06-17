---
doc_type: source
venue: CVPR 2026
paper_index: 3743
---

# 3743. BAMI: Training-Free Bias Mitigation in GUI Grounding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_BAMI_Training-Free_Bias_Mitigation_in_GUI_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_BAMI_Training-Free_Bias_Mitigation_in_GUI_Grounding_CVPR_2026_paper.pdf
- Authors: Zhang, Borui, Zhang, Bo, Wang, Bo, Zheng, Wenzhao, Cheng, Yuhao, Tang, Liang, Yan, Yiqiang, Zhou, Jie, Lu, Jiwen
- Local PDF: not downloaded

## Linked summary

- [[summaries/3743 - BAMI - Training-Free Bias Mitigation in GUI Grounding]]

## Concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/gui-agents|GUI Agents]]
- [[concepts/gui-grounding|GUI Grounding]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

GUI grounding is a critical capability for enabling GUI agents to execute tasks such as clicking and
dragging. However, in complex scenarios like the ScreenSpot-Pro benchmark, existing models often
suffer from suboptimal performance. Utilizing the proposed Masked Prediction Distribution (MPD)
attribution method, we identify that the primary sources of errors are twofold: high image
resolution (leading to precision bias) and intricate interface elements (resulting in ambiguity
bias). To address these challenges, we introduce Bias-Aware Manipulation Inference (BAMI), which
incorporates two key manipulations, coarse-to-fine focus and candidate selection, to effectively
mitigate these biases. Our extensive experimental results demonstrate that BAMI significantly
enhances the accuracy of various GUI grounding models in a training-free setting. For instance,
applying our method to the TianXi-Action-7B model boosts its accuracy on the ScreenSpot-Pro
benchmark from 51.9% to 57.8%. Furthermore, ablation studies confirm the robustness of the BAMI
approach across diverse parameter configurations, highlighting its stability and effectiveness.

