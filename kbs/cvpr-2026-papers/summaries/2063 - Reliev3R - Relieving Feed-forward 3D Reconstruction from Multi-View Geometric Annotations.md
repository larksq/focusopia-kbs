---
doc_type: short
full_text: sources/2063 - Reliev3R - Relieving Feed-forward 3D Reconstruction from Multi-View Geometric Annotations.md
---

# 2063. Reliev3R: Relieving Feed-forward 3D Reconstruction from Multi-View Geometric Annotations

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reliev3R: Relieving Feed-forward 3D Reconstruction from Multi-View Geometric Annotations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Reliev3R_Relieving_Feed-forward_3D_Reconstruction_from_Multi-View_Geometric_Annotations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Reliev3R_Relieving_Feed-forward_3D_Reconstruction_from_Multi-View_Geometric_Annotations_CVPR_2026_paper.pdf

## Abstract-backed summary

With recent advances, Feed-forward Reconstruction Models (FFRMs) have demonstrated great potential
in reconstruction quality and adaptiveness to multiple downstream tasks. However, the excessive
reliance on multi-view geometric annotations, e.g. 3D point maps and camera poses, makes the
fully-supervised training scheme of FFRMs difficult to scale up.In this paper, we propose Reliev3R,
a weakly-supervised paradigm for training FFRMs from scratch without cost-prohibitive multi-view
geometric annotations. Relieving the reliance on geometric sensory data and compute-exhaustive
structure-from-motion preprocessing, our method draws 3D knowledge directly from monocular relative
depths and image sparse correspondences given by zero-shot predictions of pretrained models.At the
core of Reliev3R, we design an ambiguity-aware relative depth loss and a trigonometry-based
reprojection loss to facilitate supervision for multi-view geometric consistency.Training from
scratch with the less data, Reliev3R catches up with its fully-supervised sibling models, taking a
step towards low-cost 3D reconstruction supervisions and scalable FFRMs.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/2063 - Reliev3R - Relieving Feed-forward 3D Reconstruction from Multi-View Geometric Annotations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Youyu, Jiang, Junjun, Luo, Yueru, Jiang, Kui, Liu, Xianming, Yan, Xu, Chen, Dave Zhenyu

