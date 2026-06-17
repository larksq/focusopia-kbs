---
doc_type: short
full_text: sources/0039 - LongStream - Long-Sequence Streaming Autoregressive Visual Geometry.md
---

# 0039. LongStream: Long-Sequence Streaming Autoregressive Visual Geometry

**Source type:** CVPR 2026 accepted paper
**Paper title:** LongStream: Long-Sequence Streaming Autoregressive Visual Geometry
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_LongStream_Long-Sequence_Streaming_Autoregressive_Visual_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_LongStream_Long-Sequence_Streaming_Autoregressive_Visual_Geometry_CVPR_2026_paper.pdf

## Abstract-backed summary

Long-sequence streaming 3D reconstruction remains a significant open challenge. Existing
autoregressive models often fail when processing long sequences because they anchor poses to the
first frame, leading to attention decay, scale drift, and extrapolation errors. We introduce
LongStream, a novel gauge-decoupled streaming visual geometry model for metric-scale scene
reconstruction across thousands of frames under a strictly online, future-invisible setting. Our
approach is threefold. First, we discard the first-frame anchor and predict keyframe-relative poses.
This reformulates long-range extrapolation into a constant-difficulty local task. Second, we
introduce orthogonal scale learning. This method fully disentangles geometry from scale estimation
to suppress drift. Finally, we identify attention bias issues in Transformers, including
attention-sink reliance and long-term KV-cache saturation. We propose cache-consistent training
combined with periodic cache refresh. This approach suppresses attention biases and contamination
over ultra-long sequences and reduces the gap between training and inference. Experiments show that
LongStream achieves state-of-the-art performance, enabling stable, metric-scale reconstruction over
kilometer-scale sequences at 18 FPS.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]

## Source note

- [[sources/0039 - LongStream - Long-Sequence Streaming Autoregressive Visual Geometry]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Chong, Chen, Xianda, Xie, Tao, Yin, Wei, Ren, Weiqiang, Zhang, Qian, Guo, Xiaoyang, Wang, Hao

