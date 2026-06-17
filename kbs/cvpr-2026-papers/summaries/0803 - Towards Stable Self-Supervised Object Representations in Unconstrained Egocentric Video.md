---
doc_type: short
full_text: sources/0803 - Towards Stable Self-Supervised Object Representations in Unconstrained Egocentric Video.md
---

# 0803. Towards Stable Self-Supervised Object Representations in Unconstrained Egocentric Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Stable Self-Supervised Object Representations in Unconstrained Egocentric Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_Towards_Stable_Self-Supervised_Object_Representations_in_Unconstrained_Egocentric_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_Towards_Stable_Self-Supervised_Object_Representations_in_Unconstrained_Egocentric_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Humans develop visual intelligence through perceiving and interacting with their environment--a
self-supervised learning process grounded in egocentric experience. Inspired by this, we ask how can
artificial systems learn stable object representations from continuous, uncurated first-person
videos without relying on manual annotations. This setting poses challenges of separating,
recognizing, and persistently tracking objects amid clutter, occlusion, and ego-motion. We propose
EgoViT, a unified vision Transformer framework designed to learn stable object representations from
unlabeled egocentric video. EgoViT bootstraps this learning process by jointly discovering and
stabilizing "proto-objects" through three synergistic mechanisms: (1) Proto-object Learning, which
uses intra-frame distillation to form discriminative representations; (2) Depth Regularization,
which grounds these representations in geometric structure; and (3) Teacher-Filtered Temporal
Consistency, which enforces identity over time. This creates a virtuous cycle where initial object
hypotheses are progressively refined into stable, persistent representations. The framework is
trained end-to-end on unlabeled first-person videos and exhibits robustness to geometric priors of
varied origin and quality. On standard benchmarks, EgoViT achieves +8.0% CorLoc improvement in
unsupervised object discovery and +4.8% mIoU improvement in semantic segmentation, demonstrating its
potential to lay a foundation for robust visual abstraction in embodied intelligence.

## Key concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0803 - Towards Stable Self-Supervised Object Representations in Unconstrained Egocentric Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Yuting, Cheng, Xilong, Qin, Yunxiao, Li, Zhengnan, Zhang, Jingjing

