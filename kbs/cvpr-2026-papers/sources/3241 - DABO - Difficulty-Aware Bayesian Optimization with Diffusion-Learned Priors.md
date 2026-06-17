---
doc_type: source
venue: CVPR 2026
paper_index: 3241
---

# 3241. DABO: Difficulty-Aware Bayesian Optimization with Diffusion-Learned Priors

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DABO_Difficulty-Aware_Bayesian_Optimization_with_Diffusion-Learned_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DABO_Difficulty-Aware_Bayesian_Optimization_with_Diffusion-Learned_Priors_CVPR_2026_paper.pdf
- Authors: Li, Mengyang, Zhao, Pinlong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3241 - DABO - Difficulty-Aware Bayesian Optimization with Diffusion-Learned Priors]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

The efficiency of hyperparameter optimization (HPO) is critical for deep learning, yet
state-of-the-art methods share a fundamental flaw: they are difficulty-agnostic, treating all
hyperparameter configurations homogeneously. This approach leads to inefficient resource allocation,
wasting budget in simple regions while under-exploring complex, rugged landscapes, and thereby
critically undermining both search efficiency and final performance. To address this universal
challenge, we introduce DABO, a framework that pioneers difficulty-aware tuning within the efficient
context of Freeze-Thaw Bayesian Optimization. We first model optimization difficulty hierarchically.
Then, departing from hand-crafted priors, we train a conditional diffusion model on 120,000 real
learning curves, generating synthetic data with 2.3xhigher fidelity. This data trains our
difficulty-aware surrogate model and acquisition function to dynamically adapt the search strategy.
Across 75 tasks, DABO reduces regret by 11-18% compared to the leading difficulty-agnostic method,
ifBO. Our work establishes a new paradigm for HPO, shifting the focus from configuration-centric to
difficulty-aware resource allocation to enable more robust and efficient optimization.

