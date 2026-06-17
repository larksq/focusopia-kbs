---
doc_type: source
venue: CVPR 2026
paper_index: 2091
---

# 2091. MeanFuser: Fast One-Step Multi-Modal Trajectory Generation and Adaptive Reconstruction via MeanFlow for End-to-End Autonomous Driving

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_MeanFuser_Fast_One-Step_Multi-Modal_Trajectory_Generation_and_Adaptive_Reconstruction_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_MeanFuser_Fast_One-Step_Multi-Modal_Trajectory_Generation_and_Adaptive_Reconstruction_via_CVPR_2026_paper.pdf
- Authors: Wang, Junli, Zheng, Yinan, Liu, Xueyi, Xing, Zebin, Li, Pengfei, Ma, Kun, Ye, Hangjun, Chen, Guang, Li, Guang, Chen, Long, Xia, Zhongpu, Zhang, Qichao
- Local PDF: not downloaded

## Linked summary

- [[summaries/2091 - MeanFuser - Fast One-Step Multi-Modal Trajectory Generation and Adaptive Reconstruction via MeanFlow for End-to-End Autonomous Driving]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Generative models have shown great potential in trajectory planning. Recent studies demonstrate that
anchor-guided generative models are effective in modeling the uncertainty of driving behaviors and
improving overall performance. However, these methods rely on discrete anchor vocabularies that must
sufficiently cover the trajectory distribution during testing to ensure robustness, inducing an
inherent trade-off between vocabulary size and model performance.To overcome this limitation, we
propose MeanFuser, an end-to-end autonomous driving method that enhances both efficiency and
robustness through three key designs. (1) We introduce Gaussian Mixture Noise (GMN) to guide
generative sampling, enabling a continuous representation of the trajectory space and eliminating
the dependency on discrete anchor vocabularies. (2) We introduce "MeanFlow Identity", which models
the mean velocity field between GMN and data distribution instead of the instantaneous velocity
field used in naive flow-matching methods, effectively eliminating numerical errors from ODE solvers
and significantly accelerating inference. (3) We design a lightweight Adaptive Reconstruction Module
(ARM) that enables the model to consider all sampled proposals and adaptively decide whether to
reconstruct a trajectory when none of the proposals is satisfactory. Experiments on the NAVSIM
closed-loop benchmark demonstrate that MeanFuser achieves outstanding performance and exceptional
inference efficiency, offering a robust and efficient solution for end-to-end autonomous driving.

