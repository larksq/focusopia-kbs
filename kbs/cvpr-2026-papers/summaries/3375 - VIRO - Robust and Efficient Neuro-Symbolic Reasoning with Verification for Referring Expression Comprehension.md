---
doc_type: short
full_text: sources/3375 - VIRO - Robust and Efficient Neuro-Symbolic Reasoning with Verification for Referring Expression Comprehension.md
---

# 3375. VIRO: Robust and Efficient Neuro-Symbolic Reasoning with Verification for Referring Expression Comprehension

**Source type:** CVPR 2026 accepted paper
**Paper title:** VIRO: Robust and Efficient Neuro-Symbolic Reasoning with Verification for Referring Expression Comprehension
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_VIRO_Robust_and_Efficient_Neuro-Symbolic_Reasoning_with_Verification_for_Referring_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_VIRO_Robust_and_Efficient_Neuro-Symbolic_Reasoning_with_Verification_for_Referring_CVPR_2026_paper.pdf

## Abstract-backed summary

Referring Expression Comprehension (REC) aims to localize the image region corresponding to a
natural language query. Recent neuro-symbolic REC approaches leverage large language models (LLMs)
and vision-language models (VLMs) to perform compositional reasoning, decomposing queries into
structured programs and executing them step-by-step. While such approaches achieve interpretable
reasoning and strong zero-shot generalization, they assume that intermediate reasoning steps are
accurate. However, this assumption causes cascading errors: false detections and invalid relations
propagate through the reasoning chain, yielding high-confidence false positives even when no target
is present in the image. To address this limitation, we introduce Verification-Integrated Reasoning
Operators (VIRO), a neuro-symbolic framework that embeds lightweight operator-level verifiers within
reasoning steps. Each operator executes and validates its output, such as object existence or
spatial relationships, allowing the system to robustly handle no-target cases through
verification-aware abstention. Our framework achieves state-of-the-art performance, reaching 61.1%
balanced accuracy across target-present and no-target settings, and demonstrates generalization to
real-world egocentric data. VIRO also shows high reliability with a program failure rate of at most
0.3%, efficient per-query runtime, and scalability through decoupled program generation and
execution.

## Key concepts

- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3375 - VIRO - Robust and Efficient Neuro-Symbolic Reasoning with Verification for Referring Expression Comprehension]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Hyejin, Kwon, Junhyuk, Kwak, Suha, Ok, Jungseul

