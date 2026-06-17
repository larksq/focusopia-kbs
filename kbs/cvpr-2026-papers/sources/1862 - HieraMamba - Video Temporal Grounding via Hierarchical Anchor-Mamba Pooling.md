---
doc_type: source
venue: CVPR 2026
paper_index: 1862
---

# 1862. HieraMamba: Video Temporal Grounding via Hierarchical Anchor-Mamba Pooling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_HieraMamba_Video_Temporal_Grounding_via_Hierarchical_Anchor-Mamba_Pooling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_HieraMamba_Video_Temporal_Grounding_via_Hierarchical_Anchor-Mamba_Pooling_CVPR_2026_paper.pdf
- Authors: An, Joungbin, Grauman, Kristen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1862 - HieraMamba - Video Temporal Grounding via Hierarchical Anchor-Mamba Pooling]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Video temporal grounding, the task of localizing the start and end times of a natural language query
in untrimmed video, requires capturing both global context and fine-grained temporal detail. This
challenge is particularly pronounced in long videos, where existing methods often compromise
temporal fidelity by over-downsampling or using fixed windows. We present HieraMamba, a hierarchical
architecture that preserves temporal structure and semantic richness across scales. At its core are
Anchor-MambaPooling (AMP) blocks, which utilize Mamba's selective scanning to produce compact anchor
tokens summarizing video content across scales. We further introduce anchor-conditioned and
segment-pooled contrastive losses-two complementary objectives that encourage anchors to retain
local detail while remaining globally discriminative. HieraMamba sets a new state-of-the-art on
Ego4D-NLQ, MAD, and TACoS, demonstrating precise, temporally faithful localization in long,
untrimmed videos.

