---
doc_type: source
venue: CVPR 2026
paper_index: 1775
---

# 1775. StoryTailor:A Zero-Shot Pipeline for Action-Rich Multi-Subject Visual Narratives

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_StoryTailorA_Zero-Shot_Pipeline_for_Action-Rich_Multi-Subject_Visual_Narratives_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_StoryTailorA_Zero-Shot_Pipeline_for_Action-Rich_Multi-Subject_Visual_Narratives_CVPR_2026_paper.pdf
- Authors: Hu, Jinghao, Zhang, Yuhe, Geng, Guohua, Li, Kang, Zhang, Han
- Local PDF: not downloaded

## Linked summary

- [[summaries/1775 - StoryTailor - A Zero-Shot Pipeline for Action-Rich Multi-Subject Visual Narratives]]

## Concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Generating multi-frame, action-rich visual narratives without fine-tuning faces a threefold tension:
action text faithfulness, subject identity fidelity, and cross frame background continuity. We
propose StoryTailor, a zero-shot pipeline that runs on a single RTX 4090 (24 GB) and produces
temporally coherent, identity-preserving image sequences from a long narrative prompt, per subject
references, and grounding boxes. Three synergistic modules drive the system: Gaussian-Centered
Attention (GCA) to dynamically focus on each subject core and ease grounding-box overlaps;
Action-Boost Singular Value Reweighting (AB-SVR) to amplify action-related directions in the text
embedding space; and Selective Forgetting Cache (SFC) that retains transferable background cues,
forgets nonessential history, and selectively surfaces the retained cues to build cross scene
semantic ties. Compared with baseline methods, the experiments show that CLIP-T improves by up to
10-15%, with DreamSim lower than strong baselines, while CLIP-I stays in a visually acceptable,
competitive range. With a matched resolution and steps on a 24 GB GPU, inference is faster than
FluxKontext. Qualitatively, StoryTailor delivers expressive interactions and evolving yet stable
scenes.

