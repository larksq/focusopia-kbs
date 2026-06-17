---
doc_type: short
full_text: sources/0845 - TimeBridge - Self-Supervised Video Representation Learning via Start-End Joint Embedding and In-Between Frame Prediction.md
---

# 0845. TimeBridge: Self-Supervised Video Representation Learning via Start-End Joint Embedding and In-Between Frame Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** TimeBridge: Self-Supervised Video Representation Learning via Start-End Joint Embedding and In-Between Frame Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_TimeBridge_Self-Supervised_Video_Representation_Learning_via_Start-End_Joint_Embedding_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_TimeBridge_Self-Supervised_Video_Representation_Learning_via_Start-End_Joint_Embedding_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning temporal transformations, that is, how visual objects evolve across frames, is a
fundamental challenge in video representation learning. Frame-to-frame dynamics involve complex,
non-linear, and non-local changes that go far beyond conventional spatial augmentations. We propose
TimeBridge, a self-supervised method that combines the joint embedding for video representation with
learning temporal transformations by reconstructing in-between frames from only the start and end
frames. This formulation encourages the model to infer the temporal evolution bridging the two
endpoints, rather than merely encoding static frame representations. Unlike joint-embedding methods
that lack explicit transformation modelling or future-prediction objectives that rely on
unconstrained extrapolation, TimeBridge learns concrete frame-to-frame dynamics by promoting
temporal consistency. We realise this through cross-concatenated class tokens and lightweight
decoders, which recombine features from the start and end frames to reconstruct intermediates.
TimeBridge achieves new state-of-the-art performance on multiple dense video prediction benchmarks,
including 73.5 J&F on DAVIS 2017 video object segmentation, 47.5 mIoU on VIP semantic part
propagation.

## Key concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/video-representation-learning|Video Representation Learning]]

## Source note

- [[sources/0845 - TimeBridge - Self-Supervised Video Representation Learning via Start-End Joint Embedding and In-Between Frame Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Qin, Morrison, Abigail, Scharr, Hanno, Krajsek, Kai

