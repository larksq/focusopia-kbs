---
doc_type: source
venue: CVPR 2026
paper_index: 898
---

# 0898. Robust Spiking Neural Networks by Temporal Mutual Information

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Robust_Spiking_Neural_Networks_by_Temporal_Mutual_Information_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Robust_Spiking_Neural_Networks_by_Temporal_Mutual_Information_CVPR_2026_paper.pdf
- Authors: Xu, Mengting, Gu, Shi, Lin, Peng, Ma, De, Tang, Huajin, Zheng, Qian, Pan, Gang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0898 - Robust Spiking Neural Networks by Temporal Mutual Information]]

## Concepts

- [[concepts/event-cameras|Event Cameras]]

## Abstract

Spiking Neural Networks (SNNs) have attracted increasing attention for their biologically inspired
temporal dynamics. As their applications expand, understanding their robustness has become an
important research focus. However, little is known about how the intrinsic temporal properties of
SNNs affect robustness. In this work, we revisit SNN robustness from an information-theoretic
perspective and reveal the pivotal role of temporal dynamics. We establish a theoretical link
between robustness error and the mutual information (MI) between inputs and latent representations
along the temporal dimension, grounded in the information bottleneck principle. Through an analysis
of spike-based information transmission, we show that temporal dynamics inherently compress MI,
thereby tightening the robustness error bound. Building on this insight, we propose a Temporal
Mutual Information (TMI) regularizer that explicitly exploits temporal characteristics to enhance
robustness. Extensive experiments on CIFAR-10, CIFAR-100, DVS-CIFAR10, Tiny-ImageNet, and ImageNet
demonstrate that our method consistently improves SNN robustness across various architectures and
attack settings.

