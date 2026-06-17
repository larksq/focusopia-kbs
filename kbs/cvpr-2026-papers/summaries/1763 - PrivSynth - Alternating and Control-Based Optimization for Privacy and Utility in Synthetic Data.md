---
doc_type: short
full_text: sources/1763 - PrivSynth - Alternating and Control-Based Optimization for Privacy and Utility in Synthetic Data.md
---

# 1763. PrivSynth: Alternating and Control-Based Optimization for Privacy and Utility in Synthetic Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** PrivSynth: Alternating and Control-Based Optimization for Privacy and Utility in Synthetic Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_PrivSynth_Alternating_and_Control-Based_Optimization_for_Privacy_and_Utility_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_PrivSynth_Alternating_and_Control-Based_Optimization_for_Privacy_and_Utility_in_CVPR_2026_paper.pdf

## Abstract-backed summary

As publicly available data dwindles, synthetic data generation (SDG) has become a practical solution
for privacy-preserving data sharing. By training generative models on private data, SDG creates
samples that retain task-relevant features while obfuscating sensitive content. However, recent work
shows that synthetic data can still leak private information via membership inference and
reconstruction attacks. Existing defenses often degrade downstream utility. To address the
privacy-utility trade-off, we formulate SDG as a bi-objective optimization problem. Yet, intractable
gradients and expensive subset evaluation pose major challenges. We address this via alternate
optimization over the generative model and data selection parameter, and further recast the
selection step as a discrete-time optimal control problem, solved using Pontryagin's Maximum
Principle. We propose PrivSynth, a framework that quantifies multiple privacy risks and integrates
it into the control objective. Theoretical analysis guarantees convergence, and experiments on
benchmark and medical datasets show that PrivSynth achieves better utility and stronger privacy
protection than state-of-the-art methods.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1763 - PrivSynth - Alternating and Control-Based Optimization for Privacy and Utility in Synthetic Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Xinyuan, Gu, Hanlin, Song, Guibao, Zhu, Gongxi, Zou, Yifei, Fan, Lixin, Han, Yuxing

