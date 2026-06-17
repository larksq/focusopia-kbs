---
doc_type: short
full_text: sources/1987 - FedAdamom - Adaptive Momentum for Improved Generalization in Federated Optimization.md
---

# 1987. FedAdamom: Adaptive Momentum for Improved Generalization in Federated Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedAdamom: Adaptive Momentum for Improved Generalization in Federated Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hou_FedAdamom_Adaptive_Momentum_for_Improved_Generalization_in_Federated_Optimization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hou_FedAdamom_Adaptive_Momentum_for_Improved_Generalization_in_Federated_Optimization_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated learning (FL) has emerged as a widely adopted training paradigm for privacy-preserving
machine learning. Despite the past success of SGD-based methods, they still suffer from severe data
heterogeneity and the lack of adaptivity in practical applications. While several adaptive federated
optimization methods (such as FedAdam) have been proposed and demonstrated to achieve faster
convergence, they fail to show significant improvements in generalization performance under highly
heterogeneous data distributions, and their optimization and generalization mechanisms remain
insufficiently understood. To fill this gap, we introduce diffusion theory into the adaptive
federated optimization framework and analyze the distinct effects of adaptive learning rate and
global momentum from the perspectives of saddle-point escaping and flat-minima selection.
Theoretical results show that although FedAdam outperforms FedAvg/FedAvgM in escaping saddle points,
the latter escapes sharp minima more efficiently. The root cause lies in that adaptive learning
rates, while enhancing saddle-point escape, weaken the preference for flat minima. Motivated by
these insights, we propose FedAdamom, a new adaptive federated optimization algorithm that adapts
the momentum hyperparameter rather than the learning rate. FedAdamom maintains strong saddle-point
escaping capability while enhancing flat-minima selection. We further establish its convergence
guarantees under non-convex objectives. Extensive experiments demonstrate that FedAdamom
significantly outperforms existing adaptive federated optimization methods in terms of convergence
speed, generalization performance, and preference for flat minima.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1987 - FedAdamom - Adaptive Momentum for Improved Generalization in Federated Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hou, Wenjie, Chen, Tianxiang, Wang, Feng, Wu, Tiantong, Zheng, Zhiming, Tang, Shaoting, Lim, Wei Yang Bryan

