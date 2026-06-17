---
doc_type: short
full_text: sources/1085 - Progressive Cross-Modal Causal Intervention for Long-Term Action Recognition.md
---

# 1085. Progressive Cross-Modal Causal Intervention for Long-Term Action Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Progressive Cross-Modal Causal Intervention for Long-Term Action Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Progressive_Cross-Modal_Causal_Intervention_for_Long-Term_Action_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Progressive_Cross-Modal_Causal_Intervention_for_Long-Term_Action_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Intricate correlations among atomic actions and inherent visual confounders in long-term action
recognition (LTAR) contribute to the persistent challenges in this domain. While methods based on
vision-language models that employ label text for supervision offer potential for handling visual
confounders, their reliance on statistical correlations rather than causal mechanisms introduces two
vulnerabilities: (1) spurious alignments with non-causal co-occurring visual features during
cross-modal interaction, and (2) misinterpretation of codependencies among actions. To address these
limitations, this paper introduces Progressive Cross-Modal Causal Intervention (PCMCI). PCMCI first
mitigates co-occurrence hallucination via causal intervention grounded in optimal transport theory.
Subsequently, an action relation-aware mechanism counters the backdoor path induced by codependency
illusion, enabling the derivation of deconfounded text embeddings. Finally, these deconfounded
embeddings serve as mediator to implement front-door adjustment to remove visual confounders. This
progressive causal intervention framework facilitates learning robust representations for LTAR.
Experiments on three long-term action benchmarks demonstrate the effectiveness of the proposed
model.

## Key concepts

- [[concepts/concept-based-interpretability|Concept-Based Interpretability]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1085 - Progressive Cross-Modal Causal Intervention for Long-Term Action Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Shaowu, Jia, Xibin, Fan, Chao, Gao, Junyu, Chang, Jing, Sun, Qianmei

