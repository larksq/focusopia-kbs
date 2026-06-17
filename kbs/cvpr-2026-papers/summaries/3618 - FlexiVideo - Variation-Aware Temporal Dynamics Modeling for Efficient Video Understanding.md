---
doc_type: short
full_text: sources/3618 - FlexiVideo - Variation-Aware Temporal Dynamics Modeling for Efficient Video Understanding.md
---

# 3618. FlexiVideo: Variation-Aware Temporal Dynamics Modeling for Efficient Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlexiVideo: Variation-Aware Temporal Dynamics Modeling for Efficient Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_FlexiVideo_Variation-Aware_Temporal_Dynamics_Modeling_for_Efficient_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_FlexiVideo_Variation-Aware_Temporal_Dynamics_Modeling_for_Efficient_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Natural videos exhibit heterogeneous temporal dynamics, with certain segments undergoing
high-dynamic scene transitions and others dominated by low-dynamic visual changes. However, treating
all frames identically, a common practice in most MLLMs, leads to redundant visual encoding, which
results in significant computational overhead. The recent state-of-the-art model, i.e., Qwen2.5-VL,
adopts a fixed two-frame encoding scheme, but our pilot experiments indicate that it encounters a
visual confusion problem under high-dynamic frame pairs. To address this issue, we propose
FlexiVideo, an efficient MLLM that models temporal dynamics leveraging visual variation. FlexiVideo
first employs an adaptive temporal segmentation module to estimate inter-frame differences, grouping
consecutive frames into scene segments with subtle visual changes. Subsequently, a dynamical
spatio-temporal embedding module adjusts the temporal window for scene-level encoding. By
restructuring scene-level visual representations within a structured temporal organization, our
approach models dynamics more effectively and reduces the encoding burden while preserving
fine-grained visual variations. Extensive experiments show that FlexiVideo-3B consistently
outperforms Qwen2.5-VL-3B across 6 general video benchmarks. Notably, when evaluated on MotionBench
at 10 FPS, FlexiVideo-3B reduces visual tokens by 43.5% compared with Qwen2.5-VL-3B while achieving
a 1.3% performance gain, striking a significantly better balance between efficiency and
effectiveness. Code and checkpoints are available at github.com/AI9Stars/FlexiVideo.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3618 - FlexiVideo - Variation-Aware Temporal Dynamics Modeling for Efficient Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Da, Yang, Xuesong, Guo, Zonghao, Zhang, Yichen, Chen, Chi, Zhang, Yidan, Yao, Yuan, Wan, Fang, Ke, Wei, Sun, Maosong

