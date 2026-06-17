---
doc_type: source
venue: CVPR 2026
paper_index: 63
---

# 0063. CausalVAD: De-confounding End-to-End Autonomous Driving via Causal Intervention

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_CausalVAD_De-confounding_End-to-End_Autonomous_Driving_via_Causal_Intervention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_CausalVAD_De-confounding_End-to-End_Autonomous_Driving_via_Causal_Intervention_CVPR_2026_paper.pdf
- Authors: Tang, Jiacheng, Zhou, Zhiyuan, He, Zhuolin, Zhang, Jia, Zhang, Kai, Pu, Jian
- Local PDF: not downloaded

## Linked summary

- [[summaries/0063 - CausalVAD - De-confounding End-to-End Autonomous Driving via Causal Intervention]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/concept-based-interpretability|Concept-Based Interpretability]]

## Abstract

Planning-oriented end-to-end driving models show great promise, yet they fundamentally learn
statistical correlations instead of true causal relationships. This vulnerability leads to causal
confusion, where models exploit dataset biases as shortcuts, critically harming their reliability
and safety in complex scenarios. To address this, we introduce CausalVAD, a de-confounding training
framework that leverages causal intervention. At its core, we design the sparse causal intervention
scheme (SCIS), a lightweight, plug-and-play module to instantiate the backdoor adjustment theory in
neural networks. SCIS constructs a dictionary of prototypes representing latent driving contexts. It
then uses this dictionary to intervene on the model's sparse vectorized queries. This step actively
eliminates spurious associations induced by confounders, thereby eliminating spurious factors from
the representations for downstream tasks. Extensive experiments on benchmarks like nuScenes show
CausalVAD achieves state-of-the-art planning accuracy and safety. Furthermore, our method
demonstrates superior robustness against both data bias and noisy scenarios configured to induce
causal confusion.

