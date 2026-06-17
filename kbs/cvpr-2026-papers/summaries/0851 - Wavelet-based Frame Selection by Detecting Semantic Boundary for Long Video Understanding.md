---
doc_type: short
full_text: sources/0851 - Wavelet-based Frame Selection by Detecting Semantic Boundary for Long Video Understanding.md
---

# 0851. Wavelet-based Frame Selection by Detecting Semantic Boundary for Long Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Wavelet-based Frame Selection by Detecting Semantic Boundary for Long Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Wavelet-based_Frame_Selection_by_Detecting_Semantic_Boundary_for_Long_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Wavelet-based_Frame_Selection_by_Detecting_Semantic_Boundary_for_Long_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Frame selectoin is crucial due to high frame redundancy and limited context windows when applying
Large Vision-Language Models (LVLMs) to long videos. Current methods typically select frames with
high relevance to a given query, resulting a disjointed set of frames that disregard the narrative
structure of video. In this paper, we introduce Wavelet-based Frame Selection by Detecting Semantic
Boundary (WFS-SB), a training-free framework that presents a new perspective: effective video
understanding hinges not only on high relevance but, more importantly, on capturing semantic
shifts--pivotal moments of narrative change that are essential to comprehending the holistic
storyline of video. However, a direct detection of abrupt changes in the query-frame similarity
signal is often unreliable due to high-frequency noise arising from model uncertainty and transient
visual variations.To address this, we leverage the wavelet transform, which provides an ideal
solution through its multi-resolution analysis in both time and frequency domains. By applying this
transform, we decompose the noisy signal into multiple scales and extract a clean semantic change
signal from the coarsest scale. We identify the local extrema of this signal as semantic boundaries,
which segment the video into coherent clips. Building on this, WFS-SB comprises a two-stage
strategy: first, adaptively allocating a frame budget to each clip based on a composite importance
score; and second, within each clip, employing the Maximal Marginal Relevance approach to select a
diverse yet relevant set of frames. Extensive experiments show that WFS-SB significantly boosts LVLM
performance, e.g., improving accuracy by 5.5% on VideoMME, 9.5% on MLVU, and 6.2% on LongVideoBench,
consistently outperforming state-of-the-art methods. Our code is available at
https://github.com/MAC-AutoML/WFS-SB.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/0851 - Wavelet-based Frame Selection by Detecting Semantic Boundary for Long Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Wang, Zeng, Yuhui, Luo, Yongdong, Xie, Tianyu, Lin, Luojun, Ji, Jiayi, Zhang, Yan, Zheng, Xiawu

