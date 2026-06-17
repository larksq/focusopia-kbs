---
doc_type: source
venue: CVPR 2026
paper_index: 1801
---

# 1801. Stabilizing Streaming Video Geometry via Dynamic Feature Normalization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lyu_Stabilizing_Streaming_Video_Geometry_via_Dynamic_Feature_Normalization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lyu_Stabilizing_Streaming_Video_Geometry_via_Dynamic_Feature_Normalization_CVPR_2026_paper.pdf
- Authors: Lyu, Xiaoyang, Liu, Muxin, Wu, Xiaoshan, Wang, Ruicheng, Huang, Yi-Hua, Sun, Yang-Tian, Shi, Shaoshuai, Qi, Xiaojuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1801 - Stabilizing Streaming Video Geometry via Dynamic Feature Normalization]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]

## Abstract

Consistent 3D geometry estimation from streaming RGB input is crucial for real-world applications
such as autonomous driving, embodied AI, and large-scale reconstruction. While modern monocular
geometry foundation models achieve strong single-image accuracy, they exhibit severe temporal
inconsistency on continuous input, notably dominated by scale-shift drifting. Through targeted
empirical analysis, we trace this instability to its root cause: fluctuations in latent feature
statistics, whose mean and variance directly determine the predicted depth's scale and shift.
Building on this insight, we introduce Dynamic Feature Normalization (DyFN), a lightweight, causal
recurrent module that dynamically and robustly modulates feature statistics to maintain stable
geometry over time. We adapt powerful pretrained monocular geometry models for streaming by
finetuning only DyFN, a mere 2% additional parameters, while keeping the backbone frozen, thereby
achieving temporal consistency without compromising single-image accuracy. Extensive experiments
across four benchmarks show that DyFN effectively eliminates temporal artifacts such as disjointed
layering and positional jitter, and achieves state-of-the-art temporal stability, improving over
prior streaming methods by up to 14% and even outperforming heavier non-causal video baselines.
Project page: https://shawlyu.github.io/DyFN

