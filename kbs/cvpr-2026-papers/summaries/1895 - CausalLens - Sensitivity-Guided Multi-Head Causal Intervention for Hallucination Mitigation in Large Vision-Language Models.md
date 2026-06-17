---
doc_type: short
full_text: sources/1895 - CausalLens - Sensitivity-Guided Multi-Head Causal Intervention for Hallucination Mitigation in Large Vision-Language Models.md
---

# 1895. CausalLens: Sensitivity-Guided Multi-Head Causal Intervention for Hallucination Mitigation in Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** CausalLens: Sensitivity-Guided Multi-Head Causal Intervention for Hallucination Mitigation in Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_CausalLens_Sensitivity-Guided_Multi-Head_Causal_Intervention_for_Hallucination_Mitigation_in_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_CausalLens_Sensitivity-Guided_Multi-Head_Causal_Intervention_for_Hallucination_Mitigation_in_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Large Vision-Language Models (LVLMs) have shown impressive capabilities in multimodal
understanding and generation. Despite this progress, they remain prone to *hallucination*, where
model outputs conflict with the visual input due to an over-reliance on textual priors. Existing
inference-time mitigation approaches frequently depend on multi-pass or contrastive decoding, which
increases latency and limits their applicability in real-time settings. To address this limitation,
we propose **CausalLens**, a training-free and single-pass intervention that directly adjusts the
decoder hidden states to strengthen visual grounding. By decomposing attention heads into visual,
textual, and system prompt pathways, CausalLens identifies visually reliable heads using a
sensitivity measure and selectively adjusts their mid-layer hidden-state contributions. A
projection-aligned correction further stabilizes these adjusted states after multi-head fusion,
ensuring that the enhanced visual information is preserved throughout decoding. Extensive
experiments across multiple hallucination benchmarks and LVLM architectures demonstrate that
CausalLens consistently improves visual fidelity while adding negligible computational overhead. The
method requires no fine-tuning or architectural changes, making it well-suited for practical,
latency-sensitive applications.

## Key concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1895 - CausalLens - Sensitivity-Guided Multi-Head Causal Intervention for Hallucination Mitigation in Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ji, Junyang, Liu, Qifan, Yang, Wenming, He, Zhihai

