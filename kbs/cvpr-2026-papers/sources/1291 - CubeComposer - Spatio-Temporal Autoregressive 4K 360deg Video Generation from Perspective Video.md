---
doc_type: source
venue: CVPR 2026
paper_index: 1291
---

# 1291. CubeComposer: Spatio-Temporal Autoregressive 4K 360deg Video Generation from Perspective Video

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_CubeComposer_Spatio-Temporal_Autoregressive_4K_360deg_Video_Generation_from_Perspective_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_CubeComposer_Spatio-Temporal_Autoregressive_4K_360deg_Video_Generation_from_Perspective_Video_CVPR_2026_paper.pdf
- Authors: Li, Lingen, Wang, Guangzhi, Li, Xiaoyu, Zhang, Zhaoyang, Dou, Qi, Gu, Jinwei, Xue, Tianfan, Shan, Ying
- Local PDF: not downloaded

## Linked summary

- [[summaries/1291 - CubeComposer - Spatio-Temporal Autoregressive 4K 360deg Video Generation from Perspective Video]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Generating high-quality 360deg panoramic videos from perspective input is one of the crucial
applications for virtual reality (VR), whereby high-resolution videos are especially important for
immersive experience. Existing methods are constrained by computational limitations of vanilla
diffusion models, only supporting <= 1K resolution native generation and relying on suboptimal
post-hoc super-resolution. We introduce CubeComposer, a novel spatio-temporal autoregressive
diffusion model that natively generates 4K-resolution 360deg videos. By decomposing videos into
cubemap representations with six faces, CubeComposer autoregressively synthesizes content in a
well-planned spatio-temporal order, reducing peak memory demands while enabling high-resolution
output. Specifically, to address challenges in multi-dimensional autoregression, we propose: (1) a
spatio-temporal autoregressive strategy that orchestrates 360deg video generation across cube faces
and time windows for coherent synthesis; (2) a cube face context management mechanism, equipped with
a sparse context attention design to improve efficiency; and (3) continuity-aware techniques,
including cube-aware positional encoding, padding, and blending to eliminate boundary seams.
Extensive experiments on benchmark datasets demonstrate that CubeComposer outperforms
state-of-the-art methods in native resolution and visual quality, supporting practical VR
application scenarios.

