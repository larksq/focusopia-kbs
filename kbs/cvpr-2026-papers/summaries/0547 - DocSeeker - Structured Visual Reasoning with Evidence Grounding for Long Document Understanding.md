---
doc_type: short
full_text: sources/0547 - DocSeeker - Structured Visual Reasoning with Evidence Grounding for Long Document Understanding.md
---

# 0547. DocSeeker: Structured Visual Reasoning with Evidence Grounding for Long Document Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** DocSeeker: Structured Visual Reasoning with Evidence Grounding for Long Document Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_DocSeeker_Structured_Visual_Reasoning_with_Evidence_Grounding_for_Long_Document_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_DocSeeker_Structured_Visual_Reasoning_with_Evidence_Grounding_for_Long_Document_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing Multimodal Large Language Models (MLLMs) suffer from significant performance degradation on
the long document understanding task as document length increases. This stems from two fundamental
challenges: 1) a low Signal-to-Noise Ratio (SNR), with crucial evidence buried in irrelevant pages;
and 2) supervision scarcity, as datasets offering only final short answers provide a weak learning
signal. In this paper, we address these challenges by proposing a paradigm that requires the model
to execute a structured "Analysis, Localization and Reasoning" workflow. To instill this capability,
we design a two-stage training framework: we first perform Supervised Fine-Tuning on high-quality
data generated via an efficient knowledge distillation strategy. Subsequently, we employ an
Evidence-aware Group Relative Policy Optimization which jointly optimizes for both evidence
localization and answer accuracy. Additionally, we introduce a Evidence-Guided Resolution Allocation
strategy to mitigate memory constraints of training on multi-pages documents. Extensive experiments
demonstrate that DocSeeker achieves superior performance on both in-domain and out-of-domain tasks.
We show it robustly generalizes from short-page training to ultra-long documents and is naturally
synergistic with visual Retrieval-Augmented Generation systems, serving as an ideal foundation for
their implementation.

## Key concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/0547 - DocSeeker - Structured Visual Reasoning with Evidence Grounding for Long Document Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Hao, Liu, Yuliang, Liu, Xingchen, Zhang, Yuyi, Liao, Minghui, Wu, Jihao, Chen, Wei, Bai, Xiang

