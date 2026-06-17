---
doc_type: short
full_text: sources/0495 - SocialNav - Training Human-Inspired Foundation Model for Socially-Aware Embodied Navigation.md
---

# 0495. SocialNav: Training Human-Inspired Foundation Model for Socially-Aware Embodied Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SocialNav: Training Human-Inspired Foundation Model for Socially-Aware Embodied Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_SocialNav_Training_Human-Inspired_Foundation_Model_for_Socially-Aware_Embodied_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_SocialNav_Training_Human-Inspired_Foundation_Model_for_Socially-Aware_Embodied_Navigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Embodied navigation that adheres to social norms remains an open research challenge. Our SocialNav
is a foundational model for socially-aware navigation with a hierarchical "brain-action"
architecture, capable of understanding high-level social norms and generating low-level, socially
compliant trajectories. To enable such dual capabilities, we construct the SocNav Dataset, a
large-scale collection of 7 million samples, comprising (1) a Cognitive Activation Dataset providing
social reasoning signals such as chain-of-thought explanations and social traversability prediction,
and (2) an Expert Trajectories Pyramid aggregating diverse navigation demonstrations from internet
videos, simulated environments, and real-world robots. A multi-stage training pipeline is proposed
to gradually inject and refine navigation intelligence: we first inject general navigation skills
and social norms understanding into the model via imitation learning, and then refine such skills
through a deliberately designed Socially-Aware FlowExploration GRPO (SAFE-GRPO), the first
flow-based reinforcement learning framework for embodied navigation that explicitly rewards socially
compliant behaviors. SocialNav achieves +38% success rate and +46% social compliance rate compared
to the state-of-the-art method, demonstrating strong gains in both navigation performance and social
compliance. Data and code will be made publicly available.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Source note

- [[sources/0495 - SocialNav - Training Human-Inspired Foundation Model for Socially-Aware Embodied Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Ziyi, Guo, Yingnan, Chu, Zedong, Luo, Minghua, Shen, Yanfen, Sun, Mingchao, Hu, Junjun, Xie, Shichao, Kuan, Yang, Shi, Pei, Gu, Zhining, Liu, Lu, Han, Honglin, Wu, Xiaolong, Xu, Mu, Zhang, Yu

