---
doc_type: short
full_text: sources/0794 - R4 - Retrieval-Augmented Reasoning for Vision-Language Models in 4D Spatio-Temporal Space.md
---

# 0794. R4: Retrieval-Augmented Reasoning for Vision-Language Models in 4D Spatio-Temporal Space

**Source type:** CVPR 2026 accepted paper
**Paper title:** R4: Retrieval-Augmented Reasoning for Vision-Language Models in 4D Spatio-Temporal Space
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sohn_R4_Retrieval-Augmented_Reasoning_for_Vision-Language_Models_in_4D_Spatio-Temporal_Space_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sohn_R4_Retrieval-Augmented_Reasoning_for_Vision-Language_Models_in_4D_Spatio-Temporal_Space_CVPR_2026_paper.pdf

## Abstract-backed summary

Humans perceive and reason about their surroundings in four dimensions - three spatial and one
temporal axis - by building persistent, structured internal representations that encode semantic
meaning, spatial layout, and temporal dynamics. These multimodal memories enable them to recall past
events, infer unobserved states, and integrate new information into context-dependent reasoning.
Inspired by this capability, we introduce R4, a training-free framework for retrieval-augmented
reasoning in 4D spatio-temporal space that equips vision-language models (VLMs) with structured,
lifelong memory. R4 continuously constructs a 4D knowledge database by anchoring object-level
semantic descriptions in metric space and time, yielding a persistent world model that can be shared
across agents. At inference, natural language queries are decomposed into semantic, spatial, and
temporal keys to retrieve relevant observations, which are integrated into the VLM's reasoning
through an iterative retrieval-reasoning loop. Unlike classical retrieval-augmented generation
methods, retrieval in R4 operates directly in structured 4D space, enabling episodic and
collaborative reasoning without training. Experiments on embodied question answering and navigation
benchmarks demonstrate that R4 substantially improves retrieval and reasoning over spatio-temporal
information compared to baselines, advancing a new paradigm for embodied 4D reasoning in dynamic
environments.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0794 - R4 - Retrieval-Augmented Reasoning for Vision-Language Models in 4D Spatio-Temporal Space]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sohn, Tin Stribor, Dillitzer, Maximilian, Corso, Jason J., Sax, Eric

