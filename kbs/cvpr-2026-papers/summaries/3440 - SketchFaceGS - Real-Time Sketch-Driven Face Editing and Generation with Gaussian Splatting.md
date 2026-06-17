---
doc_type: short
full_text: sources/3440 - SketchFaceGS - Real-Time Sketch-Driven Face Editing and Generation with Gaussian Splatting.md
---

# 3440. SketchFaceGS: Real-Time Sketch-Driven Face Editing and Generation with Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** SketchFaceGS: Real-Time Sketch-Driven Face Editing and Generation with Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SketchFaceGS_Real-Time_Sketch-Driven_Face_Editing_and_Generation_with_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SketchFaceGS_Real-Time_Sketch-Driven_Face_Editing_and_Generation_with_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian representations have emerged as a powerful paradigm for digital head modeling, achieving
photorealistic quality with real-time rendering. However, intuitive and interactive creation or
editing of 3D Gaussian head models remains challenging. Although 2D sketches provide an ideal
interaction modality for fast, intuitive conceptual design, they are sparse, depth-ambiguous, and
lack high-frequency appearance cues, making it difficult to infer dense, geometrically consistent 3D
Gaussian structures from strokes--especially under real-time constraints. To address these
challenges, we propose SketchFaceGS, the first sketch-driven framework for real-time generation and
editing of photorealistic 3D Gaussian head models from 2D sketches. Our method uses a feed-forward,
coarse-to-fine architecture. A Transformer-based UV feature-prediction module first reconstructs a
coarse but geometrically consistent UV feature map from the input sketch, and then a 3D UV feature
enhancement module refines it with high-frequency, photorealistic detail to produce a high-fidelity
3D head. For editing, we introduce a UV Mask Fusion technique combined with a layer-by-layer
feature-fusion strategy, enabling precise, real-time, free-viewpoint modifications. Extensive
experiments show that SketchFaceGS outperforms existing methods in both generation fidelity and
editing flexibility, producing high-quality, editable 3D heads from sketches in a single forward
pass.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3440 - SketchFaceGS - Real-Time Sketch-Driven Face Editing and Generation with Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Bo, Kang, Jiahao, Ma, Yubo, Liu, Feng-Lin, Liu, Bin, Zhang, Fang-Lue, Gao, Lin

