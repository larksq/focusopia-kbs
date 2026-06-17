---
doc_type: source
venue: CVPR 2026
paper_index: 3911
---

# 3911. Voxify3D: Pixel Art Meets Volumetric Rendering

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Voxify3D_Pixel_Art_Meets_Volumetric_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Voxify3D_Pixel_Art_Meets_Volumetric_Rendering_CVPR_2026_paper.pdf
- Authors: Huang, Yi-Chuan, Chan, Jiewen, Chien, Hao-Jen, Liu, Yu-Lun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3911 - Voxify3D - Pixel Art Meets Volumetric Rendering]]

## Concepts

- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Voxel art is a distinctive stylization widely used in games and digital media, yet automated
generation from 3D meshes remains challenging due to conflicting requirements of geometric
abstraction, semantic preservation, and discrete color coherence. Existing methods either
over-simplify geometry or fail to achieve the pixel-precise, palette-constrained aesthetics of voxel
art. We introduce Voxify3D, a differentiable two-stage framework bridging 3D mesh optimization with
2D pixel art supervision. Our core innovation lies in the synergistic integration of three
components: (1) orthographic pixel art supervision that eliminates perspective distortion for
precise voxel-pixel alignment; (2) patch-based CLIP alignment that preserves semantics across
discretization levels; (3) palette-constrained Gumbel-Softmax quantization enabling differentiable
optimization over discrete color spaces with controllable palette strategies. This integration
addresses fundamental challenges: semantic preservation under extreme discretization, pixel-art
aesthetics through volumetric rendering, and end-to-end discrete optimization. Experiments show
superior performance (37.12 CLIP-IQA, 77.90% user preference) across diverse characters and
controllable abstraction (2-8 colors, 20x-50x resolutions). Project page:
https://yichuanh.github.io/Voxify-3D/

