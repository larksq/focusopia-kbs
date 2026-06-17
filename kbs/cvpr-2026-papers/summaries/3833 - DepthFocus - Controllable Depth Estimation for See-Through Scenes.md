---
doc_type: short
full_text: sources/3833 - DepthFocus - Controllable Depth Estimation for See-Through Scenes.md
---

# 3833. DepthFocus: Controllable Depth Estimation for See-Through Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** DepthFocus: Controllable Depth Estimation for See-Through Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Min_DepthFocus_Controllable_Depth_Estimation_for_See-Through_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Min_DepthFocus_Controllable_Depth_Estimation_for_See-Through_Scenes_CVPR_2026_paper.pdf

## Abstract-backed summary

Depth in the real world is rarely singular. Transmissive materials create layered ambiguities that
confound conventional perception systems. Existing models remain passive; conventional approaches
typically estimate static depth maps anchored to the nearest surface, and even recent multi-head
extensions suffer from a representational bottleneck due to fixed feature representations. This
stands in contrast to human vision, which actively shifts focus to perceive a desired depth. We
introduce DepthFocus, a steerable Vision Transformer that redefines stereo depth estimation as
condition-aware control. Instead of extracting fixed features, our model dynamically modulates its
computation based on a physical reference depth, integrating dual conditional mechanisms to
selectively perceive geometry aligned with the desired focus. Leveraging a newly curated large-scale
synthetic dataset, DepthFocus achieves state-of-the-art results across all evaluated benchmarks,
including both standard single-layer and complex multi-layered scenarios. While maintaining high
precision in opaque regions, our approach effectively resolves depth ambiguities in transparent and
reflective scenes by selectively reconstructing geometry at a target distance. This capability
enables robust, intent-driven perception that significantly outperforms existing multi-layer
methods, marking a substantial step toward active 3D perception. \noindent Project page: \href
https://junhong-3dv.github.io/depthfocus-project/ this https URL .

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/3833 - DepthFocus - Controllable Depth Estimation for See-Through Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Min, Junhong, Kim, Jimin, Kim, Minwook, Min, Cheol-Hui, Jeon, Youngpil, Choi, Minyong

