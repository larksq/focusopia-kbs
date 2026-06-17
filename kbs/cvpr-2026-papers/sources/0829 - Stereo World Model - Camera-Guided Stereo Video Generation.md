---
doc_type: source
venue: CVPR 2026
paper_index: 829
---

# 0829. Stereo World Model: Camera-Guided Stereo Video Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Stereo_World_Model_Camera-Guided_Stereo_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Stereo_World_Model_Camera-Guided_Stereo_Video_Generation_CVPR_2026_paper.pdf
- Authors: Sun, Yang-Tian, Huang, Zehuan, Niu, Yifan, Ma, Lin, Cao, Yan-Pei, Ma, Yuewen, Qi, Xiaojuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0829 - Stereo World Model - Camera-Guided Stereo Video Generation]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Abstract

We present StereoWorld, a camera-conditioned stereo world model that jointly learns appearance and
binocular geometry for end-to-end stereo video generation.Unlike monocular RGB or RGBD approaches,
StereoWorld operates exclusively within the RGB modality, while simultaneously grounding geometry
directly from disparity. To efficiently achieve consistent stereo generation, our approach
introduces two key designs: (1) a unified camera-frame RoPE that augments latent tokens with
camera-aware rotary positional encoding, enabling relative, view- and time-consistent conditioning
while preserving pretrained video priors via a stable attention initialization; and (2) a
stereo-aware attention decomposition that factors full 4D attention into 3D intra-view attention
plus horizontal row attention, leveraging the epipolar prior to capture disparity-aligned
correspondences with substantially lower compute. Across benchmarks, StereoWorld improves stereo
consistency, disparity accuracy, and camera-motion fidelity over strong monocular-then-convert
pipelines, achieving more than 3x faster generation with an additional 5% gain in viewpoint
consistency. Beyond benchmarks, StereoWorld enables end-to-end binocular VR rendering without depth
estimation or inpainting, enhances embodied policy learning through metric-scale depth grounding,
and is compatible with long-video distillation for extended interactive stereo synthesis.

