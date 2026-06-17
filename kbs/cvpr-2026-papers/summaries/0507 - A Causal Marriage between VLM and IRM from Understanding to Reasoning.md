---
doc_type: short
full_text: sources/0507 - A Causal Marriage between VLM and IRM from Understanding to Reasoning.md
---

# 0507. A Causal Marriage between VLM and IRM from Understanding to Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Causal Marriage between VLM and IRM from Understanding to Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_A_Causal_Marriage_between_VLM_and_IRM_from_Understanding_to_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_A_Causal_Marriage_between_VLM_and_IRM_from_Understanding_to_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) like CLIP exhibit extraordinary out-of-distribution (OOD)
generalization, while the theoretical foundations underlying this robustness remain largely
unexplored. This work establishes a connection between CLIP and Invariant Risk Minimization (IRM),
the principled paradigm to overcome OOD problems, through token-level causal representation
learning. Our key insight is that CLIP's contrastive objective, when optimally trained, recovers
modality-invariant causal factors at the word-and-phrase granularity. By decomposing text prompts
into class-specific tokens (causal factors) and class-agnostic context tokens (environmental
factors), we prove that a vocabulary-constrained InfoNCE objective becomes formally equivalent to
IRM's invariance criterion. Grounded in this equivalence, we propose a mid-training paradigm aiming
to inject invariant learning signals into pre-trained CLIP without architectural modification,
yielding CLIP-IRM with superior OOD performance. We further extend this causal alignment to
multimodal reasoning via using CLIP-IRM's invariant alignment scores as process-level rewards in
reinforcement learning, effectively transplanting IRM's guarantees to robust sequential
decision-making in Multimodal Large Language Models. Extensive experiments validate our theoretical
framework and present substantial improvements in both multimodal OOD understanding and reasoning
tasks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0507 - A Causal Marriage between VLM and IRM from Understanding to Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Ziliang, Xiao, Tianang, Zhang, Jusheng, Zheng, Yongsen, Liu, Yang, Lai, Zhao-rong, Lin, Liang

