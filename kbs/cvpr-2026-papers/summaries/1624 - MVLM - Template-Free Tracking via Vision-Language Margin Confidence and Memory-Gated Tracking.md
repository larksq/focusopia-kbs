---
doc_type: short
full_text: sources/1624 - MVLM - Template-Free Tracking via Vision-Language Margin Confidence and Memory-Gated Tracking.md
---

# 1624. MVLM: Template-Free Tracking via Vision-Language Margin Confidence and Memory-Gated Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** MVLM: Template-Free Tracking via Vision-Language Margin Confidence and Memory-Gated Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_MVLM_Template-Free_Tracking_via_Vision-Language_Margin_Confidence_and_Memory-Gated_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_MVLM_Template-Free_Tracking_via_Vision-Language_Margin_Confidence_and_Memory-Gated_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1624 - MVLM - Template-Free Tracking via Vision-Language Margin Confidence and Memory-Gated Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Dae-Hyeon, Baek, Mina, Ha, Jeong-Hun, Park, Chan-Seop, Ganiev, Jamshidjon, Bae, Seung-Hwan

