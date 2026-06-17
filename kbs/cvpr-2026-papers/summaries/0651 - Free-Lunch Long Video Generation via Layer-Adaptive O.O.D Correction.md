---
doc_type: short
full_text: sources/0651 - Free-Lunch Long Video Generation via Layer-Adaptive O.O.D Correction.md
---

# 0651. Free-Lunch Long Video Generation via Layer-Adaptive O.O.D Correction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Free-Lunch Long Video Generation via Layer-Adaptive O.O.D Correction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tian_Free-Lunch_Long_Video_Generation_via_Layer-Adaptive_O.O.D_Correction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tian_Free-Lunch_Long_Video_Generation_via_Layer-Adaptive_O.O.D_Correction_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating long videos using pre-trained video diffusion models, which are typically trained on
short clips, presents a significant challenge. Directly applying these models for long-video
inference often leads to a notable degradation in visual quality. This paper identifies that this
issue primarily stems from two out-of-distribution (O.O.D) problems: frame-level relative position
O.O.D and contextlength O.O.D. To address these challenges, we propose FreeLOC, a novel
training-free, layer-adaptive framework that introduces two core techniques: Video-based Relative
Position Re-encoding (VRPR) for frame-level relative position O.O.D, a multi-granularity strategy
that hierarchically re-encodes temporal relative positions to align with the model's pre-trained
distribution, and Tiered Sparse Attention (TSA) for context-length O.O.D, which preserves both local
detail and long-range dependencies by structuring attention density across different temporal
scales. Crucially, we introduce a layer-adaptive probing mechanism that identifies the sensitivity
of each transformer layer to these O.O.D issues, allowing for the selective and efficient
application of our methods. Extensive experiments demonstrate that our approach significantly
outperforms existing training-free methods, achieving state-of-the-art results in both temporal
consistency and visual quality. Code is available at https://github.com/Westlake-AGI-Lab/FreeLOC.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0651 - Free-Lunch Long Video Generation via Layer-Adaptive O.O.D Correction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tian, Jiahao, Song, Chenxi, Cheng, Wei, Zhang, Chi

