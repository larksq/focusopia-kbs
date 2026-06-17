---
doc_type: short
full_text: sources/2479 - Zoo3D - Zero-Shot 3D Object Detection at Scene Level.md
---

# 2479. Zoo3D: Zero-Shot 3D Object Detection at Scene Level

**Source type:** CVPR 2026 accepted paper
**Paper title:** Zoo3D: Zero-Shot 3D Object Detection at Scene Level
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lemeshko_Zoo3D_Zero-Shot_3D_Object_Detection_at_Scene_Level_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lemeshko_Zoo3D_Zero-Shot_3D_Object_Detection_at_Scene_Level_CVPR_2026_paper.pdf

## Abstract-backed summary

3D object detection is fundamental for spatial understanding. Real-world environments demand models
capable of recognizing diverse, previously unseen objects, which remains a major limitation of
closed-set methods. Existing open-vocabulary 3D detectors relax annotation requirements but still
depend on training scenes as point clouds or images. We take this further with Zoo3D, the first
training-free 3D object detection framework. Our method constructs 3D bounding boxes via graph
clustering of 2D instance masks and assigns semantic labels using a novel open-vocabulary module
with best-view selection and view-consensus mask generation. Zoo3D operates in two modes: the
zero-shot Zoo3D_0, which requires no training, and the self-supervised Zoo3D_1, which refines 3D box
prediction by training a class-agnostic detector on Zoo3D_0-generated pseudo labels. We further
extend Zoo3D beyond point clouds to operate directly on posed or even unposed images. Across
ScanNet200 and ARKitScenes, both Zoo3D_0 and Zoo3D_1 achieve state-of-the-art results in
open-vocabulary 3D object detection, with zero-shot Zoo3D_0 outperforming all existing
self-supervised methods.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2479 - Zoo3D - Zero-Shot 3D Object Detection at Scene Level]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lemeshko, Andrey, Gabdullin, Bulat, Drozdov, Nikita, Konushin, Anton, Rukhovich, Danila, Kolodiazhnyi, Maksim

