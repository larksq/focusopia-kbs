---
doc_type: short
full_text: sources/1471 - Seeing Both Sides - Towards Bidirectional Semantic Alignment for Open-Vocabulary Camouflaged Object Segmentation.md
---

# 1471. Seeing Both Sides: Towards Bidirectional Semantic Alignment for Open-Vocabulary Camouflaged Object Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seeing Both Sides: Towards Bidirectional Semantic Alignment for Open-Vocabulary Camouflaged Object Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Seeing_Both_Sides_Towards_Bidirectional_Semantic_Alignment_for_Open-Vocabulary_Camouflaged_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Seeing_Both_Sides_Towards_Bidirectional_Semantic_Alignment_for_Open-Vocabulary_Camouflaged_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-Vocabulary Camouflaged Object Segmentation (OVCOS) aims to segment camouflaged objects from
unseen categories under textual guidance precisely. However, existing methods often employ a
unidirectional interaction strategy, where textual prompts guide the matching of visual features.
Such a design neglects the bidirectional interaction between visual and language modalities, making
the model vulnerable to the semantic gap between image-level textual semantics and pixel-level
segmentation cues, which in turn leads to severe semantic confusion in complex camouflaged
scenarios. To address this challenge, we propose BaCLIP, a novel bidirectional semantic alignment
framework for OVCOS. At its core lies the Mutual Refinement and Enhancement Module (MREM), which
establishes bidirectional cross-attention between visual and textual features, enabling mutual
semantic calibration to resolve ambiguity and strengthen cross-modal alignment. Moreover, we
introduce an Adaptive Prompt that transforms refined textual embeddings into semantic-aware prompts
for Segment Anything Model (SAM), enabling direct textual guidance and improving mask precision.
Experimental results on the OVCamo benchmark demonstrate that BaCLIP consistently achieves
state-of-the-art performance with a compact architecture, effectively mitigating semantic confusion
and advancing the understanding of cross-modal camouflage perception. Our code is released at
https://github.com/okmaybach/BaCLIP-CVPR2026.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1471 - Seeing Both Sides - Towards Bidirectional Semantic Alignment for Open-Vocabulary Camouflaged Object Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Guohui, Sun, Fuming, Zhao, Yu, Kong, Yuqiu, Sun, Jing, Wang, Fasheng

