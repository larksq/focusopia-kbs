---
doc_type: source
venue: CVPR 2026
paper_index: 2726
---

# 2726. Efficient Frame Selection for Long Video Understanding via Reinforcement Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_Efficient_Frame_Selection_for_Long_Video_Understanding_via_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_Efficient_Frame_Selection_for_Long_Video_Understanding_via_Reinforcement_Learning_CVPR_2026_paper.pdf
- Authors: Qin, Yaxuan, Li, Hefei, Mu, Wenqi, He, Yancheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2726 - Efficient Frame Selection for Long Video Understanding via Reinforcement Learning]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Abstract

Recent advances in Multimodal Large Language Models (MLLMs) have led to significant progress in
video understanding. Due to limited context windows and computational overhead, most MLLMs adopt
uniform frame sampling. This approach is at high risk of missing critical visual information and
constrains performance especially for long videos. To address this problem, we propose a lightweight
frame selection method to identify keyframes and train it via a two-stage strategy. In the
pre-training stage, the frame selector learns to model relevance between individual video frames and
queries. In the reinforcement learning (RL) stage, we employ a hierarchical reward that evaluates
selection quality at combination and frame levels. Through stochastic exploration of frame
combinations, the selector learns to identify and retain frames that improve task performance rather
than merely maximizing query relevance, which can be misleading. The selected frames serve as input
to downstream MLLMs for video understanding and reasoning. Experimental results demonstrate the
proposed selector improves performance of diverse downstream MLLMs across benchmarks spanning medium
to long videos.

