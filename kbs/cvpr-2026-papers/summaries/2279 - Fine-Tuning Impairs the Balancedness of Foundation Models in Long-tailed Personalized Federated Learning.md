---
doc_type: short
full_text: sources/2279 - Fine-Tuning Impairs the Balancedness of Foundation Models in Long-tailed Personalized Federated Learning.md
---

# 2279. Fine-Tuning Impairs the Balancedness of Foundation Models in Long-tailed Personalized Federated Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fine-Tuning Impairs the Balancedness of Foundation Models in Long-tailed Personalized Federated Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hou_Fine-Tuning_Impairs_the_Balancedness_of_Foundation_Models_in_Long-tailed_Personalized_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hou_Fine-Tuning_Impairs_the_Balancedness_of_Foundation_Models_in_Long-tailed_Personalized_CVPR_2026_paper.pdf

## Abstract-backed summary

Personalized federated learning (PFL) with foundation models has emerged as a promising paradigm
enabling clients to adapt to heterogeneous data distributions. However, real-world scenarios often
face the co-occurrence of non-IID data and long-tailed class distributions, presenting unique
challenges that remain underexplored in PFL. In this paper, we investigate this long-tailed
personalized federated learning and observe that current methods suffer from two limitations: (i)
Fine-tuning degrades performance below zero-shot baselines due to the erosion of inherent class
balance in foundation models; (ii) Conventional personalization techniques further transfer this
bias to local models through parameter or feature-level fusion. To address these challenges, we
propose Federated Learning via Gradient Purification and Residual Learning (FedPuReL), which
preserves balanced knowledge in the global model while enabling unbiased personalization.
Specifically, we purify local gradients using zero-shot predictions to maintain a class-balanced
global model, and model personalization as residual corrections atop the frozen global model.
Extensive experiments demonstrate that FedPuReL consistently outperforms state-of-the-art methods,
achieving superior performance on both global and personalized models across diverse long-tailed
scenarios. The code is available at https://github.com/shihaohou/FedPuReL.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/2279 - Fine-Tuning Impairs the Balancedness of Foundation Models in Long-tailed Personalized Federated Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hou, Shihao, Shang, Chikai, Yang, Zhiheng, Yang, Jiacheng, Shang, Xinyi, Gao, Junlong, Zhang, Yiqun, Lu, Yang

