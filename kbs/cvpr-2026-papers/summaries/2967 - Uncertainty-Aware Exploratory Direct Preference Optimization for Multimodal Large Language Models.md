---
doc_type: short
full_text: sources/2967 - Uncertainty-Aware Exploratory Direct Preference Optimization for Multimodal Large Language Models.md
---

# 2967. Uncertainty-Aware Exploratory Direct Preference Optimization for Multimodal Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Uncertainty-Aware Exploratory Direct Preference Optimization for Multimodal Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Uncertainty-Aware_Exploratory_Direct_Preference_Optimization_for_Multimodal_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Uncertainty-Aware_Exploratory_Direct_Preference_Optimization_for_Multimodal_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Direct Preference Optimization (DPO) has proven to be an effective solution for mitigating
hallucination in Multimodal Large Language Models (MLLMs) by learning from preference pairs. One of
its key challenges lies in how to transfer the sequence-level preference into fine-grained
supervision on visual fidelity. To safeguard vision-related tokens that are prone to hallucination,
existing methods typically allocate training emphasis according to the model's self-assessed visual
sensitivity signals. However, such sensitivity, estimated by a model still under training,
introduces self-referential bias: reinforcing already well-learned visual cues while neglecting
hard-to-perceive but critical details, thereby limiting deeper alignment. In this work, we propose
an Uncertainty-aware Exploratory Direct Preference Optimization (UE-DPO) method for MLLMs, which
enables the model to uncover its cognitive deficiencies and actively explore for self-correction,
guided by token-level epistemic uncertainty. Specifically, we first quantify the uncertainty from
the model's failure to ground token predictions in the given image. Then, based on an
uncertainty-aware exploration intensity, we encourage more learning pressure on visually deficient
tokens in preferred samples, and alleviate the over-penalization of beneficial knowledge in
dispreferred samples. Further, we provide a theoretical justification for our method, and extensive
experiments demonstrate its effectiveness and robustness.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2967 - Uncertainty-Aware Exploratory Direct Preference Optimization for Multimodal Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Huatian, Mao, Zhendong, Zhang, Lei, Zhang, Yongdong

