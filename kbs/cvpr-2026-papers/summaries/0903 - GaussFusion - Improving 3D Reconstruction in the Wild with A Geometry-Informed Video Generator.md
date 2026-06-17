---
doc_type: short
full_text: sources/0903 - GaussFusion - Improving 3D Reconstruction in the Wild with A Geometry-Informed Video Generator.md
---

# 0903. GaussFusion: Improving 3D Reconstruction in the Wild with A Geometry-Informed Video Generator

**Source type:** CVPR 2026 accepted paper
**Paper title:** GaussFusion: Improving 3D Reconstruction in the Wild with A Geometry-Informed Video Generator
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_GaussFusion_Improving_3D_Reconstruction_in_the_Wild_with_A_Geometry-Informed_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_GaussFusion_Improving_3D_Reconstruction_in_the_Wild_with_A_Geometry-Informed_CVPR_2026_paper.pdf

## Abstract-backed summary

We present GaussFusion, a novel approach for improving 3D Gaussian splatting (3DGS) reconstructions
in the wild through geometry-informed video generation. GaussFusion mitigates common 3DGS artifacts,
including floaters, flickering, and blur caused by camera pose errors, incomplete coverage, and
noisy geometry initialization. Unlike prior RGB-based approaches limited to a single reconstruction
pipeline, our method introduces a geometry-informed video-to-video generator that refines 3DGS
renderings across both optimization-based and feed-forward methods. Given an existing
reconstruction, we render a Gaussian primitive video buffer encoding depth, normals, opacity, and
covariance, which the generator refines to produce temporally coherent, artifact-free frames. We
further introduce an artifact synthesis pipeline that simulates diverse degradation patterns,
ensuring robustness and generalization. GaussFusion achieves state-of-the-art performance on
novel-view synthesis benchmarks, and an efficient variant runs in real time at 21 FPS while
maintaining similar performance, enabling interactive 3D applications.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0903 - GaussFusion - Improving 3D Reconstruction in the Wild with A Geometry-Informed Video Generator]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Liyuan, Narayana, Manjunath, Stary, Michal, Hutchcroft, Will, Wetzstein, Gordon, Armeni, Iro

