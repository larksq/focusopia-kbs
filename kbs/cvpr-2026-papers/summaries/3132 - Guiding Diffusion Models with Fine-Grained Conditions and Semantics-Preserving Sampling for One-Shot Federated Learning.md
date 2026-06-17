---
doc_type: short
full_text: sources/3132 - Guiding Diffusion Models with Fine-Grained Conditions and Semantics-Preserving Sampling for One-Shot Federated Learning.md
---

# 3132. Guiding Diffusion Models with Fine-Grained Conditions and Semantics-Preserving Sampling for One-Shot Federated Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Guiding Diffusion Models with Fine-Grained Conditions and Semantics-Preserving Sampling for One-Shot Federated Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_Guiding_Diffusion_Models_with_Fine-Grained_Conditions_and_Semantics-Preserving_Sampling_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_Guiding_Diffusion_Models_with_Fine-Grained_Conditions_and_Semantics-Preserving_Sampling_for_CVPR_2026_paper.pdf

## Abstract-backed summary

One-shot Federated Learning (OSFL) has emerged as a promising paradigm to mitigate the high
communication overhead of traditional federated learning. However, its effectiveness is often
hindered by data heterogeneity across clients. While recent methods leverage pre-trained diffusion
models to generate data for OSFL, they often struggle with some practical limitations, including a
lack of semantic fidelity in capturing the fine-grained characteristics of local data, and
insufficient diversity in the generated data, which collectively degrade the performance of the
global model. To address these challenges, we propose Espresso, a novel framework that enhances both
the fidelity and diversity of synthetic data in OSFL. Espresso consists of two main components: (1)
Fine-Grained Condition Learning, which learns fine-grained conditional embeddings to improve
semantic fidelity and diversity by modeling intra-category patterns, and (2) Semantics-Preserving
Sampling, which diversifies the generated data by modeling the distribution of latent noises and
applying a self-reflection sampling strategy. Extensive experiments on benchmark datasets
demonstrate that Espresso can improve the semantic fidelity and diversity of the synthetic data,
leading to an enhancement in the performance of the global model compared to state-of-the-art OSFL
methods under data heterogeneity.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/3132 - Guiding Diffusion Models with Fine-Grained Conditions and Semantics-Preserving Sampling for One-Shot Federated Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Deng, Xiaojun, Liao, Tianchi, Liu, Zhiyuan, Chen, Chuan, Zheng, Zibin

