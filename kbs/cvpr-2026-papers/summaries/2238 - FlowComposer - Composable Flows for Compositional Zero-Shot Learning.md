---
doc_type: short
full_text: sources/2238 - FlowComposer - Composable Flows for Compositional Zero-Shot Learning.md
---

# 2238. FlowComposer: Composable Flows for Compositional Zero-Shot Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlowComposer: Composable Flows for Compositional Zero-Shot Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_FlowComposer_Composable_Flows_for_Compositional_Zero-Shot_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_FlowComposer_Composable_Flows_for_Compositional_Zero-Shot_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Compositional zero-shot learning (CZSL) aims to recognize unseen attribute-object compositions by
recombining primitives learned from seen pairs. Recent CZSL methods built on vision-language models
(VLMs) typically adopt parameter-efficient fine-tuning (PEFT).They apply visual disentanglers for
decomposition and manipulate token-level prompts or prefixes to encode compositions.However, such
PEFT-based designs suffer from two fundamental limitations: (1) Implicit Composition Construction,
where composition is realized only via token concatenation or branch-wise prompt tuning rather than
an explicit operation in the embedding space; (2) Remained Feature Entanglement, where imperfect
disentanglement leaves attribute, object, and composition features mutually contaminated. Together,
these issues limit the generalization ability of current CZSL models.In this paper, we are the first
to systematically study flow matching for CZSL and introduce FlowComposer, a model-agnostic
framework that learns two primitive flows to transport visual features toward attribute and object
text embeddings, and a learnable Composer that explicitly fuses their velocity fields into a
composition flow. To exploit the inevitable residual entanglement, we further devise a
leakage-guided augmentation scheme that reuses leaked features as auxiliary signals.We thoroughly
evaluate FlowComposer on three public CZSL benchmarks by integrating it as a plug-and-play component
into various baselines, consistently achieving significant improvements.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2238 - FlowComposer - Composable Flows for Compositional Zero-Shot Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Zhenqi, Li, Lin, Chen, Long

