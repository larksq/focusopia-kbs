---
doc_type: short
full_text: sources/3274 - ClipGStream - Clip-Stream Gaussian Splatting for Any Length and Any Motion Multi-View Dynamic Scene Reconstruction.md
---

# 3274. ClipGStream: Clip-Stream Gaussian Splatting for Any Length and Any Motion Multi-View Dynamic Scene Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** ClipGStream: Clip-Stream Gaussian Splatting for Any Length and Any Motion Multi-View Dynamic Scene Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_ClipGStream_Clip-Stream_Gaussian_Splatting_for_Any_Length_and_Any_Motion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_ClipGStream_Clip-Stream_Gaussian_Splatting_for_Any_Length_and_Any_Motion_CVPR_2026_paper.pdf

## Abstract-backed summary

Dynamic 3D scene reconstruction is essential for immersive media such as VR, MR, and XR, yet remains
challenging for long multi-view sequences with large-scale motion. Existing dynamic Gaussian
approaches are either Frame-Stream, offering scalability but poor temporal stability, or Clip,
achieving local consistency at the cost of high memory and limited sequence length. We propose
ClipGStream, a hybrid reconstruction framework that performs stream optimization at the clip level
rather than the frame level. The sequence is divided into short clips, where dynamic motion is
modeled using clip-independent spatio-temporal fields and residual anchor compensation to capture
local variations efficiently, while inter-clip inherited anchors and decoders maintain structural
consistency across clips. This Clip-Stream design enables scalable, flicker-free reconstruction of
long dynamic videos with high temporal coherence and reduced memory overhead. Extensive experiments
demonstrate that ClipGStream achieves state-of-the-art reconstruction quality and efficiency.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3274 - ClipGStream - Clip-Stream Gaussian Splatting for Any Length and Any Motion Multi-View Dynamic Scene Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Jie, Wu, Jiahao, Wang, Chao, Yang, Jiayu, Zheng, Xiaoyun, Xiong, Kaiqiang, Wang, Zhanke, Yan, Jinbo, Gao, Feng, Wang, Ronggang

