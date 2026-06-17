---
doc_type: short
full_text: sources/0331 - Humanoid Generative Pre-Training for Zero-Shot Motion Tracking.md
---

# 0331. Humanoid Generative Pre-Training for Zero-Shot Motion Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Humanoid Generative Pre-Training for Zero-Shot Motion Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Humanoid_Generative_Pre-Training_for_Zero-Shot_Motion_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qi_Humanoid_Generative_Pre-Training_for_Zero-Shot_Motion_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce Humanoid-GPT, a GPT-style Transformer with causal attention trained on a billion-scale
motion corpus for whole-body control. Unlike prior shallow MLP trackers constrained by scarce data
and an agility-generalization trade-off, Humanoid-GPT is pre-trained on a 2B-frame retargeted corpus
that unifies all major mocap datasets with large-scale in-house recordings. Scaling both data and
model capacity yields a single generative Transformer that tracks highly dynamic behaviors while
achieving unprecedented zero-shot generalization to unseen motions and control tasks. Extensive
experiments and scaling analyses show that our model establishes a new performance frontier,
demonstrating robust zero-shot generalization to unseen tasks while simultaneously tracking highly
dynamic and complex motions.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/slam|SLAM]]

## Source note

- [[sources/0331 - Humanoid Generative Pre-Training for Zero-Shot Motion Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qi, Zekun, Chen, Xuchuan, Wang, Jilong, Lin, Chenghuai, Lian, Yunrui, Zhang, Wenyao, Yu, Xinqiang, Wang, He, Yi, Li

