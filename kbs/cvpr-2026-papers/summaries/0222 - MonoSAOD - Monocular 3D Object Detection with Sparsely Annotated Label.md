---
doc_type: short
full_text: sources/0222 - MonoSAOD - Monocular 3D Object Detection with Sparsely Annotated Label.md
---

# 0222. MonoSAOD: Monocular 3D Object Detection with Sparsely Annotated Label

**Source type:** CVPR 2026 accepted paper
**Paper title:** MonoSAOD: Monocular 3D Object Detection with Sparsely Annotated Label
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jung_MonoSAOD_Monocular_3D_Object_Detection_with_Sparsely_Annotated_Label_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jung_MonoSAOD_Monocular_3D_Object_Detection_with_Sparsely_Annotated_Label_CVPR_2026_paper.pdf

## Abstract-backed summary

Monocular 3D Object Detection has achieved impressive performance on densely annotated datasets.
However, it struggles when only a fraction of objects are labeled due to the high cost of 3D
annotation. This sparsely-annotated setting is common in real-world scenarios where annotating every
object is impractical.To address this, we propose a novel framework for sparsely-annotated monocular
3D object detection with two key modules.First, we propose Road-Aware Patch Augmentation (RAPA),
which leverages sparse annotations by augmenting segmented object patches onto road regions while
preserving 3D geometric consistency. Second, we propose Prototype-Based Filtering (PBF), which
generates high-quality pseudo-labels by filtering predictions through prototype similarity and depth
uncertainty. PBF maintains global 2D RoI feature prototypes and selects pseudo-labels that are both
feature-consistent with learned prototypes and have reliable depth estimates.Our training strategy
combines geometry-preserving augmentation with prototype-guided pseudo-labeling to achieve robust
detection under sparse supervision.Extensive results demonstrate the effectiveness of the proposed
method. The source code will be publicly available.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/0222 - MonoSAOD - Monocular 3D Object Detection with Sparsely Annotated Label]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jung, Junyoung, Kim, Seokwon, Kim, Jung Uk

