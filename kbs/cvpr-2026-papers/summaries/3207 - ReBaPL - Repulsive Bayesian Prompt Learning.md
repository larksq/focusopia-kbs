---
doc_type: short
full_text: sources/3207 - ReBaPL - Repulsive Bayesian Prompt Learning.md
---

# 3207. ReBaPL: Repulsive Bayesian Prompt Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReBaPL: Repulsive Bayesian Prompt Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bendou_ReBaPL_Repulsive_Bayesian_Prompt_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bendou_ReBaPL_Repulsive_Bayesian_Prompt_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Prompt learning has emerged as an effective technique for fine-tuning large-scale foundation models
for downstream tasks. However, conventional prompt learning methods are prone to overfitting and can
struggle with out-of-distribution generalization. To address these limitations, Bayesian prompt
learning has been proposed, which frames prompt optimization as a Bayesian inference problem to
enhance robustness. This paper introduces Repulsive Bayesian Prompt Learning (ReBaPL), a novel
method for Bayesian prompt learning, designed to efficiently explore the complex and often
multimodal posterior landscape of prompts. Our method integrates a cyclical step-size schedule with
a stochastic gradient Hamiltonian Monte Carlo (SGHMC) algorithm, enabling alternating phases of
exploration to discover new modes, and exploitation to refine existing modes. Furthermore, we
introduce a repulsive force derived from a potential function over probability metrics (including
Maximum Mean Discrepancy and Wasserstein distance) computed on the distributions of representations
produced by different prompts. This representation-space repulsion diversifies exploration and
prevents premature collapse to a single mode. Our approach allows for a more comprehensive
characterization of the prompt posterior distribution, leading to improved generalization. In
contrast to prior Bayesian prompt learning methods, our method provides a modular plug-and-play
Bayesian extension of any existing prompt learning method based on maximum likelihood estimation. We
demonstrate the efficacy of ReBaPL on several benchmark datasets, showing superior performance over
state-of-the-art prompt learning methods.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3207 - ReBaPL - Repulsive Bayesian Prompt Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bendou, Yassir, Ezzahir, Omar, Montesuma, Eduardo, Mahuas, Gabriel, Shevchenko, Victoria, Gartrell, Mike

