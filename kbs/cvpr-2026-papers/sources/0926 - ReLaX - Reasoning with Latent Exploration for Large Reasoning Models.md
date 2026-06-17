---
doc_type: source
venue: CVPR 2026
paper_index: 926
---

# 0926. ReLaX: Reasoning with Latent Exploration for Large Reasoning Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_ReLaX_Reasoning_with_Latent_Exploration_for_Large_Reasoning_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_ReLaX_Reasoning_with_Latent_Exploration_for_Large_Reasoning_Models_CVPR_2026_paper.pdf
- Authors: Zhang, Shimin, Chen, Xianwei, Shen, Yufan, Ye, Ziyuan, Wu, Jibin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0926 - ReLaX - Reasoning with Latent Exploration for Large Reasoning Models]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Reinforcement Learning with Verifiable Rewards (RLVR) has recently demonstrated remarkable potential
in enhancing the reasoning capability of Large Reasoning Models (LRMs). However, RLVR often drives
the policy toward over-determinism, resulting in ineffective exploration and premature policy
convergence. While promoting token-level diversity has shown promise in mitigating entropy collapse,
we argue that the latent dynamics underlying token generation encode a far richer computational
structure for steering policy optimization toward a more effective exploration-exploitation
tradeoff. To enable tractable analysis and intervention of the latent dynamics of LRMs, we leverage
Koopman operator theory to obtain a linearized representation of their hidden state dynamics. This
enables us to introduce Dynamic Spectral Dispersion (DSD), a new metric to quantify the
heterogeneity of the model's latent dynamics, serving as a direct indicator of policy exploration.
Building upon these foundations, we propose Reasoning with Latent eXploration (ReLaX), a framework
that explicitly incorporates latent dynamics to regulate exploration and exploitation during policy
optimization. Comprehensive experiments across a wide range of multimodal and text-only reasoning
benchmarks show that ReLaX consistently incentivizes reasoning capability and outperforms existing
token-level methods. Our project is available at https://github.com/ZhangShimin1/ReLaX.

