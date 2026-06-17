---
doc_type: source
venue: CVPR 2026
paper_index: 3701
---

# 3701. Dynamic Momentum Recalibration in Online Gradient Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yao_Dynamic_Momentum_Recalibration_in_Online_Gradient_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yao_Dynamic_Momentum_Recalibration_in_Online_Gradient_Learning_CVPR_2026_paper.pdf
- Authors: Yao, Zhipeng, Yu, Rui, Chang, Guisong, Li, Ying, Zhang, Yu, Li, Dazhou
- Local PDF: not downloaded

## Linked summary

- [[summaries/3701 - Dynamic Momentum Recalibration in Online Gradient Learning]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Abstract

Stochastic Gradient Descent (SGD) and its momentum variants form the backbone of deep learning
optimization, yet the underlying dynamics of their gradient behavior remain insufficiently
understood. In this work, we reinterpret gradient updates through the lens of signal processing and
reveal that fixed momentum coefficients inherently distort the balance between bias and variance,
leading to skewed or suboptimal parameter updates. To address this, we propose SGDF (SGD with
Filter), an optimizer inspired by the principles of Optimal Linear Filtering. SGDF computes an
online, time-varying gain to dynamically refine gradient estimation by minimizing the mean-squared
error, thereby achieving an optimal trade-off between noise suppression and signal preservation.
Furthermore, our approach could extend to other optimizers, showcasing its broad applicability to
optimization frameworks. Extensive experiments across diverse architectures and benchmarks
demonstrate SGDF surpasses conventional momentum methods and achieves performance on par with or
surpassing state-of-the-art optimizers.

