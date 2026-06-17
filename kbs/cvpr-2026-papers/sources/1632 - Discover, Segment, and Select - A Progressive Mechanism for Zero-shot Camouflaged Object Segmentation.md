---
doc_type: source
venue: CVPR 2026
paper_index: 1632
---

# 1632. Discover, Segment, and Select: A Progressive Mechanism for Zero-shot Camouflaged Object Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Discover_Segment_and_Select_A_Progressive_Mechanism_for_Zero-shot_Camouflaged_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Discover_Segment_and_Select_A_Progressive_Mechanism_for_Zero-shot_Camouflaged_CVPR_2026_paper.pdf
- Authors: Yang, Yilong, Tian, Jianxin, Zhang, Shengchuan, Cao, Liujuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1632 - Discover, Segment, and Select - A Progressive Mechanism for Zero-shot Camouflaged Object Segmentation]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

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

