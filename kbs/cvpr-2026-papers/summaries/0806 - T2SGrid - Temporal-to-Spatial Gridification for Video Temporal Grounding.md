---
doc_type: short
full_text: sources/0806 - T2SGrid - Temporal-to-Spatial Gridification for Video Temporal Grounding.md
---

# 0806. T2SGrid: Temporal-to-Spatial Gridification for Video Temporal Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** T2SGrid: Temporal-to-Spatial Gridification for Video Temporal Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_T2SGrid_Temporal-to-Spatial_Gridification_for_Video_Temporal_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_T2SGrid_Temporal-to-Spatial_Gridification_for_Video_Temporal_Grounding_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Temporal Grounding (VTG) aims to localize the video segment that corresponds to a natural
language query, which requires a comprehensive understanding of complex temporal dynamics. Existing
Vision-LMMs typically perceive temporal dynamics via positional encoding, text-based timestamps, or
visual frame numbering. However, these approaches exhibit notable limitations: assigning each frame
a text-based timestamp token introduces additional computational overhead and leads to sparsity in
visual attention, positional encoding struggles to capture absolute temporal information, and visual
frame numbering often compromises spatial detail. To address these issues, we propose Temporal to
Spatial Gridification (T2SGrid), a novel framework that reformulates video temporal understanding as
a spatial understanding task. The core idea of T2SGrid is to process video content in clips rather
than individual frames. we employ a overlapping sliding windows mechanism to segment the video into
temporal clips. Within each window, frames are arranged chronologically in a row-major order into a
composite grid image, effectively transforming temporal sequences into structured 2D layouts. The
gridification not only encodes temporal information but also enhances local attention within each
grid. Furthermore, T2SGrid enables the use of composite text timestamps to establish global temporal
awareness. Experiments on standard VTG benchmarks demonstrate that T2SGrid achieves superior
performance.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0806 - T2SGrid - Temporal-to-Spatial Gridification for Video Temporal Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Chaohong, He, Yihan, Nie, Yongwei, Ma, Fei, Xu, Xuemiao, Long, Chengjiang

