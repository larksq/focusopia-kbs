---
doc_type: short
full_text: sources/2369 - Conflict-Aware Adaptive Cross-Reconstruction for Multimodal Sentiment Analysis.md
---

# 2369. Conflict-Aware Adaptive Cross-Reconstruction for Multimodal Sentiment Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Conflict-Aware Adaptive Cross-Reconstruction for Multimodal Sentiment Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Conflict-Aware_Adaptive_Cross-Reconstruction_for_Multimodal_Sentiment_Analysis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Conflict-Aware_Adaptive_Cross-Reconstruction_for_Multimodal_Sentiment_Analysis_CVPR_2026_paper.pdf

## Abstract-backed summary

Disentanglement-based methods for learning shared representations are widely used in multimodal
sentiment analysis. However, existing methods often overlook potential emotional conflicts across
modalities within the same sample. They typically adopt intra-modal reconstruction and rely on
similarity losses to align shared representations, which may distort the shared semantics under such
conflicts. To address these, we propose a Conflict-aware Adaptive Cross-Reconstruction approach
(CACR). First, we formally define emotional conflict and design a conflict-aware weighting strategy.
This strategy calculates conflict scores for each modality and maps them to the corresponding
cross-reconstruction weights. Second, we construct a cross-reconstruction module. It reconstructs
each target modality using its own specific features and the shared features of other modalities,
achieving implicit alignment of shared representations. Coupled with the aforementioned weights,
this module effectively suppresses conflicting modalities and mitigates semantic ambiguity.
Furthermore, we develop a fine-grained sentiment refinement module that captures fine-grained cues
from visual- and audio-specific features to supplement textual semantics. Extensive experiments on
three datasets show that CACR outperforms existing state-of-the-art methods, demonstrating its
effectiveness in handling emotional conflict.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2369 - Conflict-Aware Adaptive Cross-Reconstruction for Multimodal Sentiment Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yan, Cao, Fuyuan, Zhao, Xingwang

