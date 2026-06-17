---
doc_type: short
full_text: sources/2930 - Rethinking SNN Online Training and Deployment - Gradient-Coherent Learning via Hybrid-Driven LIF Model.md
---

# 2930. Rethinking SNN Online Training and Deployment: Gradient-Coherent Learning via Hybrid-Driven LIF Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking SNN Online Training and Deployment: Gradient-Coherent Learning via Hybrid-Driven LIF Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hao_Rethinking_SNN_Online_Training_and_Deployment_Gradient-Coherent_Learning_via_Hybrid-Driven_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hao_Rethinking_SNN_Online_Training_and_Deployment_Gradient-Coherent_Learning_via_Hybrid-Driven_CVPR_2026_paper.pdf

## Abstract-backed summary

Spiking Neural Networks (SNNs) are considered to have enormous potential in the future development
of Artificial Intelligence due to their brain-inspired and energy-efficient properties. Compared to
vanilla Spatial-Temporal Back-propagation (STBP) training methods, online training can effectively
avoid the risk of GPU memory explosion. However, current online learning frameworks cannot tackle
the gradient discrepancy problem between the forward and backward process, merely aiming to optimize
the GPU memory, resulting in no performance advantages compared to the STBP-based models in the
inference stage. To address the aforementioned challenges, we propose Hybrid-Driven Leaky
Integrate-and-Fire (HD-LIF) model family for efficient online learning, which respectively adopt
different spiking calculation mechanism in the upper-region and lower-region of the firing
threshold. We theoretically point out that our learning framework can effectively separate temporal
gradients and address the misalignment problem of surrogate gradients, as well as achieving
full-stage optimization towards learning precision, memory footprint and power consumption.
Experimental results have demonstrated that our scheme is enable to achieve state-of-the-art
performance for multiple evaluation metrics, breaking through the traditional paradigm of SNN online
training and deployment. Code is available at https://github.com/hzc1208/HD_LIF.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2930 - Rethinking SNN Online Training and Deployment - Gradient-Coherent Learning via Hybrid-Driven LIF Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hao, Zecheng, Huang, Yifan, Xu, Zijie, Liu, Wenxuan, Tang, Yuanhong, Yu, Zhaofei, Huang, Tiejun

