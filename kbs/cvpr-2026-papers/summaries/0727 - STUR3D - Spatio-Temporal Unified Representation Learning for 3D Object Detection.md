---
doc_type: short
full_text: sources/0727 - STUR3D - Spatio-Temporal Unified Representation Learning for 3D Object Detection.md
---

# 0727. STUR3D: Spatio-Temporal Unified Representation Learning for 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** STUR3D: Spatio-Temporal Unified Representation Learning for 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_STUR3D_Spatio-Temporal_Unified_Representation_Learning_for_3D_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_STUR3D_Spatio-Temporal_Unified_Representation_Learning_for_3D_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing surrounding-view 3D object detectors initialize high-confidence queries using current 2D
information, while leveraging historical 3D features as priors. However, such heavy reliance on 2D
cues introduces spatio-temporal inconsistencies between 2D and 3D representations. Specifically, 2D
cues lack sufficient spatial information, limiting 3D localization capability. Moreover,
insufficient temporal interaction often leads to object omission under occlusion. To address these
challenges, we propose STUR3D, a unified framework establishing spatio-temporal alignment between 2D
and 3D perception. First, we project temporal 3D features to the 2D image plane, empowering the 2D
detector to distill representations essential for 3D localization, harmonizing cross-dimensional
information. Second, we inject temporal cues into 2D detection, fostering spatio-temporal reasoning,
and ensuring robust 3D detection under dynamic scenes and occlusion. Additionally, we embed
depth-aware geometric cues into features for 2D-to-3D lifting, mitigating inherent ambiguities.
Extensive nuScenes experiments validate STUR3D, achieving SOTA on the test set with 57.9% mAP and
64.6% NDS.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/0727 - STUR3D - Spatio-Temporal Unified Representation Learning for 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Huijie, Huang, Pengrui, Wang, Qiang, Fan, Baojie, Dong, Jiahua, Qu, Liangqiong

