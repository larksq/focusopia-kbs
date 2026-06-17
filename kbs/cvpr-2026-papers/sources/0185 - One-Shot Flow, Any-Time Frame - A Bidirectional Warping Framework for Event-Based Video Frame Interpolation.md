---
doc_type: source
venue: CVPR 2026
paper_index: 185
---

# 0185. One-Shot Flow, Any-Time Frame: A Bidirectional Warping Framework for Event-Based Video Frame Interpolation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_One-Shot_Flow_Any-Time_Frame_A_Bidirectional_Warping_Framework_for_Event-Based_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_One-Shot_Flow_Any-Time_Frame_A_Bidirectional_Warping_Framework_for_Event-Based_CVPR_2026_paper.pdf
- Authors: Fu, Linghui, Liu, Yuhan, Chen, Hao, Yang, Zhen, Deng, Yongjian
- Local PDF: not downloaded

## Linked summary

- [[summaries/0185 - One-Shot Flow, Any-Time Frame - A Bidirectional Warping Framework for Event-Based Video Frame Interpolation]]

## Concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Video Frame Interpolation (VFI) is a crucial task in video processing. Flow-based methods, despite
their success, are constrained by a fundamental dilemma: forward warping is efficient but prone to
artifacts, while backward warping yields higher quality at a significant computational cost,
especially for multi-frame interpolation. This trade-off is a major bottleneck. To overcome this, we
introduce "One-Shot Flow, Any-Time Frame," a novel framework for Event-based VFI (E-VFI) that
achieves both high efficiency and superior quality for arbitrary-time interpolation. Our framework
uniquely computes a comprehensive motion trajectory representation in a single pass using a
Bidirectional Flow Estimation Block (BiFEB), leveraging the high temporal resolution of event data.
Subsequently, our Flow Query (FQ) module can instantly retrieve the bidirectional optical flow for
any timestamp, enabling the generation of any number of frames without repeated computation.
Finally, a novel Bidirectional Warping (BiW) mechanism intelligently fuses the strengths of both
warping directions, effectively mitigating artifacts and producing high-fidelity results. Extensive
experiments show that our approach consistently surpasses state-of-the-art E-VFI methods in both
reconstruction quality and inference efficiency, representing a substantial advance in efficient and
high-quality event-based video interpolation. *The code will be released after acceptance.*

