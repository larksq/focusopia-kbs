---
doc_type: short
full_text: sources/1632 - Discover, Segment, and Select - A Progressive Mechanism for Zero-shot Camouflaged Object Segmentation.md
---

# 1632. Discover, Segment, and Select: A Progressive Mechanism for Zero-shot Camouflaged Object Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Discover, Segment, and Select: A Progressive Mechanism for Zero-shot Camouflaged Object Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Discover_Segment_and_Select_A_Progressive_Mechanism_for_Zero-shot_Camouflaged_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Discover_Segment_and_Select_A_Progressive_Mechanism_for_Zero-shot_Camouflaged_CVPR_2026_paper.pdf

## Abstract-backed summary

Current zero-shot camouflaged object segmentation methods typically employ a two-stage pipeline
(discover-then-segment): using MLLMs to obtain visual prompts, followed by SAM segmentation.
However, relying solely on MLLMs for camouflaged object discovery often leads to inaccurate
localization, false positives, and missed detections. To address these issues, we propose the
Discover-Segment-Select (DSS) mechanism, a three-stage framework that progressively refines the
segmentation process. The proposed method contains a Feature-driven Object Discovery (FOD) module
that leverages visual features to generate diverse object proposals, a segmentation module that
refines these proposals through SAM segmentation, and a Semantic-driven Mask Selection (SMS) module
that employs MLLMs to evaluate and select the optimal segmentation mask from multiple candidates.
Extensive experiments on four benchmarks demonstrate that our method achieves state-of-the-art
performance with lower GPU memory consumption. Code will be released at
https://github.com/ynulonger/DSS.git.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1632 - Discover, Segment, and Select - A Progressive Mechanism for Zero-shot Camouflaged Object Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yilong, Tian, Jianxin, Zhang, Shengchuan, Cao, Liujuan

