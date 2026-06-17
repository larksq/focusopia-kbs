---
doc_type: source
venue: CVPR 2026
paper_index: 271
---

# 0271. PPISP: Physically-Plausible Compensation and Control of Photometric Variations in Radiance Field Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deutsch_PPISP_Physically-Plausible_Compensation_and_Control_of_Photometric_Variations_in_Radiance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deutsch_PPISP_Physically-Plausible_Compensation_and_Control_of_Photometric_Variations_in_Radiance_CVPR_2026_paper.pdf
- Authors: Deutsch, Isaac, Moënne-Loccoz, Nicolas, State, Gavriel, Gojcic, Zan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0271 - PPISP - Physically-Plausible Compensation and Control of Photometric Variations in Radiance Field Reconstruction]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

Multi-view 3D reconstruction methods remain highly sensitive to photometric inconsistencies arising
from camera optical characteristics and variations in image signal processing (ISP). Existing
mitigation strategies such as per-frame latent variables or affine color corrections lack physical
grounding and generalize poorly to novel views. We propose the Physically-Plausible ISP (PPISP)
correction module, which disentangles camera-intrinsic and capture-dependent effects through
physically based and interpretable transformations. A dedicated PPISP controller, trained on the
input views, predicts ISP parameters for novel viewpoints, analogous to auto exposure and auto white
balance in real cameras. This design enables realistic and fair evaluation on novel views without
access to ground-truth images. PPISP achieves SotA performance on standard benchmarks, while
providing intuitive control and supporting the integration of metadata when available. The source
code is available at: https://github.com/nv-tlabs/ppisp

