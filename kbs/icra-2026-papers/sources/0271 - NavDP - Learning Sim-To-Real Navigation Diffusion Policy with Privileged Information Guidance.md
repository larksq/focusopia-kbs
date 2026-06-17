---
doc_type: source
venue: ICRA 2026
paper_index: 271
---

# 0271. NavDP: Learning Sim-To-Real Navigation Diffusion Policy with Privileged Information Guidance

## Provenance

- arXiv: http://arxiv.org/abs/2505.08712v3
- PDF: https://arxiv.org/pdf/2505.08712v3
- Authors: Wenzhe Cai, Jiaqi Peng, Yuqiang Yang, Yujian Zhang, Meng Wei, Hanqing Wang, Yilun Chen, Tai Wang, Jiangmiao Pang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0271 - NavDP - Learning Sim-To-Real Navigation Diffusion Policy with Privileged Information Guidance]]

## Concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/policy-that|Policy That]]

## Abstract

Learning to navigate in dynamic and complex open-world environments is a critical yet challenging
capability for autonomous robots. Existing approaches often rely on cascaded modular frameworks,
which require extensive hyperparameter tuning or learning from limited real-world demonstration
data. In this paper, we propose Navigation Diffusion Policy (NavDP), an end-to-end network trained
solely in simulation that enables zero-shot sim-to-real transfer across diverse environments and
robot embodiments. The core of NavDP is a unified transformer-based architecture that jointly learns
trajectory generation and trajectory evaluation, both conditioned solely on local RGB-D observation.
By learning to predict critic values for contrastive trajectory samples, our proposed approach
effectively leverages supervision from privileged information available in simulation, thereby
fostering accurate spatial understanding and enabling the distinction between safe and dangerous
behaviors. To support this, we develop an efficient data generation pipeline in simulation and
construct a large-scale dataset encompassing over one million meters of navigation experience across
3,000 scenes. Empirical experiments in both simulated and real-world environments demonstrate that
NavDP significantly outperforms prior state-of-the-art methods. Furthermore, we identify key factors
influencing the generalization performance of NavDP. The dataset and code are publicly available at
https://wzcai99.github.io/navigation-diffusion-policy.github.io.

