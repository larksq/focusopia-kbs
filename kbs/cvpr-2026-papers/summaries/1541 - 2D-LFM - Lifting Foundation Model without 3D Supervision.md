---
doc_type: short
full_text: sources/1541 - 2D-LFM - Lifting Foundation Model without 3D Supervision.md
---

# 1541. 2D-LFM: Lifting Foundation Model without 3D Supervision

**Source type:** CVPR 2026 accepted paper
**Paper title:** 2D-LFM: Lifting Foundation Model without 3D Supervision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dabhi_2D-LFM_Lifting_Foundation_Model_without_3D_Supervision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dabhi_2D-LFM_Lifting_Foundation_Model_without_3D_Supervision_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent vision foundation models give the impression that 3D reconstruction from RGB is largely
solved. Yet these systems struggle with object-specific 3D structure: the fine-grained geometry
implied by an object's landmarks or skeleton. In this paper, we show that when a model is given only
2D landmarks, it can recover more accurate 3D structure than state-of-the-art depth-from-RGB
foundation models. Classical lifting approaches such as PAUL demonstrate this principle but do not
scale beyond single categories, while methods like 3D-LFM scale but require extensive 3D
supervision. We present the first lifting foundation model that learns object-specific 3D geometry
using only 2D supervision. The key idea is to inject correspondence structure into the model via a
positional encoding inspired by classical structure-from-motion. This simple inductive bias enables
robust, object-agnostic 3D lifting that rivals or exceeds recent 3D-supervised approaches, revealing
that landmark-based lifting remains a powerful and under-exploited paradigm for 3D understanding.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1541 - 2D-LFM - Lifting Foundation Model without 3D Supervision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dabhi, Mosam, Gill, Irhas, Jeni, László A., Lucey, Simon

