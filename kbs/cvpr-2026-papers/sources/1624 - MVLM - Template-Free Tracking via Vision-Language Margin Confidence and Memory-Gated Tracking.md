---
doc_type: source
venue: CVPR 2026
paper_index: 1624
---

# 1624. MVLM: Template-Free Tracking via Vision-Language Margin Confidence and Memory-Gated Tracking

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_MVLM_Template-Free_Tracking_via_Vision-Language_Margin_Confidence_and_Memory-Gated_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_MVLM_Template-Free_Tracking_via_Vision-Language_Margin_Confidence_and_Memory-Gated_Tracking_CVPR_2026_paper.pdf
- Authors: Park, Dae-Hyeon, Baek, Mina, Ha, Jeong-Hun, Park, Chan-Seop, Ganiev, Jamshidjon, Bae, Seung-Hwan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1624 - MVLM - Template-Free Tracking via Vision-Language Margin Confidence and Memory-Gated Tracking]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

We introduce a new template-free tracking paradigm based solely on natural language, capable of
tracking an arbitrary object and seamlessly switching to a new target without box initialization.Our
key idea is to localize an object via vision-language (VL) correlation.However, using the
correlation alone is brittle under large search regions due to spatial uncertainty and ambiguous VL
saliency. To resolve these, we propose MVLM, a memory-based vision-language margin confidence that
integrates vision-language correlation, encoder prediction, and temporal memory.MVLM dynamically
gates the search region--switching between compact ROI (Region of Interest) search and global
re-localization--to reduce spatial uncertainty. Theoretically, we derive bounds that connect the
MVLM score to tracking probability, characterizing mis-localization within ROI and ROI-exclusion
probabilities.Through extensive evaluation, we validate our theorems and achieve state-of-the-art
performance on several benchmarks (TNL2K, LaSOT, OTB99 and MGIT) using only language guidance.

