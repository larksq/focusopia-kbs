---
doc_type: source
venue: CVPR 2026
paper_index: 331
---

# 0331. Humanoid Generative Pre-Training for Zero-Shot Motion Tracking

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Humanoid_Generative_Pre-Training_for_Zero-Shot_Motion_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_Humanoid_Generative_Pre-Training_for_Zero-Shot_Motion_Tracking_CVPR_2026_paper.pdf
- Authors: Qi, Zekun, Chen, Xuchuan, Wang, Jilong, Lin, Chenghuai, Lian, Yunrui, Zhang, Wenyao, Yu, Xinqiang, Wang, He, Yi, Li
- Local PDF: not downloaded

## Linked summary

- [[summaries/0331 - Humanoid Generative Pre-Training for Zero-Shot Motion Tracking]]

## Concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/slam|SLAM]]

## Abstract

We introduce Humanoid-GPT, a GPT-style Transformer with causal attention trained on a billion-scale
motion corpus for whole-body control. Unlike prior shallow MLP trackers constrained by scarce data
and an agility-generalization trade-off, Humanoid-GPT is pre-trained on a 2B-frame retargeted corpus
that unifies all major mocap datasets with large-scale in-house recordings. Scaling both data and
model capacity yields a single generative Transformer that tracks highly dynamic behaviors while
achieving unprecedented zero-shot generalization to unseen motions and control tasks. Extensive
experiments and scaling analyses show that our model establishes a new performance frontier,
demonstrating robust zero-shot generalization to unseen tasks while simultaneously tracking highly
dynamic and complex motions.

