---
doc_type: short
full_text: sources/3224 - CASPA - Graph-Structured Concept Anchors for Modality-Agnostic Adaptation in Vision-Language Models.md
---

# 3224. CASPA: Graph-Structured Concept Anchors for Modality-Agnostic Adaptation in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** CASPA: Graph-Structured Concept Anchors for Modality-Agnostic Adaptation in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chatterjee_CASPA_Graph-Structured_Concept_Anchors_for_Modality-Agnostic_Adaptation_in_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chatterjee_CASPA_Graph-Structured_Concept_Anchors_for_Modality-Agnostic_Adaptation_in_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in vision-language models (VLMs) have revealed both the promise and the rigidity of
large-scale pretraining. Despite their impressive zero-shot generalization, existing adaptation
paradigms--whether prompt-tuning, adapter injection, or fine-tuning--remain class-specific,
modality-biased, and structure-agnostic. However, these design choices limit reasoning-level
transfer across tasks. To this end, we rethink adaptation as a shared conceptual structure rather
than a per-class specialization. We propose CASPA (Concept-Anchored Semantic Prompt Adapter), a
dual-anchor semantic adapter that jointly learns shared text and image anchors as a bidirectional
conceptual interface between modalities. Each class learns a soft association distribution over
these anchors, producing compositional representations which enable parameter sharing and semantic
reuse. To further align visual and textual reasoning spaces, CASPA employs Semantic
Cross-Consistency Regularization (S-XCR), enforcing geometric and semantic agreement between text-
and image-conditioned anchor mixtures. CASPA, therefore, provides a structurally constrained
alternative to class-conditional prompt parameterization while keeping the CLIP backbone frozen.
Evaluated across four regimes, Base-to-Novel setup, cross-data transfer, few-shot, and
backbone-agnostic evaluations, on eleven diverse visual recognition datasets, CASPA matches or
outperforms state-of-the-art methods.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3224 - CASPA - Graph-Structured Concept Anchors for Modality-Agnostic Adaptation in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chatterjee, Abhiroop, Ghosh, Susmita, Ghosh, Ashish, Ientilucci, Emmett

