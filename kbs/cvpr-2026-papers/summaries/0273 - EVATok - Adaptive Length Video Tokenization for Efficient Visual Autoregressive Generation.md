---
doc_type: short
full_text: sources/0273 - EVATok - Adaptive Length Video Tokenization for Efficient Visual Autoregressive Generation.md
---

# 0273. EVATok: Adaptive Length Video Tokenization for Efficient Visual Autoregressive Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** EVATok: Adaptive Length Video Tokenization for Efficient Visual Autoregressive Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_EVATok_Adaptive_Length_Video_Tokenization_for_Efficient_Visual_Autoregressive_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_EVATok_Adaptive_Length_Video_Tokenization_for_Efficient_Visual_Autoregressive_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive (AR) video generative models rely on video tokenizers that compress pixels into
discrete token sequences. The length of these token sequences is crucial for balancing
reconstruction quality against downstream generation computational cost. Traditional video
tokenizers apply a uniform token assignment across temporal blocks of different videos, often
wasting tokens on simple, static, or repetitive segments while underserving dynamic or complex ones.
To address this inefficiency, we introduce **EVATok**, a framework to produce **E**fficient
**V**ideo **A**daptive **Tok**enizers. Our framework estimates optimal token assignments for each
video to achieve the best quality-cost trade-off, develops lightweight routers for fast prediction
of these optimal assignments, and trains adaptive tokenizers that encode videos based on the
assignments predicted by routers. We demonstrate that EVATok delivers substantial improvements in
efficiency and overall quality for video reconstruction and downstream AR generation. Enhanced by
our advanced training recipe that integrates video semantic encoders, EVATok achieves superior
reconstruction and state-of-the-art class-to-video generation on UCF-101, with at least 24.4%
savings in average token usage compared to the prior state-of-the-art LARP and our fixed-length
baseline.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/0273 - EVATok - Adaptive Length Video Tokenization for Efficient Visual Autoregressive Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiong, Tianwei, Liew, Jun Hao, Huang, Zilong, Lin, Zhijie, Feng, Jiashi, Liu, Xihui

