---
doc_type: short
full_text: sources/0114 - SHARP - Short-Window Streaming for Accurate and Robust Prediction in Motion Forecasting.md
---

# 0114. SHARP: Short-Window Streaming for Accurate and Robust Prediction in Motion Forecasting

**Source type:** CVPR 2026 accepted paper
**Paper title:** SHARP: Short-Window Streaming for Accurate and Robust Prediction in Motion Forecasting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Prutsch_SHARP_Short-Window_Streaming_for_Accurate_and_Robust_Prediction_in_Motion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Prutsch_SHARP_Short-Window_Streaming_for_Accurate_and_Robust_Prediction_in_Motion_CVPR_2026_paper.pdf

## Abstract-backed summary

In dynamic traffic environments, motion forecasting models must be able to accurately estimate
future trajectories continuously. Streaming-based methods are a promising solution, but despite
recent advances, their performance often degrades when exposed to heterogeneous observation lengths.
To address this, we propose a novel streaming-based motion forecasting framework that explicitly
focuses on evolving scenes. Our method incrementally processes incoming observation windows and
leverages an instance-aware context streaming to maintain and update latent agent representations
across inference steps. A dual training objective further enables consistent forecasting accuracy
across diverse observation horizons. Extensive experiments on Argoverse 2, nuScenes, and Argoverse 1
demonstrate the robustness of our approach under evolving scene conditions and also on the
single-agent benchmarks. Our model achieves state-of-the-art performance in streaming inference on
the Argoverse 2 multi-agent benchmark, while maintaining minimal latency, highlighting its
suitability for real-world deployment.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Source note

- [[sources/0114 - SHARP - Short-Window Streaming for Accurate and Robust Prediction in Motion Forecasting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Prutsch, Alexander, Fruhwirth-Reisinger, Christian, Schinagl, David, Possegger, Horst

