---
doc_type: source
venue: CVPR 2026
paper_index: 3664
---

# 3664. Mechanisms of Object Localization in Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Schaumloffel_Mechanisms_of_Object_Localization_in_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Schaumloffel_Mechanisms_of_Object_Localization_in_Vision-Language_Models_CVPR_2026_paper.pdf
- Authors: Schaumlöffel, Timothy, Vilas, Martina G., Roig, Gemma
- Local PDF: not downloaded

## Linked summary

- [[summaries/3664 - Mechanisms of Object Localization in Vision-Language Models]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Visually-grounded language models (VLMs) are highly effective in linking visual and textual
information, yet they often struggle with basic classification and localization tasks. While
classification mechanisms have been studied more extensively, the processes that support object
localization remain poorly understood. In this work, we investigate two representative families,
LLaVA-1.5 and InternVL-3.5, using a suite of mechanistic interpretability tools, including token
ablations, attention knockout, and causal mediation analysis. We find that localization is driven by
a containerization mechanism in which object-aligned tokens define the spatial extent of the object,
while the semantic arrangement of tokens within those boundaries is largely irrelevant to the
predicted box. Only a very small set of attention heads mediates the causal effect for both
classification and localization, concentrating in early-mid layers for LLaVA and mid-late layers for
InternVL. The two tasks share some early processing but ultimately depend on largely distinct
specialized heads. Overall, we provide the first layer- and head-level account of localization in
VLMs, revealing narrow computational pathways that can guide future model design and grounding
objectives.

