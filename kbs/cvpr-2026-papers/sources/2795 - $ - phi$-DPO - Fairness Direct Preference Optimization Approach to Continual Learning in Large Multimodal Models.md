---
doc_type: source
venue: CVPR 2026
paper_index: 2795
---

# 2795. $\phi$-DPO: Fairness Direct Preference Optimization Approach to Continual Learning in Large Multimodal Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Truong_phi-DPO_Fairness_Direct_Preference_Optimization_Approach_to_Continual_Learning_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Truong_phi-DPO_Fairness_Direct_Preference_Optimization_Approach_to_Continual_Learning_in_CVPR_2026_paper.pdf
- Authors: Truong, Thanh-Dat, Tran, Huu-Thien, Cothren, Jackson, Raj, Bhiksha, Luu, Khoa
- Local PDF: not downloaded

## Linked summary

- [[summaries/2795 - $ - phi$-DPO - Fairness Direct Preference Optimization Approach to Continual Learning in Large Multimodal Models]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

Fairness in Continual Learning for Large Multimodal Models (LMMs) is an emerging yet underexplored
challenge, particularly in the presence of imbalanced data distributions that can lead to biased
model updates and suboptimal performance across tasks. While recent continual learning studies have
made progress in addressing catastrophic forgetting, the problem of fairness caused by imbalanced
data remains largely underexplored. This paper presents a novel Fairness Direct Preference
Optimization (FaiDPO or \phi-DPO) framework for continual learning in LMMs. In particular, we first
propose a new continual learning paradigm based on Direct Preference Optimization (DPO) to mitigate
catastrophic forgetting by aligning learning with pairwise preference signals. Then, we identify the
limitations of conventional DPO in imbalanced data and present a new \phi-DPO loss that explicitly
addresses distributional biases. We provide a comprehensive theoretical analysis demonstrating that
our approach addresses both forgetting and data imbalance. Additionally, to enable \phi-DPO-based
continual learning, we construct pairwise preference annotations for existing benchmarks in the
context of continual learning. Extensive experiments and ablation studies show the proposed \phi-DPO
achieves State-of-the-Art performance across multiple benchmarks, outperforming prior continual
learning methods of LMMs.

