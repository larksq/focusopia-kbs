---
doc_type: short
full_text: sources/0628 - Point4Cast - Streaming Dynamic Scene Reconstruction and Forecasting.md
---

# 0628. Point4Cast: Streaming Dynamic Scene Reconstruction and Forecasting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Point4Cast: Streaming Dynamic Scene Reconstruction and Forecasting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Point4Cast_Streaming_Dynamic_Scene_Reconstruction_and_Forecasting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Point4Cast_Streaming_Dynamic_Scene_Reconstruction_and_Forecasting_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding how the 3D world evolves over time is a fundamental task in computer vision, essential
for embodied settings, autonomous driving, etc. It requires not only the reconstruction of the
observed scene but also the anticipation of how the scene dynamics will unfold in the future. While
the area of 3D reconstruction has progressed rapidly with the advent of recent feed-forward neural
networks, forecasting future dynamics in 3D, given the 2D frames of a video remains unexplored. We
present Point4Cast, a unified framework that processes streaming 2D frame sequences of a video to
estimate the past, present, and future of the underlying dynamic scene, in 3D. At the core of our
approach lies a persistently evolving latent spacetime representation that models the environment's
evolution across time. Upon receiving a new 2D frame, an update operation integrates the incoming
evidence to refine the latent spacetime representation. When queried for any time instant, whether
before, at, or beyond the timestamp of the last update. A readout procedure predicts temporally
conditioned point maps and camera parameters describing the scene geometry at the queried time.
Unlike prior approaches for online dynamic scene reconstruction that estimate each frame's point map
solely at the timestamp of the last observed frame, Point4Cast achieves coherent reconstruction
across any queried time. Empirical evaluations show that Point4Cast achieves state-of-the-art
performance on streaming dynamic scene reconstruction and forecasting benchmarks, across multiple
challenging datasets, while providing scene flow estimation and forecasting for free. The code will
be released publicly.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]

## Source note

- [[sources/0628 - Point4Cast - Streaming Dynamic Scene Reconstruction and Forecasting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Xinhang, Miraldo, Pedro, Lohit, Suhas, Jiang, Huaizu, Sawada, Naoko, Tai, Yu-Wing, Tang, Chi-Keung, Chatterjee, Moitreya

