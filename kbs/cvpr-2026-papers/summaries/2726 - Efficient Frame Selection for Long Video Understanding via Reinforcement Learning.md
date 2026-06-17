---
doc_type: short
full_text: sources/2726 - Efficient Frame Selection for Long Video Understanding via Reinforcement Learning.md
---

# 2726. Efficient Frame Selection for Long Video Understanding via Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient Frame Selection for Long Video Understanding via Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_Efficient_Frame_Selection_for_Long_Video_Understanding_via_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_Efficient_Frame_Selection_for_Long_Video_Understanding_via_Reinforcement_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Source note

- [[sources/2726 - Efficient Frame Selection for Long Video Understanding via Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Yaxuan, Li, Hefei, Mu, Wenqi, He, Yancheng

