---
doc_type: source
venue: CVPR 2026
paper_index: 3321
---

# 3321. Seeing Beyond: Extrapolative Domain Adaptive Panoramic Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Seeing_Beyond_Extrapolative_Domain_Adaptive_Panoramic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Seeing_Beyond_Extrapolative_Domain_Adaptive_Panoramic_Segmentation_CVPR_2026_paper.pdf
- Authors: Zheng, Yuanfan, Peng, Kunyu, Zheng, Xu, Yang, Kailun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3321 - Seeing Beyond - Extrapolative Domain Adaptive Panoramic Segmentation]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Cross-domain panoramic semantic segmentation has attracted growing interest as it enables
comprehensive 360^ \circ scene understanding for real-world applications. However, it remains
particularly challenging due to severe geometric Field of View (FoV) distortions and inconsistent
open-set semantics across domains. In this work, we formulate an open-set domain adaptation setting,
and propose Extrapolative Domain Adaptive Panoramic Segmentation (EDA-PSeg) framework that trains on
local perspective views and tests on full 360^ \circ panoramic images, explicitly tackling both
geometric FoV shifts across domains and semantic uncertainty arising from previously unseen classes.
To this end, we propose the Euler-Margin Attention (EMA), which introduces an angular margin to
enhance viewpoint-invariant semantic representation, while performing amplitude and phase modulation
to improve generalization toward unseen classes. Additionally, we design the Graph Matching Adapter
(GMA), which builds high-order graph relations to align shared semantics across FoV shifts while
effectively separating novel categories through structural adaptation. Extensive experiments on four
benchmark datasets under camera-shift, weather-condition, and open-set scenarios demonstrate that
EDA-PSeg achieves state-of-the-art performance, robust generalization to diverse viewing geometries,
and resilience under varying environmental conditions. The code is available at
https://github.com/zyfone/EDA-PSeg.

