---
doc_type: short
full_text: sources/2419 - Flowception - Temporally Expansive Flow Matching for Video Generation.md
---

# 2419. Flowception: Temporally Expansive Flow Matching for Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Flowception: Temporally Expansive Flow Matching for Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ifriqi_Flowception_Temporally_Expansive_Flow_Matching_for_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ifriqi_Flowception_Temporally_Expansive_Flow_Matching_for_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Flowception, a novel non-autoregressive and variable-length video generation framework.
Flowception learns a probability path that interleaves discrete frame insertions with continuous
frame denoising. Compared to autoregressive methods, Flowception alleviates error accumulation/drift
as the frame insertion mechanism during sampling serves as an efficient compression mechanism to
handle long-term context. Compared to full-sequence flows, our method reduces FLOPs for training
three-fold, while also being more amenable to local attention variants, and allowing to learn the
length of videos jointly with their content. Quantitative experimental results show improved FVD and
VBench metrics over autoregressive and full-sequence baselines, which is further validated with
qualitative results. Finally, by learning to insert and denoise frames in a sequence, Flowception
seamlessly integrates different tasks such as image-to-video generation and video interpolation.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2419 - Flowception - Temporally Expansive Flow Matching for Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ifriqi, Tariq Berrada, Nguyen, John, Alahari, Karteek, Verbeek, Jakob, Chen, Ricky T. Q.

