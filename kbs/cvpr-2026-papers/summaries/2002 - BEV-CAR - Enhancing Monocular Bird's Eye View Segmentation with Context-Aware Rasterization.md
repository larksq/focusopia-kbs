---
doc_type: short
full_text: sources/2002 - BEV-CAR - Enhancing Monocular Bird's Eye View Segmentation with Context-Aware Rasterization.md
---

# 2002. BEV-CAR: Enhancing Monocular Bird's Eye View Segmentation with Context-Aware Rasterization

**Source type:** CVPR 2026 accepted paper
**Paper title:** BEV-CAR: Enhancing Monocular Bird's Eye View Segmentation with Context-Aware Rasterization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_BEV-CAR_Enhancing_Monocular_Birds_Eye_View_Segmentation_with_Context-Aware_Rasterization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_BEV-CAR_Enhancing_Monocular_Birds_Eye_View_Segmentation_with_Context-Aware_Rasterization_CVPR_2026_paper.pdf

## Abstract-backed summary

Bird's Eye View (BEV) semantic segmentation is essential for autonomous driving and mobile robotics,
yet it still faces significant challenges on accurate segmentation of foreground object and
efficient estimating of layout categories obscured by objects. To address these issues, we propose
BEV-CAR, a Context-Aware Rasterization method that rasterizes the BEV representation without any
coordinate transformations. By optimising each ray and incorporating depth features, BEV-CAR
effectively addresses the challenges posed by object occlusions and varying environmental
conditions. It ensures robust performance across diverse scenarios, particularly improving the
accuracy of foreground object segmentation and layout estimation in occluded areas. And extensive
experiments on the nuScenes and Argoverse datasets demonstrate that BEV-CAR achieves
state-of-the-art (SOTA) performance. More importantly, the rasterization technique in this paper
does not introduce additional computational overhead during the inference process, making it
suitable for practical deployment in real-world scenarios. Code is available in
https://github.com/BEV-DAR/BEV-DAR.

## Key concepts

- [[concepts/bird-s-eye-view-perception|Bird's-Eye View Perception]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/2002 - BEV-CAR - Enhancing Monocular Bird's Eye View Segmentation with Context-Aware Rasterization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiong, Yixin, Wang, Ke, Cheng, Tongtong, Liu, Chunhui, Liu, Kai

