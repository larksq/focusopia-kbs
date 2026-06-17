---
doc_type: short
full_text: sources/2793 - RegFormer - Transferable Relational Grounding for Efficient Weakly-Supervised Human-Object Interaction Detection.md
---

# 2793. RegFormer: Transferable Relational Grounding for Efficient Weakly-Supervised Human-Object Interaction Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** RegFormer: Transferable Relational Grounding for Efficient Weakly-Supervised Human-Object Interaction Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_RegFormer_Transferable_Relational_Grounding_for_Efficient_Weakly-Supervised_Human-Object_Interaction_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_RegFormer_Transferable_Relational_Grounding_for_Efficient_Weakly-Supervised_Human-Object_Interaction_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Weakly-supervised Human-Object Interaction (HOI) detection is essential for scalable scene
understanding, as it learns interactions from only image-level annotations. Due to the lack of
localization signals, prior works typically rely on an external object detector to generate
candidate pairs and then infer their interactions through pairwise reasoning. However, this
framework often struggles to scale due to the substantial computational cost incurred by enumerating
numerous instance pairs. In addition, it suffers from false positives arising from non-interactive
combinations, which hinder accurate instance-level HOI reasoning. To address these issues, we
introduce Relational Grounding Transformer (RegFormer), a versatile interaction recognition module
for efficient and accurate HOI reasoning. Under image-level supervision, RegFormer leverages
spatially grounded signals as guidance for the reasoning process and promotes locality-aware
interaction learning. By learning localized interaction cues, our module distinguishes humans,
objects, and their interactions, enabling direct transfer from image-level interaction reasoning to
precise and efficient instance-level reasoning without additional training. Our extensive
experiments and analyses demonstrate that RegFormer effectively learns spatial cues for
instance-level interaction reasoning, operates with high efficiency, and even achieves performance
comparable to fully supervised models. Our code is available at https://github.com/mlvlab/RegFormer.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/2793 - RegFormer - Transferable Relational Grounding for Efficient Weakly-Supervised Human-Object Interaction Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Jihwan, Yang, Chanhyeong, Park, Jinyoung, Song, Taehoon, Kim, Hyunwoo J.

