---
doc_type: short
full_text: sources/2637 - Towards Intrinsic-Aware Monocular 3D Object Detection.md
---

# 2637. Towards Intrinsic-Aware Monocular 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Intrinsic-Aware Monocular 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Towards_Intrinsic-Aware_Monocular_3D_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Towards_Intrinsic-Aware_Monocular_3D_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Monocular 3D object detection (Mono3D) aims to infer object locations and dimensions in 3D space
from a single RGB image. Despite recent progress, existing methods remain highly sensitive to camera
intrinsics and struggle to generalize across diverse settings, since intrinsic governs how 3D scenes
are projected onto the image plane. We propose MonoIA, a unified intrinsic-aware framework that
models and adapts to intrinsic variation through a language-grounded representation.The key insight
is that intrinsic variation is not a numeric difference but a perceptual transformation that alters
apparent scale, perspective, and spatial geometry. To capture this effect, MonoIA employs large
language models and vision-language models to generate intrinsic embeddings that encode the visual
and geometric implications of camera parameters.These embeddings are hierarchically integrated into
the detection network via an Intrinsic Adaptation Module, allowing the model to modulate its feature
representations according to camera-specific configurations and maintain consistent 3D detection
across intrinsics.This shifts intrinsic modeling from numeric conditioning to semantic
representation, enabling robust and unified perception across cameras.Extensive experiments show
that MonoIA achieves new state-of-the-art results on standard benchmarks including KITTI, Waymo, and
nuScenes (e.g., +1.18% on the KITTI leaderboard), and further improves performance under
multi-dataset training (e.g., +4.46% on KITTI Val).

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2637 - Towards Intrinsic-Aware Monocular 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zhihao, Kumar, Abhinav, Liu, Xiaoming

