---
doc_type: short
full_text: sources/4029 - Prototypical Action Reasoning Facilitated by Vision-Language Alignment for Egocentric Action Anticipation.md
---

# 4029. Prototypical Action Reasoning Facilitated by Vision-Language Alignment for Egocentric Action Anticipation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prototypical Action Reasoning Facilitated by Vision-Language Alignment for Egocentric Action Anticipation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shao_Prototypical_Action_Reasoning_Facilitated_by_Vision-Language_Alignment_for_Egocentric_Action_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shao_Prototypical_Action_Reasoning_Facilitated_by_Vision-Language_Alignment_for_Egocentric_Action_CVPR_2026_paper.pdf

## Abstract-backed summary

Egocentric Action Anticipation aims to infer future actions from videos, which is crucial for
embodied AI systems. However, its advancement is hindered by the inherent stochasticity of the
future, which introduces significant prediction uncertainty. Prevailing methods typically adopt an
end-to-end approach to model holistic spatiotemporal contexts, yet they often lack explicit semantic
reasoning capabilities, making it difficult to handle open-ended future uncertainties. To address
these challenges, we propose a Prototypical Action Reasoning Framework Facilitated by
Vision-Language Alignment (PAR-VLA), which leverages the semantic alignment capability of
vision-language models to learn disentangled visual prototypes for verbs and nouns. These prototypes
serve as robust semantic anchors, transforming the unconstrained temporal prediction problem into a
conditional forecasting task guided by well-defined semantic concepts. Our multi-stage framework
first extracts visually-grounded and text-aligned prototype groups from a VLM, learning multiple
prototypes per category to capture intra-class diversity. Subsequently, a novel Prototypical Context
Reasoning-guided Verb-Noun Encoding branch dynamically retrieves the most relevant verb and noun
concepts based on visual observations and explicitly models their interactions to guide temporal
anticipation. Furthermore, we introduce Dual-Stream Symbiotic Predictive Decoders to more finely
capture the interdependencies between verbs and nouns during the prediction process. Experiments
Results demonstrate that PAR-VLA achieves state-of-the-art performance and exhibits a strong
capability in dealing with future uncertainty.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/4029 - Prototypical Action Reasoning Facilitated by Vision-Language Alignment for Egocentric Action Anticipation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shao, Jiang, Zhao, Xinbo, Tuo, Wenyin, Zou, Xiaochun

