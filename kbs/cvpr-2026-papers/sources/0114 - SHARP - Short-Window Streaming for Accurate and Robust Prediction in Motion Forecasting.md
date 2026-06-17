---
doc_type: source
venue: CVPR 2026
paper_index: 114
---

# 0114. SHARP: Short-Window Streaming for Accurate and Robust Prediction in Motion Forecasting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Prutsch_SHARP_Short-Window_Streaming_for_Accurate_and_Robust_Prediction_in_Motion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Prutsch_SHARP_Short-Window_Streaming_for_Accurate_and_Robust_Prediction_in_Motion_CVPR_2026_paper.pdf
- Authors: Prutsch, Alexander, Fruhwirth-Reisinger, Christian, Schinagl, David, Possegger, Horst
- Local PDF: not downloaded

## Linked summary

- [[summaries/0114 - SHARP - Short-Window Streaming for Accurate and Robust Prediction in Motion Forecasting]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Abstract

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

